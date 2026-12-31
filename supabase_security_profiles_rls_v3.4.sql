-- =============================================================================
-- iTitularizare — Script SQL v3.4: Securitate public.profiles, idempotență PayPal,
-- protecție atomică checkout cross-device (paypal-precheck)
-- și aplicare atomică webhook (RPC exclusiv service_role)
-- Proiect Supabase: xtwpjebcjozmeiblslqg
--
-- IMPORTANT:
-- 1. NU rula scriptul întreg orb. Execută întâi PASUL 0 (read-only) și verifică
--    toate rezultatele.
-- 2. Rulează Pașii 1–4 ÎNAINTE de a publica noul webhook index.ts (altfel RPC-ul
--    apply_paypal_webhook_event nu va exista și webhook-ul va întoarce HTTP 500).
-- 3. Acest script NU a fost executat de asistent.
-- 4. Modificări cheie v3 față de v2:
--    • Pasul 0 extins cu 0.8 (privilegii coloane + constrângeri CHECK/UNIQUE/FK)
--      și 0.9 (starea tabelelor PayPal și a coloanelor last_paypal_revoke_at,
--      last_paypal_revoke_sub_id).
--    • GRANT INSERT restrâns explicit la (id, email, full_name, birth_date).
--    • Coloană nouă last_paypal_revoke_sub_id pentru izolarea revocării per abonament.
--    • Declarare explicită SECURITY INVOKER pe protect_profile_billing_columns()
--      și protecție pe last_paypal_revoke_sub_id la INSERT și UPDATE.
--    • Repararea tranziției CANCELLED (și alte stări inactive) → PENDING_PAYMENT
--      pentru un abonament nou.
--    • Repararea suprascrierii last_paid_sale_id când sale_time lipsește.
--    • Separarea v_ref_sale_time (fără fallback la event_time) pentru REFUND/REVERSED.
--    • Verificarea strictă a monedei pentru total_refunded_amount (total_refunded_currency).
--    • Verificare suplimentară sale_subscription_mismatch în GRANT/REFUND/REVOKE.
--    • Pasul 5 rămâne COMENTAT (nu este activat automat).
-- 5. Corecții minime v3.1 față de v3:
--    • Pasul 0.9 include acum explicit verificarea coloanelor
--      last_paypal_revoke_at și last_paypal_revoke_sub_id din public.profiles.
--    • În GRANT, revendicarea sale_id în public.paypal_sales se face atomic
--      (ON CONFLICT (sale_id) DO NOTHING RETURNING) ÎNAINTE de modificarea
--      public.profiles, cu re-verificarea sale_subscription_mismatch, a stărilor
--      blocate și a idempotenței pe rândul câștigător (fail-closed pentru orice
--      altă stare neașteptată).
--    • În REFUND, inserarea în public.paypal_refunds este mutată DUPĂ
--      verificarea sale_subscription_mismatch, pentru a nu consuma refund_id
--      la evenimente respinse.
-- 6. Corecție minimă v3.2 față de v3.1:
--    • În Pasul 0.6, has_function_privilege('public', p.oid, 'EXECUTE') a fost
--      înlocuit cu verificarea ACL prin pg_catalog.aclexplode(
--      COALESCE(p.proacl, pg_catalog.acldefault('f'::"char", p.proowner)))
--      pentru grantee = 0::oid și privilege_type = 'EXECUTE', deoarece PUBLIC
--      este pseudo-rol și nu există în pg_roles (expresia anterioară genera
--      ERROR: role "public" does not exist). Verificările efective pentru
--      anon, authenticated și service_role au rămas neschimbate.
-- 7. Extinderi v3.3 față de v3.2 (fără a slăbi nicio protecție existentă):
--    • Tabelă nouă public.paypal_checkout_locks (RLS activ, exclusiv service_role)
--      pentru blocaj atomic server-side cross-device / cross-browser împotriva
--      creării de abonamente duble:
--        - CHECKING: TTL 60 secunde
--        - LEASED: TTL 10 minute
--        - COOLDOWN după eroare temporară: TTL 10 secunde
--        - AWAITING_WEBHOOK: persistent până la confirmare/rezolvare PayPal
--    • Index unic parțial paypal_checkout_locks_active_sub_unique_idx împotriva
--      coliziunii aceluiași subscription_id între conturi diferite.
--    • RPC nou public.manage_paypal_checkout_lock(jsonb), SECURITY DEFINER,
--      exclusiv service_role, cu ordonare strictă a lock-urilor (profiles →
--      paypal_checkout_locks) pentru zero deadlock-uri.
--    • Sincronizare atomică a public.paypal_checkout_locks în
--      apply_paypal_webhook_event(jsonb) pentru GRANT, PENDING_PAYMENT,
--      REFUND (complet), REVOKE și DISPUTE_CHARGEBACK.
--    • Pasul 0.10 (audit read-only compatibilitate v3.3) și testele 6.6 / 6.7.
--    • Rulează Pașii 1–4 ÎNAINTE de a publica paypal-precheck și noul cont.html.
-- 8. Corecții și întăriri v3.4 față de v3.3 (păstrând toate secțiunile/testele):
--    • Parsing JSON strict în apply_paypal_webhook_event(jsonb) și
--      manage_paypal_checkout_lock(jsonb): verificare jsonb_typeof, integer/timestamptz/
--      boolean fără cast-uri neprinse care ar arunca excepții SQL la payload invalid.
--    • Contract explicit v3.4 cu constante autoritative:
--        - c_expected_plan_id = 'P-8C4006598W3929547NMZZIBQ'
--        - c_expected_currency = 'EUR'
--        - c_expected_amount_cents = 20000 (200.00 EUR exact)
--      (Pentru teste sandbox, modificarea trebuie făcută explicit și intenționat
--      atât în SQL cât și în env-ul webhook-ului; comportamentul implicit este fail-closed.)
--    • GRANT verifică acum direct în SQL: event_type='PAYMENT.SALE.COMPLETED',
--      target_status='ACTIVE', plan_id/expected_plan_id, currency='EUR',
--      sale_cents=20000, auth_sale_state='completed', auth_sub_status='ACTIVE',
--      sale_time IS NOT NULL (fără fallback la event_time!), custom_id UUID valid,
--      potrivirea user_id <-> paypal_subscription_id și user_id <-> paypal_sales.user_id.
--    • Anti-reactivare strictă după REFUNDED, REVERSED și DISPUTED:
--        - GRANT și PENDING_PAYMENT blochează reactivarea automată dacă profiles.plan_status,
--          paypal_sales.sale_state sau paypal_webhook_events (outcome='revoked') indică
--          REFUNDED, REVERSED sau DISPUTED (chiar și pe un subscription_id nou).
--        - GRANT nu mai șterge last_paypal_revoke_at / last_paypal_revoke_sub_id la NULL.
--        - Reactivarea după REFUNDED / REVERSED / DISPUTED necesită intervenție manuală.
--    • REVOKE validează whitelist-ul pentru target_status și corespondența exactă cu
--      event_type; nu permite retrogradarea stărilor terminale (REFUNDED / REVERSED /
--      DISPUTED) din profiles sau paypal_sales către DENIED / CANCELLED / SUSPENDED /
--      EXPIRED / PAYMENT_FAILED; verifică și sale_time < last_paid_at pentru DENIED.
--    • REFUND verifică top-level refund_state ('completed'|'pending'), plan_id dacă este
--      prezent, deduplicarea refund_id și neconcordanța refund_id -> sale_id/subscription_id,
--      moneda așteptată EUR și stări terminale existente.
--    • GRANT_BLOCKED_SALE_STATE validează event_type, whitelist pentru auth_sale_state,
--      sale_subscription_mismatch și nu retrogradează stările terminale ale vânzării.
--    • DISPUTE_CHARGEBACK acceptă și UPDATE/RESOLVED (fără reactivare automată!),
--      suportă dispute_id/dispute_stage/dispute_status și disputed_sale_subscriptions
--      pentru dispute sosite înainte de PAYMENT.SALE.COMPLETED, cu ordonare strictă a
--      advisory lock-urilor (ORDER BY subscription_id) și profiles FOR UPDATE înainte
--      de modificarea paypal_sales.
--    • manage_paypal_checkout_lock blochează explicit și starea REFUNDED (alături de
--      DISPUTED și REVERSED) și orice vânzare terminală din paypal_sales, inclusiv în
--      RECORD_APPROVAL.
--    • Pasul 0.11 (audit read-only stări terminale v3.4) și testele 6.8–6.14 (ROLLBACK).
--    • NOTĂ ETAPA 2: paypal-precheck/index.ts va fi aliniat cu blocajul REFUNDED
--      (account_refunded) în Etapa 2; webhook-ul v3.4 este aliniat 1:1 cu acest script.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- PASUL 0: AUDIT READ-ONLY (selectează și rulează separat ÎNAINTE de Pașii 1–4)
-- -----------------------------------------------------------------------------

-- 0.1 Coloane, tipuri, nullability și valori implicite din public.profiles
-- Confirmă:
-- (a) dacă există full_name, birth_date (altfel ajustează GRANT INSERT/UPDATE în Pasul 2);
-- (b) dacă există alte coloane NOT NULL fără DEFAULT (care ar bloca INSERT restrâns);
-- (c) dacă există alte coloane privilegiate/administrative (ex. role, is_admin, vip_until,
--     expires_at, credits, tier) — acestea NU se adaugă în GRANT INSERT/UPDATE și se
--     blochează explicit și în trigger-ul de la Pasul 3!
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_schema = 'public' AND table_name = 'profiles'
ORDER BY ordinal_position;

-- 0.2 Status RLS și TOATE politicile existente pe public.profiles
SELECT relrowsecurity AS rls_enabled, relforcerowsecurity AS rls_forced
FROM pg_class c
JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE n.nspname = 'public' AND c.relname = 'profiles';

SELECT policyname, permissive, cmd, roles, qual, with_check
FROM pg_policies
WHERE schemaname = 'public' AND tablename = 'profiles'
ORDER BY policyname;

-- 0.3 Trigger-e existente pe public.profiles și auth.users
SELECT event_object_schema, event_object_table, trigger_name, event_manipulation, action_timing
FROM information_schema.triggers
WHERE (event_object_schema = 'public' AND event_object_table = 'profiles')
   OR (event_object_schema = 'auth' AND event_object_table = 'users')
ORDER BY event_object_schema, event_object_table, trigger_name;

-- 0.4 Duplicate paypal_subscription_id (trebuie să returneze 0 rânduri)
SELECT btrim(paypal_subscription_id) AS normalized_sub_id, count(*) AS cnt
FROM public.profiles
WHERE paypal_subscription_id IS NOT NULL AND btrim(paypal_subscription_id) <> ''
GROUP BY btrim(paypal_subscription_id)
HAVING count(*) > 1;

-- 0.5 Verifică utilizatorii VIP, rândurile cu plan_status NULL și email_confirmed_at
-- ATENȚIE: noul refreshSession() cere strict is_vip = true AND plan_status = 'ACTIVE'
-- și email_confirmed_at nenul pentru contul proprietarului (onisss03@gmail.com).
SELECT p.id, p.email, p.is_vip, p.plan_status, p.paypal_subscription_id, u.email_confirmed_at
FROM public.profiles p
LEFT JOIN auth.users u ON u.id = p.id
WHERE p.is_vip = true
   OR p.plan_status = 'ACTIVE'
   OR lower(btrim(COALESCE(p.email, ''))) = 'onisss03@gmail.com';

-- 0.6 AUDIT CRITIC: toate funcțiile SECURITY DEFINER din schema public și grant-urile lor
-- Orice funcție SECURITY DEFINER apelabilă de PUBLIC/anon/authenticated care
-- scrie în public.profiles poate ocoli trigger-ul protect_profile_billing_columns!
-- NOTĂ: public_can_exec verifică direct ACL-ul pentru pseudo-rolul PUBLIC (grantee = 0::oid),
-- incluzând implicit privilegiile default când p.proacl IS NULL (via acldefault).
-- anon/authenticated/service_role folosesc has_function_privilege() pentru privilegiul
-- EFECTIV (direct + moștenit, inclusiv din PUBLIC).
SELECT
  n.nspname AS schema_name,
  p.proname AS function_name,
  pg_get_function_identity_arguments(p.oid) AS args,
  pg_get_userbyid(p.proowner) AS owner,
  p.prosecdef AS is_security_definer,
  p.proconfig AS config_settings,
  EXISTS (
    SELECT 1
    FROM pg_catalog.aclexplode(
      COALESCE(p.proacl, pg_catalog.acldefault('f'::"char", p.proowner))
    ) AS acl
    WHERE acl.grantee = 0::oid
      AND acl.privilege_type = 'EXECUTE'
  ) AS public_can_exec,
  has_function_privilege('anon', p.oid, 'EXECUTE') AS anon_can_exec,
  has_function_privilege('authenticated', p.oid, 'EXECUTE') AS authenticated_can_exec,
  has_function_privilege('service_role', p.oid, 'EXECUTE') AS service_role_can_exec
FROM pg_proc p
JOIN pg_namespace n ON n.oid = p.pronamespace
WHERE n.nspname = 'public'
  AND p.prokind IN ('f', 'p')
  AND (p.prosecdef = true OR pg_get_functiondef(p.oid) ILIKE '%profiles%')
ORDER BY p.prosecdef DESC, p.proname;

-- 0.7 Verifică eventuale duplicate de email (case-insensitive) în public.profiles
SELECT lower(btrim(email)) AS normalized_email, count(*) AS cnt
FROM public.profiles
WHERE email IS NOT NULL AND btrim(email) <> ''
GROUP BY lower(btrim(email))
HAVING count(*) > 1;

-- 0.8 Privilegii curente pe coloane și constrângeri CHECK / UNIQUE / FK pe public.profiles
-- Verifică dacă plan_status are o constrângere CHECK/enum care trebuie să permită toate valorile:
--   FREE, PENDING_PAYMENT, ACTIVE, CANCELLED, SUSPENDED, EXPIRED, PAYMENT_FAILED,
--   DENIED, REFUNDED, REVERSED, DISPUTED
SELECT grantee, privilege_type, column_name
FROM information_schema.column_privileges
WHERE table_schema = 'public' AND table_name = 'profiles'
ORDER BY grantee, privilege_type, column_name;

SELECT conname, contype, pg_get_constraintdef(oid) AS definition
FROM pg_constraint
WHERE conrelid = 'public.profiles'::regclass
  AND contype IN ('c', 'u', 'f')
ORDER BY contype, conname;

-- 0.9 Compatibilitate upgrade (dacă ai rulat anterior v1/v2/v3)
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_name IN ('paypal_webhook_events', 'paypal_sales', 'paypal_refunds')
ORDER BY table_name;

SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name = 'profiles'
  AND column_name IN ('last_paypal_revoke_at', 'last_paypal_revoke_sub_id')
ORDER BY column_name;

-- 0.10 Compatibilitate v3.3 (verifică existența tabelei de blocaj și a RPC-ului paypal-precheck)
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_name = 'paypal_checkout_locks';

SELECT p.proname AS function_name, pg_get_function_identity_arguments(p.oid) AS args
FROM pg_proc p
JOIN pg_namespace n ON n.oid = p.pronamespace
WHERE n.nspname = 'public'
  AND p.proname IN ('apply_paypal_webhook_event', 'manage_paypal_checkout_lock')
ORDER BY p.proname;

-- 0.11 Audit read-only v3.4: profiluri și vânzări cu stări terminale sau fără timestamp plății
-- Confirmă dacă există profiluri REFUNDED/REVERSED/DISPUTED cu is_vip = true (anomalii)
-- sau vânzări terminale pentru verificarea politicii anti-reactivare v3.4.
SELECT id, email, is_vip, plan_status, paypal_subscription_id, last_paid_sale_id, last_paid_at,
       last_paypal_revoke_at, last_paypal_revoke_sub_id
FROM public.profiles
WHERE upper(btrim(COALESCE(plan_status, ''))) IN ('REFUNDED', 'REVERSED', 'DISPUTED')
ORDER BY last_paypal_revoke_at DESC NULLS LAST;

SELECT sale_id, subscription_id, user_id, amount_cents, currency, refunded_cents, sale_state, sale_time
FROM public.paypal_sales
WHERE sale_state IN ('REFUNDED', 'REVERSED', 'DISPUTED', 'PARTIALLY_REFUNDED')
ORDER BY updated_at DESC;

-- =============================================================================
-- ÎNAINTE DE A RULA BLOCUL BEGIN ... COMMIT:
-- • Dacă Pasul 0.2 arată politici vechi (altele decât profiles_select_own,
--   profiles_insert_own_non_vip, profiles_update_own), șterge-le explicit:
--     DROP POLICY IF EXISTS "<nume_politica_veche>" ON public.profiles;
-- • Dacă Pasul 0.4 găsește duplicate paypal_subscription_id, curăță-le manual.
-- • Dacă Pasul 0.6 găsește alte funcții SECURITY DEFINER apelabile de PUBLIC,
--   anon sau authenticated care modifică profiles, revocă-le EXECUTE sau elimină-le.
-- • Dacă Pasul 0.1 NU conține coloanele full_name / birth_date, ajustează atât
--   GRANT INSERT (...) cât și GRANT UPDATE (...) de la Pasul 2 (și funcția opțională
--   de la Pasul 5, dacă decizi ulterior să o activezi).
-- • Dacă Pasul 0.1 arată coloane NOT NULL fără DEFAULT în afara (id, email, full_name,
--   birth_date), confirmă dacă trebuie să primească DEFAULT server-side sau dacă sunt
--   editabile de utilizator. NU include niciodată coloane administrative/VIP în GRANT INSERT!
-- • Dacă Pasul 0.1 conține coloane sensibile suplimentare (ex. role, is_admin,
--   vip_until, expires_at, credits), adaugă-le explicit în trigger-ul de la Pasul 3
--   (atât la ramura INSERT, cât și la ramura UPDATE) și verifică și WITH CHECK.
-- • Dacă Pasul 0.5 arată un rând VIP legitim cu plan_status IS NULL, actualizează-l
--   manual la 'ACTIVE' înainte de a publica frontend-ul.
-- • Dacă Pasul 0.8 arată o constrângere CHECK/enum pe plan_status care respinge oricare
--   dintre valorile enumerate la 0.8, actualizeaz-o explicit înainte de webhook.
-- • Pasul 5 (trigger pe auth.users) NU se activează automat: confirmă întâi 0.1 și 0.3
--   și dacă opțiunea Confirm Email este activă în Supabase Auth.
-- =============================================================================

BEGIN;

-- -----------------------------------------------------------------------------
-- PASUL 1: Coloane server-only pe profiles, defaults, index unic + tabele PayPal
-- -----------------------------------------------------------------------------
ALTER TABLE public.profiles
  ALTER COLUMN is_vip SET DEFAULT false;

ALTER TABLE public.profiles
  ALTER COLUMN plan_status SET DEFAULT 'FREE';

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS last_paid_sale_id text,
  ADD COLUMN IF NOT EXISTS last_paid_at timestamptz,
  ADD COLUMN IF NOT EXISTS last_paypal_event_at timestamptz,
  ADD COLUMN IF NOT EXISTS last_paypal_revoke_at timestamptz,
  ADD COLUMN IF NOT EXISTS last_paypal_revoke_sub_id text;

-- Previne ca două profiluri să împartă același paypal_subscription_id (inclusiv cu spații)
CREATE UNIQUE INDEX IF NOT EXISTS profiles_paypal_subscription_id_unique_idx
  ON public.profiles (btrim(paypal_subscription_id))
  WHERE paypal_subscription_id IS NOT NULL AND btrim(paypal_subscription_id) <> '';

-- Tabelă de idempotență și audit pentru evenimentele PayPal (accesibilă DOAR service_role)
CREATE TABLE IF NOT EXISTS public.paypal_webhook_events (
  event_id text PRIMARY KEY,
  event_type text NOT NULL,
  subscription_id text,
  sale_id text,
  event_time timestamptz,
  outcome text NOT NULL DEFAULT 'processing',
  details jsonb NOT NULL DEFAULT '{}'::jsonb,
  received_at timestamptz NOT NULL DEFAULT now(),
  processed_at timestamptz
);

CREATE INDEX IF NOT EXISTS paypal_webhook_events_subscription_id_idx
  ON public.paypal_webhook_events (subscription_id)
  WHERE subscription_id IS NOT NULL;

-- Evidența autoritativă a tranzacțiilor (previne reactivarea unui sale_id rambursat/stornat)
CREATE TABLE IF NOT EXISTS public.paypal_sales (
  sale_id text PRIMARY KEY,
  subscription_id text NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  amount_cents integer,
  currency text,
  refunded_cents integer NOT NULL DEFAULT 0,
  sale_state text NOT NULL,
  sale_time timestamptz,
  last_event_time timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS paypal_sales_subscription_id_idx
  ON public.paypal_sales (subscription_id);

-- Evidența individuală a rambursărilor (deduplicare refund_id pentru rambursări parțiale secvențiale)
CREATE TABLE IF NOT EXISTS public.paypal_refunds (
  refund_id text PRIMARY KEY,
  sale_id text NOT NULL,
  subscription_id text,
  amount_cents integer,
  currency text,
  event_time timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Blocaj atomic server-side pentru checkout PayPal (v3.3 — accesibil DOAR service_role)
-- TTL-uri confirmate:
--   • CHECKING: 60 secunde
--   • LEASED: 10 minute
--   • COOLDOWN (după eroare temporară): 10 secunde
--   • AWAITING_WEBHOOK: persistent până la rezolvare autoritativă PayPal/webhook
CREATE TABLE IF NOT EXISTS public.paypal_checkout_locks (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  state text NOT NULL DEFAULT 'IDLE'
    CHECK (state IN ('IDLE', 'CHECKING', 'LEASED', 'COOLDOWN', 'AWAITING_WEBHOOK')),
  lease_token uuid,
  subscription_id text,
  last_reason text,
  last_http_status integer,
  expires_at timestamptz,
  cooldown_until timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS paypal_checkout_locks_state_expires_idx
  ON public.paypal_checkout_locks (state, expires_at);

CREATE UNIQUE INDEX IF NOT EXISTS paypal_checkout_locks_active_sub_unique_idx
  ON public.paypal_checkout_locks (btrim(subscription_id))
  WHERE subscription_id IS NOT NULL
    AND btrim(subscription_id) <> ''
    AND btrim(subscription_id) <> 'necunoscut'
    AND state IN ('CHECKING', 'LEASED', 'AWAITING_WEBHOOK');

-- -----------------------------------------------------------------------------
-- PASUL 2: Privilegii minime + Row Level Security (RLS)
-- -----------------------------------------------------------------------------
REVOKE ALL ON TABLE public.profiles FROM PUBLIC;
REVOKE ALL ON TABLE public.profiles FROM anon;
REVOKE ALL ON TABLE public.profiles FROM authenticated;

GRANT SELECT ON TABLE public.profiles TO authenticated;
-- Defense-in-depth (v3): restrânge și INSERT la nivel de coloană, astfel încât rolul
-- authenticated să nu poată specifica niciodată câmpuri VIP, administrative sau PayPal
-- (is_vip, plan_status, paypal_subscription_id, last_paid_*, last_paypal_*, role etc.).
-- Coloanele omise (ex. is_vip, plan_status) primesc valorile DEFAULT definite la Pasul 1.
-- Confirmă la Pasul 0.1 că full_name și birth_date există și că nu lipsește o altă coloană
-- NOT NULL fără DEFAULT necesară creării profilului.
GRANT INSERT (id, email, full_name, birth_date) ON TABLE public.profiles TO authenticated;
-- Clientul poate actualiza exclusiv câmpurile editabile ale profilului.
GRANT UPDATE (full_name, birth_date) ON TABLE public.profiles TO authenticated;
GRANT ALL ON TABLE public.profiles TO service_role;

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Gardează împotriva politicilor vechi permisive uitate (PostgreSQL combină politicile cu OR!).
DO $$
DECLARE
  v_extra text;
BEGIN
  SELECT string_agg(policyname, ', ' ORDER BY policyname)
    INTO v_extra
  FROM pg_policies
  WHERE schemaname = 'public'
    AND tablename = 'profiles'
    AND policyname NOT IN ('profiles_select_own', 'profiles_insert_own_non_vip', 'profiles_update_own')
    AND NOT (roles = ARRAY['service_role']::name[]);

  IF v_extra IS NOT NULL THEN
    RAISE EXCEPTION 'Există politici vechi pe public.profiles: [%]. Verifică-le la Pasul 0.2 și șterge-le explicit cu DROP POLICY înainte de a rula acest bloc.', v_extra;
  END IF;
END;
$$;

DROP POLICY IF EXISTS "profiles_select_own" ON public.profiles;
CREATE POLICY "profiles_select_own"
  ON public.profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_insert_own_non_vip" ON public.profiles;
CREATE POLICY "profiles_insert_own_non_vip"
  ON public.profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = id
    AND lower(btrim(COALESCE(email, ''))) <> ''
    AND lower(btrim(COALESCE(email, ''))) = lower(btrim(COALESCE(auth.jwt() ->> 'email', '')))
    AND COALESCE(is_vip, false) = false
    AND COALESCE(plan_status, 'FREE') = 'FREE'
    AND NULLIF(btrim(COALESCE(paypal_subscription_id, '')), '') IS NULL
    AND last_paid_sale_id IS NULL
    AND last_paid_at IS NULL
    AND last_paypal_event_at IS NULL
    AND last_paypal_revoke_at IS NULL
    AND last_paypal_revoke_sub_id IS NULL
  );

DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;
CREATE POLICY "profiles_update_own"
  ON public.profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Blochează complet accesul clientului la tabelele interne PayPal
REVOKE ALL ON TABLE public.paypal_webhook_events FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.paypal_sales FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.paypal_refunds FROM PUBLIC, anon, authenticated;

GRANT ALL ON TABLE public.paypal_webhook_events TO service_role;
GRANT ALL ON TABLE public.paypal_sales TO service_role;
GRANT ALL ON TABLE public.paypal_refunds TO service_role;

ALTER TABLE public.paypal_webhook_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.paypal_sales ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.paypal_refunds ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.paypal_checkout_locks FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.paypal_checkout_locks TO service_role;
ALTER TABLE public.paypal_checkout_locks ENABLE ROW LEVEL SECURITY;

-- -----------------------------------------------------------------------------
-- PASUL 3: Trigger SECURITY INVOKER de protecție a coloanelor sensibile
-- (NU este marcat SECURITY DEFINER, deci current_user rămâne 'authenticated'
-- pentru apelurile din browser!)
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.protect_profile_billing_columns()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
DECLARE
  jwt_role text := COALESCE(
    NULLIF(current_setting('request.jwt.claim.role', true), ''),
    NULLIF((NULLIF(current_setting('request.jwt.claims', true), '')::jsonb ->> 'role'), ''),
    ''
  );
  jwt_email text := lower(btrim(COALESCE(auth.jwt() ->> 'email', '')));
  is_privileged boolean := (
    current_user IN ('postgres', 'supabase_admin', 'service_role')
    OR jwt_role = 'service_role'
  );
BEGIN
  IF is_privileged THEN
    RETURN NEW;
  END IF;

  IF TG_OP = 'INSERT' THEN
    IF NEW.id IS DISTINCT FROM auth.uid() THEN
      RAISE EXCEPTION 'Inserarea unui profil pentru alt utilizator nu este permisă.';
    END IF;
    IF jwt_email = '' OR lower(btrim(COALESCE(NEW.email, ''))) IS DISTINCT FROM jwt_email THEN
      RAISE EXCEPTION 'Coloana email la INSERT trebuie să corespundă emailului autentificat.';
    END IF;
    IF COALESCE(NEW.is_vip, false) IS DISTINCT FROM false THEN
      RAISE EXCEPTION 'Modificarea manuală a is_vip nu este permisă din client.';
    END IF;
    IF COALESCE(NEW.plan_status, 'FREE') IS DISTINCT FROM 'FREE' THEN
      RAISE EXCEPTION 'Modificarea manuală a plan_status nu este permisă din client.';
    END IF;
    IF NULLIF(btrim(COALESCE(NEW.paypal_subscription_id, '')), '') IS NOT NULL THEN
      RAISE EXCEPTION 'Setarea manuală a paypal_subscription_id nu este permisă din client.';
    END IF;
    IF NEW.last_paid_sale_id IS NOT NULL
       OR NEW.last_paid_at IS NOT NULL
       OR NEW.last_paypal_event_at IS NOT NULL
       OR NEW.last_paypal_revoke_at IS NOT NULL
       OR NEW.last_paypal_revoke_sub_id IS NOT NULL THEN
      RAISE EXCEPTION 'Setarea manuală a câmpurilor de facturare PayPal nu este permisă din client.';
    END IF;
    NEW.email := jwt_email;
    NEW.paypal_subscription_id := NULL;
    NEW.is_vip := false;
    NEW.plan_status := 'FREE';
    NEW.last_paid_sale_id := NULL;
    NEW.last_paid_at := NULL;
    NEW.last_paypal_event_at := NULL;
    NEW.last_paypal_revoke_at := NULL;
    NEW.last_paypal_revoke_sub_id := NULL;
    RETURN NEW;
  END IF;

  IF TG_OP = 'UPDATE' THEN
    IF NEW.id IS DISTINCT FROM OLD.id THEN
      RAISE EXCEPTION 'Modificarea coloanei id nu este permisă.';
    END IF;
    IF NEW.email IS DISTINCT FROM OLD.email THEN
      RAISE EXCEPTION 'Modificarea coloanei email nu este permisă din client.';
    END IF;
    IF NEW.is_vip IS DISTINCT FROM OLD.is_vip THEN
      RAISE EXCEPTION 'Modificarea manuală a is_vip nu este permisă din client.';
    END IF;
    IF NEW.plan_status IS DISTINCT FROM OLD.plan_status THEN
      RAISE EXCEPTION 'Modificarea manuală a plan_status nu este permisă din client.';
    END IF;
    IF NEW.paypal_subscription_id IS DISTINCT FROM OLD.paypal_subscription_id THEN
      RAISE EXCEPTION 'Modificarea manuală a paypal_subscription_id nu este permisă din client.';
    END IF;
    IF NEW.last_paid_sale_id IS DISTINCT FROM OLD.last_paid_sale_id
       OR NEW.last_paid_at IS DISTINCT FROM OLD.last_paid_at
       OR NEW.last_paypal_event_at IS DISTINCT FROM OLD.last_paypal_event_at
       OR NEW.last_paypal_revoke_at IS DISTINCT FROM OLD.last_paypal_revoke_at
       OR NEW.last_paypal_revoke_sub_id IS DISTINCT FROM OLD.last_paypal_revoke_sub_id THEN
      RAISE EXCEPTION 'Modificarea manuală a câmpurilor de facturare PayPal nu este permisă din client.';
    END IF;
    -- Dacă la Pasul 0.1 există și alte coloane sensibile (ex. role, is_admin, vip_until),
    -- adaugă verificări IS DISTINCT FROM și pentru ele aici.
    RETURN NEW;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_protect_profile_billing_columns ON public.profiles;
CREATE TRIGGER trg_protect_profile_billing_columns
  BEFORE INSERT OR UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.protect_profile_billing_columns();

-- -----------------------------------------------------------------------------
-- PASUL 4 (v3.4): Funcție atomică apply_paypal_webhook_event(jsonb)
-- Apelabilă EXCLUSIV de service_role (webhook Edge Function v3.4).
-- Folosește pg_advisory_xact_lock pentru serializare completă fără race conditions.
--
-- Contract JSON p_payload (v3.4):
--   Comune:
--     event_id (text, obligatoriu), event_type (text, obligatoriu),
--     action (IGNORED_LOG | GRANT_BLOCKED_SALE_STATE | DISPUTE_CHARGEBACK |
--             GRANT | PENDING_PAYMENT | REFUND | REVOKE),
--     target_status (text, validat per acțiune),
--     subscription_id (text|null), sale_id (text|null), refund_id (text|null),
--     dispute_id (text|null), dispute_stage (text|null), dispute_status (text|null),
--     plan_id (text|null), expected_plan_id (text|null),
--     custom_id (uuid text|null), currency (text|null),
--     total_refunded_currency (text|null), original_currency (text|null),
--     sale_cents (integer>=0|null), refund_cents (integer>=0|null),
--     total_refunded_cents (integer>=0|null), original_sale_cents (integer>=0|null),
--     refund_state (text|null: 'completed'|'pending'),
--     auth_sale_state (text|null), auth_sub_status (text|null),
--     event_time (timestamptz ISO|null), sale_time (timestamptz ISO|null),
--     is_renewal_failure (boolean, default false),
--     is_stale_404 (boolean, default false — permis doar pe REFUND/REVOKE),
--     disputed_sale_ids (jsonb array of text),
--     disputed_sale_subscriptions (jsonb object {sale_id: subscription_id}),
--     details (jsonb object, default {})
--
--   Valori outcome returnate:
--     granted | pending_payment | revoked | partial_refund_logged |
--     ignored | duplicate_event | unmatched_profile | duplicate_subscription |
--     invalid_payload | failed
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.apply_paypal_webhook_event(p_payload jsonb)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  -- Constante autoritative de producție iTitularizare (fail-closed)
  c_expected_plan_id constant text := 'P-8C4006598W3929547NMZZIBQ';
  c_expected_currency constant text := 'EUR';
  c_expected_amount_cents constant integer := 20000;
  c_uuid_regex constant text := '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$';

  v_jwt_role text := COALESCE(
    NULLIF(current_setting('request.jwt.claim.role', true), ''),
    NULLIF((NULLIF(current_setting('request.jwt.claims', true), '')::jsonb ->> 'role'), ''),
    ''
  );

  v_event_id text;
  v_event_type text;
  v_action text;
  v_target_status text;
  v_subscription_id text;
  v_sale_id text;
  v_refund_id text;
  v_dispute_id text;
  v_dispute_stage text;
  v_dispute_status text;
  v_plan_id text;
  v_expected_plan_id text;
  v_custom_id text;
  v_currency text;
  v_total_refunded_currency text;
  v_orig_currency text;
  v_sale_cents integer := NULL;
  v_refund_cents integer := NULL;
  v_total_refunded_cents integer := NULL;
  v_orig_sale_cents integer := NULL;
  v_refund_state text;
  v_auth_sale_state text;
  v_auth_sub_status text;
  v_event_time timestamptz := NULL;
  v_sale_time timestamptz := NULL;
  v_ref_sale_time timestamptz := NULL;
  v_is_renewal_failure boolean := false;
  v_is_stale_404 boolean := false;
  v_details jsonb := '{}'::jsonb;
  v_disputed_sale_ids text[] := ARRAY[]::text[];
  v_disputed_sale_subs jsonb := '{}'::jsonb;

  v_tmp_raw jsonb;
  v_tmp_txt text;
  v_tmp_num numeric;
  v_tmp_key text;
  v_tmp_val text;

  v_existing_evt record;
  v_sale_row public.paypal_sales%ROWTYPE;
  v_sale_found boolean := false;
  v_refund_row public.paypal_refunds%ROWTYPE;
  v_profile public.profiles%ROWTYPE;
  v_auth_user_id uuid := NULL;
  v_auth_user_email text := NULL;
  v_target_user_id uuid := NULL;
  v_match_count integer := 0;
  v_matched_by text := '';
  v_same_or_unbound boolean := false;
  v_user_sub_mismatch_warn boolean := false;
  v_updated_count integer := 0;
  v_profile_ps text := '';
  v_has_terminal_history boolean := false;
  v_has_terminal_sale boolean := false;
  v_has_terminal_event boolean := false;

  v_inserted_sale_id text;
  v_inserted_refund_id text;
  v_is_new_refund boolean := false;
  v_eff_orig_cents integer;
  v_cum_refunded integer;
  v_expected_ref_currency text;
  v_orig_currency_mismatch boolean := false;
  v_refund_currency_mismatch boolean := false;
  v_total_currency_mismatch boolean := false;
  v_currency_mismatch boolean := false;
  v_is_full_refund boolean := false;
  v_older_cycle boolean := false;
  v_expected_event_type text;

  v_dispute_sub_ids text[] := ARRAY[]::text[];
  v_lock_sub_id text;
  v_dispute_sale_id text;
  v_dispute_sub_id text;
  v_dispute_profile public.profiles%ROWTYPE;
  v_dispute_profile_id uuid := NULL;
  v_dispute_profile_count integer := 0;
  v_dispute_profile_ps text := '';
  v_disputes_revoked integer := 0;
  v_disputes_matched integer := 0;
  v_revoke_ts timestamptz;
BEGIN
  -- Protecție runtime (complementar REVOKE/GRANT)
  IF v_jwt_role <> 'service_role'
     AND session_user NOT IN ('postgres', 'supabase_admin', 'service_role') THEN
    RAISE EXCEPTION 'Forbidden: apply_paypal_webhook_event este rezervată exclusiv rolului service_role.';
  END IF;

  -- Validare strictă structură JSON top-level (fără cast-uri neprinse)
  IF p_payload IS NULL OR jsonb_typeof(p_payload) <> 'object' THEN
    RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'payload_not_object');
  END IF;

  -- Verificare tipuri pentru câmpurile string (previne coercia silențioasă obiect/array -> text)
  FOREACH v_tmp_key IN ARRAY ARRAY[
    'event_id', 'event_type', 'action', 'target_status', 'subscription_id',
    'sale_id', 'refund_id', 'dispute_id', 'dispute_stage', 'dispute_status',
    'plan_id', 'expected_plan_id', 'custom_id', 'currency',
    'total_refunded_currency', 'original_currency', 'refund_state',
    'auth_sale_state', 'auth_sub_status', 'event_time', 'sale_time'
  ] LOOP
    v_tmp_raw := p_payload -> v_tmp_key;
    IF v_tmp_raw IS NOT NULL AND jsonb_typeof(v_tmp_raw) NOT IN ('string', 'null') THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_string_field', 'field', v_tmp_key);
    END IF;
  END LOOP;

  -- Validare details (obiect JSON sau null)
  v_tmp_raw := p_payload -> 'details';
  IF v_tmp_raw IS NOT NULL AND jsonb_typeof(v_tmp_raw) <> 'null' THEN
    IF jsonb_typeof(v_tmp_raw) <> 'object' THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_details');
    END IF;
    v_details := v_tmp_raw;
  END IF;

  -- Validare booleans
  v_tmp_raw := p_payload -> 'is_renewal_failure';
  IF v_tmp_raw IS NOT NULL AND jsonb_typeof(v_tmp_raw) <> 'null' THEN
    IF jsonb_typeof(v_tmp_raw) <> 'boolean' THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_boolean_field', 'field', 'is_renewal_failure');
    END IF;
    v_is_renewal_failure := (v_tmp_raw::text = 'true');
  END IF;

  v_tmp_raw := p_payload -> 'is_stale_404';
  IF v_tmp_raw IS NOT NULL AND jsonb_typeof(v_tmp_raw) <> 'null' THEN
    IF jsonb_typeof(v_tmp_raw) <> 'boolean' THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_boolean_field', 'field', 'is_stale_404');
    END IF;
    v_is_stale_404 := (v_tmp_raw::text = 'true');
  END IF;

  -- Validare integer >= 0 (acceptă JSON integer sau string numeric strict, fără fracții/negative/overflow)
  FOREACH v_tmp_key IN ARRAY ARRAY['sale_cents', 'refund_cents', 'total_refunded_cents', 'original_sale_cents'] LOOP
    v_tmp_raw := p_payload -> v_tmp_key;
    v_tmp_txt := NULL;
    IF v_tmp_raw IS NOT NULL AND jsonb_typeof(v_tmp_raw) <> 'null' THEN
      IF jsonb_typeof(v_tmp_raw) = 'number' THEN
        v_tmp_txt := btrim(v_tmp_raw::text);
      ELSIF jsonb_typeof(v_tmp_raw) = 'string' THEN
        v_tmp_txt := NULLIF(btrim(p_payload ->> v_tmp_key), '');
      ELSE
        RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_integer_field', 'field', v_tmp_key);
      END IF;

      IF v_tmp_txt IS NOT NULL THEN
        IF v_tmp_txt !~ '^\d+$' THEN
          RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_integer_field', 'field', v_tmp_key);
        END IF;
        v_tmp_num := v_tmp_txt::numeric;
        IF v_tmp_num < 0 OR v_tmp_num > 2147483647 THEN
          RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'integer_out_of_range', 'field', v_tmp_key);
        END IF;
        IF v_tmp_key = 'sale_cents' THEN
          v_sale_cents := v_tmp_num::integer;
        ELSIF v_tmp_key = 'refund_cents' THEN
          v_refund_cents := v_tmp_num::integer;
        ELSIF v_tmp_key = 'total_refunded_cents' THEN
          v_total_refunded_cents := v_tmp_num::integer;
        ELSIF v_tmp_key = 'original_sale_cents' THEN
          v_orig_sale_cents := v_tmp_num::integer;
        END IF;
      END IF;
    END IF;
  END LOOP;

  -- Validare timestamptz (safe parsing fără excepții neprinse)
  v_tmp_txt := NULLIF(btrim(COALESCE(p_payload ->> 'event_time', '')), '');
  IF v_tmp_txt IS NOT NULL THEN
    BEGIN
      v_event_time := v_tmp_txt::timestamptz;
    EXCEPTION WHEN invalid_datetime_format OR datetime_field_overflow THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_event_time');
    END;
  END IF;

  v_tmp_txt := NULLIF(btrim(COALESCE(p_payload ->> 'sale_time', '')), '');
  IF v_tmp_txt IS NOT NULL THEN
    BEGIN
      v_sale_time := v_tmp_txt::timestamptz;
    EXCEPTION WHEN invalid_datetime_format OR datetime_field_overflow THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_sale_time');
    END;
  END IF;

  -- Validare disputed_sale_ids (array de string-uri sau null)
  v_tmp_raw := p_payload -> 'disputed_sale_ids';
  IF v_tmp_raw IS NOT NULL AND jsonb_typeof(v_tmp_raw) <> 'null' THEN
    IF jsonb_typeof(v_tmp_raw) <> 'array' THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_disputed_sale_ids');
    END IF;
    IF EXISTS (
      SELECT 1 FROM jsonb_array_elements(v_tmp_raw) AS el
      WHERE jsonb_typeof(el) <> 'string'
    ) THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_disputed_sale_ids');
    END IF;
    SELECT COALESCE(array_agg(DISTINCT btrim(val) ORDER BY btrim(val)), ARRAY[]::text[])
      INTO v_disputed_sale_ids
    FROM jsonb_array_elements_text(v_tmp_raw) AS val
    WHERE btrim(val) <> '';
  END IF;

  -- Validare disputed_sale_subscriptions (obiect {sale_id: subscription_id} sau null)
  v_tmp_raw := p_payload -> 'disputed_sale_subscriptions';
  IF v_tmp_raw IS NOT NULL AND jsonb_typeof(v_tmp_raw) <> 'null' THEN
    IF jsonb_typeof(v_tmp_raw) <> 'object' THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_disputed_sale_subscriptions');
    END IF;
    IF EXISTS (
      SELECT 1 FROM jsonb_each(v_tmp_raw) AS kv
      WHERE jsonb_typeof(kv.value) NOT IN ('string', 'null')
    ) THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_disputed_sale_subscriptions');
    END IF;
    v_disputed_sale_subs := v_tmp_raw;
  END IF;

  -- Extragere câmpuri normalizate
  v_event_id := btrim(COALESCE(p_payload ->> 'event_id', ''));
  v_event_type := btrim(COALESCE(p_payload ->> 'event_type', ''));
  v_action := upper(btrim(COALESCE(p_payload ->> 'action', '')));
  v_target_status := upper(btrim(COALESCE(p_payload ->> 'target_status', '')));
  v_subscription_id := NULLIF(btrim(COALESCE(p_payload ->> 'subscription_id', '')), '');
  v_sale_id := NULLIF(btrim(COALESCE(p_payload ->> 'sale_id', '')), '');
  v_refund_id := NULLIF(btrim(COALESCE(p_payload ->> 'refund_id', '')), '');
  v_dispute_id := NULLIF(btrim(COALESCE(p_payload ->> 'dispute_id', '')), '');
  v_dispute_stage := NULLIF(upper(btrim(COALESCE(p_payload ->> 'dispute_stage', ''))), '');
  v_dispute_status := NULLIF(upper(btrim(COALESCE(p_payload ->> 'dispute_status', ''))), '');
  v_plan_id := NULLIF(btrim(COALESCE(p_payload ->> 'plan_id', '')), '');
  v_expected_plan_id := NULLIF(btrim(COALESCE(p_payload ->> 'expected_plan_id', '')), '');
  v_custom_id := NULLIF(btrim(COALESCE(p_payload ->> 'custom_id', '')), '');
  v_currency := NULLIF(upper(btrim(COALESCE(p_payload ->> 'currency', ''))), '');
  v_total_refunded_currency := NULLIF(upper(btrim(COALESCE(p_payload ->> 'total_refunded_currency', ''))), '');
  v_orig_currency := NULLIF(upper(btrim(COALESCE(p_payload ->> 'original_currency', ''))), '');
  v_refund_state := NULLIF(lower(btrim(COALESCE(p_payload ->> 'refund_state', ''))), '');
  v_auth_sale_state := NULLIF(lower(btrim(COALESCE(p_payload ->> 'auth_sale_state', ''))), '');
  v_auth_sub_status := NULLIF(upper(btrim(COALESCE(p_payload ->> 'auth_sub_status', ''))), '');
  v_revoke_ts := COALESCE(v_event_time, now());

  IF v_event_id = '' OR v_event_type = '' OR v_action = '' THEN
    RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'missing_event_fields');
  END IF;

  IF v_action NOT IN (
    'IGNORED_LOG', 'GRANT_BLOCKED_SALE_STATE', 'DISPUTE_CHARGEBACK',
    'GRANT', 'PENDING_PAYMENT', 'REFUND', 'REVOKE'
  ) THEN
    RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'unknown_action');
  END IF;

  -- Validare expected_plan_id dacă a fost trimis
  IF v_expected_plan_id IS NOT NULL AND v_expected_plan_id <> c_expected_plan_id THEN
    RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'unexpected_expected_plan_id');
  END IF;

  -- Păstrează metadata top-level în details pentru audit (fără a suprascrie chei existente)
  IF v_refund_id IS NOT NULL AND NOT (v_details ? 'refund_id') THEN
    v_details := v_details || jsonb_build_object('refund_id', v_refund_id);
  END IF;
  IF v_dispute_id IS NOT NULL AND NOT (v_details ? 'dispute_id') THEN
    v_details := v_details || jsonb_build_object('dispute_id', v_dispute_id);
  END IF;
  IF v_dispute_stage IS NOT NULL AND NOT (v_details ? 'dispute_stage') THEN
    v_details := v_details || jsonb_build_object('dispute_stage', v_dispute_stage);
  END IF;
  IF v_dispute_status IS NOT NULL AND NOT (v_details ? 'dispute_status') THEN
    v_details := v_details || jsonb_build_object('dispute_status', v_dispute_status);
  END IF;
  IF v_plan_id IS NOT NULL AND NOT (v_details ? 'plan_id') THEN
    v_details := v_details || jsonb_build_object('plan_id', v_plan_id);
  END IF;
  IF v_refund_state IS NOT NULL AND NOT (v_details ? 'refund_state') THEN
    v_details := v_details || jsonb_build_object('refund_state', v_refund_state);
  END IF;
  IF v_is_stale_404 THEN
    v_details := v_details || jsonb_build_object('is_stale_404', true);
  END IF;

  -- Validări de contract per acțiune înainte de a înregistra evenimentul
  IF v_action = 'GRANT_BLOCKED_SALE_STATE' THEN
    IF v_event_type <> 'PAYMENT.SALE.COMPLETED' THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'event_type_action_mismatch');
    END IF;
    IF v_sale_id IS NULL OR v_subscription_id IS NULL THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'missing_sale_or_subscription_id');
    END IF;
    IF v_auth_sale_state IS NULL
       OR v_auth_sale_state NOT IN ('refunded', 'reversed', 'denied', 'disputed', 'partially_refunded') THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_blocked_sale_state');
    END IF;
  ELSIF v_action = 'DISPUTE_CHARGEBACK' THEN
    IF v_event_type NOT IN ('CUSTOMER.DISPUTE.CREATED', 'CUSTOMER.DISPUTE.UPDATED', 'CUSTOMER.DISPUTE.RESOLVED') THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'event_type_action_mismatch');
    END IF;
    IF v_target_status <> '' AND v_target_status <> 'DISPUTED' THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_target_status');
    END IF;
  ELSIF v_action = 'GRANT' THEN
    IF v_event_type <> 'PAYMENT.SALE.COMPLETED' THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'event_type_action_mismatch');
    END IF;
    IF v_target_status <> 'ACTIVE' THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_target_status');
    END IF;
  ELSIF v_action = 'PENDING_PAYMENT' THEN
    IF v_event_type NOT IN ('BILLING.SUBSCRIPTION.ACTIVATED', 'BILLING.SUBSCRIPTION.RE-ACTIVATED') THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'event_type_action_mismatch');
    END IF;
    IF v_target_status <> 'PENDING_PAYMENT' THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_target_status');
    END IF;
  ELSIF v_action = 'REFUND' THEN
    IF v_event_type <> 'PAYMENT.SALE.REFUNDED' THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'event_type_action_mismatch');
    END IF;
    IF v_target_status <> 'REFUNDED' THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_target_status');
    END IF;
  ELSIF v_action = 'REVOKE' THEN
    IF v_target_status NOT IN ('REVERSED', 'DENIED', 'CANCELLED', 'SUSPENDED', 'EXPIRED', 'PAYMENT_FAILED') THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_target_status');
    END IF;
    v_expected_event_type := CASE v_target_status
      WHEN 'REVERSED' THEN 'PAYMENT.SALE.REVERSED'
      WHEN 'DENIED' THEN 'PAYMENT.SALE.DENIED'
      WHEN 'CANCELLED' THEN 'BILLING.SUBSCRIPTION.CANCELLED'
      WHEN 'SUSPENDED' THEN 'BILLING.SUBSCRIPTION.SUSPENDED'
      WHEN 'EXPIRED' THEN 'BILLING.SUBSCRIPTION.EXPIRED'
      WHEN 'PAYMENT_FAILED' THEN 'BILLING.SUBSCRIPTION.PAYMENT.FAILED'
    END;
    IF v_event_type <> v_expected_event_type THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'event_type_target_status_mismatch');
    END IF;
  END IF;

  -- Lock 1: serializare pe event_id (idempotență strictă)
  PERFORM pg_advisory_xact_lock(hashtextextended('itit_paypal_evt:' || v_event_id, 0));

  SELECT outcome, processed_at
    INTO v_existing_evt
  FROM public.paypal_webhook_events
  WHERE event_id = v_event_id;

  IF FOUND AND v_existing_evt.outcome IN ('granted', 'pending_payment', 'revoked', 'partial_refund_logged', 'ignored') THEN
    RETURN jsonb_build_object(
      'outcome', 'duplicate_event',
      'previousOutcome', v_existing_evt.outcome,
      'eventId', v_event_id
    );
  END IF;

  INSERT INTO public.paypal_webhook_events (
    event_id, event_type, subscription_id, sale_id, event_time, outcome, details, received_at
  )
  VALUES (
    v_event_id, v_event_type, v_subscription_id, v_sale_id, v_event_time, 'processing', v_details, now()
  )
  ON CONFLICT (event_id) DO UPDATE SET
    event_type = EXCLUDED.event_type,
    subscription_id = EXCLUDED.subscription_id,
    sale_id = EXCLUDED.sale_id,
    event_time = EXCLUDED.event_time,
    outcome = 'processing',
    details = EXCLUDED.details,
    received_at = now();

  -- Lock 2: serializare pe subscription_id (nu pentru DISPUTE_CHARGEBACK, care blochează toate
  -- abonamentele vizate sortate crescător pentru zero deadlock)
  IF v_action <> 'DISPUTE_CHARGEBACK' THEN
    IF v_subscription_id IS NOT NULL THEN
      PERFORM pg_advisory_xact_lock(hashtextextended('itit_paypal_sub:' || v_subscription_id, 0));
    ELSIF v_sale_id IS NOT NULL THEN
      PERFORM pg_advisory_xact_lock(hashtextextended('itit_paypal_sale:' || v_sale_id, 0));
    END IF;
  END IF;

  -- A. Eveniment verificat dar ignorat (cu înregistrare pentru idempotență și audit)
  IF v_action = 'IGNORED_LOG' THEN
    UPDATE public.paypal_webhook_events
      SET outcome = 'ignored', processed_at = now(), details = v_details
    WHERE event_id = v_event_id;
    RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', v_details ->> 'reason');
  END IF;

  -- B. PAYMENT.SALE.COMPLETED respins pentru că PayPal raportează sale refund/reversed/denied/disputed/partially_refunded
  IF v_action = 'GRANT_BLOCKED_SALE_STATE' THEN
    SELECT * INTO v_sale_row FROM public.paypal_sales WHERE sale_id = v_sale_id FOR UPDATE;
    IF FOUND
       AND NULLIF(btrim(COALESCE(v_sale_row.subscription_id, '')), '') IS NOT NULL
       AND btrim(v_sale_row.subscription_id) <> v_subscription_id THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object('reason', 'sale_subscription_mismatch')
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'saleId', v_sale_id, 'reason', 'sale_subscription_mismatch');
    END IF;

    INSERT INTO public.paypal_sales (
      sale_id, subscription_id, amount_cents, currency, sale_state, sale_time, last_event_time, updated_at
    )
    VALUES (
      v_sale_id, v_subscription_id, v_sale_cents, v_currency,
      upper(v_auth_sale_state), v_sale_time, v_event_time, now()
    )
    ON CONFLICT (sale_id) DO UPDATE SET
      amount_cents = COALESCE(public.paypal_sales.amount_cents, EXCLUDED.amount_cents),
      currency = COALESCE(public.paypal_sales.currency, EXCLUDED.currency),
      sale_state = CASE
        WHEN public.paypal_sales.sale_state IN ('REFUNDED', 'REVERSED', 'DISPUTED') THEN public.paypal_sales.sale_state
        WHEN EXCLUDED.sale_state IN ('REFUNDED', 'REVERSED', 'DISPUTED') THEN EXCLUDED.sale_state
        WHEN public.paypal_sales.sale_state = 'PARTIALLY_REFUNDED' AND EXCLUDED.sale_state = 'DENIED' THEN public.paypal_sales.sale_state
        ELSE EXCLUDED.sale_state
      END,
      sale_time = COALESCE(public.paypal_sales.sale_time, EXCLUDED.sale_time),
      last_event_time = GREATEST(COALESCE(public.paypal_sales.last_event_time, EXCLUDED.last_event_time), EXCLUDED.last_event_time),
      updated_at = now();

    UPDATE public.paypal_webhook_events
      SET outcome = 'ignored', processed_at = now(), details = v_details
    WHERE event_id = v_event_id;
    RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', v_details ->> 'reason');
  END IF;

  -- C. CUSTOMER.DISPUTE.CREATED / UPDATED / RESOLVED (chargeback / pierdere dispută)
  IF v_action = 'DISPUTE_CHARGEBACK' THEN
    IF array_length(v_disputed_sale_ids, 1) IS NULL THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object('reason', 'no_disputed_sale_ids')
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', 'no_disputed_sale_ids');
    END IF;

    -- Colectează toate abonamentele implicate (din paypal_sales + disputed_sale_subscriptions)
    -- și dobândește advisory lock-urile în ordine crescătoare strictă (zero deadlock).
    SELECT COALESCE(array_agg(DISTINCT sub_id ORDER BY sub_id), ARRAY[]::text[])
      INTO v_dispute_sub_ids
    FROM (
      SELECT btrim(s.subscription_id) AS sub_id
      FROM public.paypal_sales s
      WHERE s.sale_id = ANY(v_disputed_sale_ids)
        AND NULLIF(btrim(COALESCE(s.subscription_id, '')), '') IS NOT NULL
      UNION
      SELECT btrim(kv.value) AS sub_id
      FROM jsonb_each_text(v_disputed_sale_subs) AS kv
      WHERE kv.key = ANY(v_disputed_sale_ids)
        AND NULLIF(btrim(COALESCE(kv.value, '')), '') IS NOT NULL
      UNION
      SELECT v_subscription_id AS sub_id
      WHERE v_subscription_id IS NOT NULL
    ) AS all_subs;

    FOREACH v_lock_sub_id IN ARRAY v_dispute_sub_ids LOOP
      PERFORM pg_advisory_xact_lock(hashtextextended('itit_paypal_sub:' || v_lock_sub_id, 0));
    END LOOP;

    FOREACH v_dispute_sale_id IN ARRAY v_disputed_sale_ids LOOP
      v_sale_found := false;
      v_dispute_sub_id := NULL;
      v_ref_sale_time := NULL;

      SELECT * INTO v_sale_row FROM public.paypal_sales WHERE sale_id = v_dispute_sale_id FOR UPDATE;
      IF FOUND THEN
        v_sale_found := true;
        v_dispute_sub_id := NULLIF(btrim(COALESCE(v_sale_row.subscription_id, '')), '');
        v_ref_sale_time := v_sale_row.sale_time;
      ELSE
        v_tmp_val := NULLIF(btrim(COALESCE(v_disputed_sale_subs ->> v_dispute_sale_id, '')), '');
        IF v_tmp_val IS NOT NULL THEN
          v_dispute_sub_id := v_tmp_val;
        ELSIF v_subscription_id IS NOT NULL AND array_length(v_disputed_sale_ids, 1) = 1 THEN
          v_dispute_sub_id := v_subscription_id;
        END IF;
      END IF;

      -- Sari peste vânzările care nu pot fi asociate niciunei tranzacții cunoscute sau unui abonament verificat
      IF NOT v_sale_found AND v_dispute_sub_id IS NULL THEN
        CONTINUE;
      END IF;

      -- Verificare conflict subscription_id dacă ambele surse există
      v_tmp_val := NULLIF(btrim(COALESCE(v_disputed_sale_subs ->> v_dispute_sale_id, '')), '');
      IF v_sale_found AND v_tmp_val IS NOT NULL AND v_dispute_sub_id IS NOT NULL AND v_tmp_val <> v_dispute_sub_id THEN
        v_details := v_details || jsonb_build_object('mismatch_' || v_dispute_sale_id, v_dispute_sub_id || ' != ' || v_tmp_val);
        CONTINUE;
      END IF;

      v_disputes_matched := v_disputes_matched + 1;

      -- Lock profiles ÎNAINTE de paypal_sales update pentru consistență cu restul funcției
      v_dispute_profile_id := NULL;
      v_dispute_profile_count := 0;
      FOR v_dispute_profile IN
        SELECT * FROM public.profiles
        WHERE btrim(COALESCE(paypal_subscription_id, '')) = v_dispute_sub_id
        ORDER BY id
        FOR UPDATE
      LOOP
        v_dispute_profile_count := v_dispute_profile_count + 1;
        IF v_dispute_profile_count = 1 THEN
          v_dispute_profile_id := v_dispute_profile.id;
        END IF;
        IF NOT (
          v_dispute_profile.last_paid_sale_id IS NOT NULL
          AND v_dispute_profile.last_paid_sale_id <> v_dispute_sale_id
          AND v_ref_sale_time IS NOT NULL
          AND v_dispute_profile.last_paid_at IS NOT NULL
          AND v_ref_sale_time < v_dispute_profile.last_paid_at
        ) THEN
          v_dispute_profile_ps := upper(btrim(COALESCE(v_dispute_profile.plan_status, '')));
          UPDATE public.profiles
            SET is_vip = false,
                -- Nu retrograda REFUNDED/REVERSED către DISPUTED
                plan_status = CASE
                  WHEN v_dispute_profile_ps IN ('REFUNDED', 'REVERSED') THEN v_dispute_profile_ps
                  ELSE 'DISPUTED'
                END,
                last_paypal_revoke_at = GREATEST(COALESCE(last_paypal_revoke_at, v_revoke_ts), v_revoke_ts),
                last_paypal_revoke_sub_id = v_dispute_sub_id,
                last_paypal_event_at = GREATEST(COALESCE(last_paypal_event_at, v_event_time), v_event_time)
          WHERE id = v_dispute_profile.id;

          v_disputes_revoked := v_disputes_revoked + 1;

          UPDATE public.paypal_checkout_locks
            SET state = 'IDLE',
                lease_token = NULL,
                expires_at = NULL,
                cooldown_until = NULL,
                last_reason = 'webhook_disputed',
                updated_at = now()
          WHERE user_id = v_dispute_profile.id
            AND btrim(COALESCE(subscription_id, '')) = v_dispute_sub_id;
        END IF;
      END LOOP;

      IF v_sale_found THEN
        UPDATE public.paypal_sales
          SET sale_state = CASE
                WHEN sale_state IN ('REFUNDED', 'REVERSED') THEN sale_state
                ELSE 'DISPUTED'
              END,
              last_event_time = GREATEST(COALESCE(last_event_time, v_event_time), v_event_time),
              updated_at = now()
        WHERE sale_id = v_dispute_sale_id;
      ELSE
        -- Dispută sosită ÎNAINTE de PAYMENT.SALE.COMPLETED: inserează piatră funerară DISPUTED
        INSERT INTO public.paypal_sales (
          sale_id, subscription_id, user_id, sale_state, sale_time, last_event_time, updated_at
        )
        VALUES (
          v_dispute_sale_id,
          v_dispute_sub_id,
          CASE WHEN v_dispute_profile_count = 1 THEN v_dispute_profile_id ELSE NULL END,
          'DISPUTED',
          NULL,
          v_event_time,
          now()
        )
        ON CONFLICT (sale_id) DO UPDATE SET
          sale_state = CASE
            WHEN public.paypal_sales.sale_state IN ('REFUNDED', 'REVERSED') THEN public.paypal_sales.sale_state
            ELSE 'DISPUTED'
          END,
          last_event_time = GREATEST(COALESCE(public.paypal_sales.last_event_time, EXCLUDED.last_event_time), EXCLUDED.last_event_time),
          updated_at = now();
      END IF;
    END LOOP;

    IF v_disputes_matched = 0 THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object('reason', 'unrelated_dispute')
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', 'unrelated_dispute');
    END IF;

    UPDATE public.paypal_webhook_events
      SET outcome = 'revoked', processed_at = now(),
          details = v_details || jsonb_build_object('matched', v_disputes_matched, 'revoked', v_disputes_revoked)
    WHERE event_id = v_event_id;
    RETURN jsonb_build_object(
      'outcome', 'revoked',
      'eventId', v_event_id,
      'matchedSales', v_disputes_matched,
      'revokedProfiles', v_disputes_revoked
    );
  END IF;

  -- Din acest punct avem nevoie obligatoriu de subscription_id
  IF v_subscription_id IS NULL THEN
    UPDATE public.paypal_webhook_events
      SET outcome = 'ignored', processed_at = now(),
          details = v_details || jsonb_build_object('reason', 'no_subscription_id')
    WHERE event_id = v_event_id;
    RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', 'no_subscription_id');
  END IF;

  -- Validare plan_id pentru acțiunile care primesc plan autoritativ
  IF v_action IN ('GRANT', 'PENDING_PAYMENT') THEN
    IF v_plan_id IS NULL OR v_plan_id <> c_expected_plan_id THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object('reason', 'plan_mismatch')
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', 'plan_mismatch');
    END IF;
    IF v_auth_sub_status IS NULL OR v_auth_sub_status <> 'ACTIVE' THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object('reason', 'subscription_not_active')
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', 'subscription_not_active');
    END IF;
    IF v_custom_id IS NULL OR v_custom_id !~* c_uuid_regex THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object('reason', 'invalid_or_missing_custom_id')
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', 'invalid_or_missing_custom_id');
    END IF;
  ELSIF v_action IN ('REFUND', 'REVOKE') THEN
    IF v_plan_id IS NOT NULL AND v_plan_id <> c_expected_plan_id THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object('reason', 'plan_mismatch')
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', 'plan_mismatch');
    END IF;
  END IF;

  -- Validări autoritative suplimentare obligatorii pe GRANT (200.00 EUR, completed, sale_time prezent)
  IF v_action = 'GRANT' THEN
    IF v_sale_id IS NULL THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object('reason', 'no_sale_id')
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'ignored', 'reason', 'no_sale_id', 'eventId', v_event_id);
    END IF;
    IF v_auth_sale_state IS NULL OR v_auth_sale_state <> 'completed' THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object('reason', 'authoritative_sale_not_completed')
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'saleId', v_sale_id, 'reason', 'authoritative_sale_not_completed');
    END IF;
    IF v_currency IS NULL OR v_currency <> c_expected_currency OR v_sale_cents IS NULL OR v_sale_cents <> c_expected_amount_cents THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object(
              'reason', 'invalid_amount_or_currency',
              'expectedAmountCents', c_expected_amount_cents,
              'expectedCurrency', c_expected_currency,
              'saleCents', v_sale_cents,
              'currency', v_currency
            )
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'saleId', v_sale_id, 'reason', 'invalid_amount_or_currency');
    END IF;
    IF v_sale_time IS NULL THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object('reason', 'missing_sale_time')
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'saleId', v_sale_id, 'reason', 'missing_sale_time');
    END IF;
  END IF;

  -- Validare refund_state pentru REFUND
  IF v_action = 'REFUND' THEN
    IF v_refund_state IS NOT NULL AND v_refund_state NOT IN ('completed', 'pending') THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object('reason', 'refund_not_effective')
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'saleId', v_sale_id, 'reason', 'refund_not_effective');
    END IF;
  END IF;

  -- D. Rezolvarea profilului: întâi strict după paypal_subscription_id, apoi custom_id UUID
  SELECT count(*) INTO v_match_count
  FROM public.profiles
  WHERE btrim(COALESCE(paypal_subscription_id, '')) = v_subscription_id;

  IF v_match_count = 1 THEN
    SELECT * INTO v_profile
    FROM public.profiles
    WHERE btrim(COALESCE(paypal_subscription_id, '')) = v_subscription_id
    FOR UPDATE;
    v_matched_by := 'subscription_id';
    v_same_or_unbound := true;
    v_target_user_id := v_profile.id;
    v_profile_ps := upper(btrim(COALESCE(v_profile.plan_status, '')));

    -- Verificare user_id <-> custom_id
    IF v_custom_id IS NOT NULL AND v_custom_id ~* c_uuid_regex AND v_profile.id <> v_custom_id::uuid THEN
      IF v_action IN ('GRANT', 'PENDING_PAYMENT') THEN
        UPDATE public.paypal_webhook_events
          SET outcome = 'ignored', processed_at = now(),
              details = v_details || jsonb_build_object('reason', 'user_subscription_mismatch')
        WHERE event_id = v_event_id;
        RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'subscriptionId', v_subscription_id, 'reason', 'user_subscription_mismatch');
      ELSE
        -- Pe REFUND/REVOKE revocăm fail-closed și jurnalizăm avertismentul
        v_user_sub_mismatch_warn := true;
        v_details := v_details || jsonb_build_object('warning', 'user_subscription_mismatch');
      END IF;
    END IF;
  ELSIF v_match_count > 1 THEN
    v_matched_by := 'duplicate_subscription_id';
  ELSE
    IF v_custom_id IS NOT NULL AND v_custom_id ~* c_uuid_regex THEN
      SELECT * INTO v_profile
      FROM public.profiles
      WHERE id = v_custom_id::uuid
      FOR UPDATE;

      IF FOUND THEN
        v_matched_by := 'custom_id';
        v_target_user_id := v_profile.id;
        v_profile_ps := upper(btrim(COALESCE(v_profile.plan_status, '')));
        v_same_or_unbound := (
          NULLIF(btrim(COALESCE(v_profile.paypal_subscription_id, '')), '') IS NULL
          OR btrim(v_profile.paypal_subscription_id) = v_subscription_id
        );
      ELSE
        SELECT id, email INTO v_auth_user_id, v_auth_user_email
        FROM auth.users
        WHERE id = v_custom_id::uuid;

        IF FOUND THEN
          v_matched_by := 'auth_user_missing_profile';
          v_target_user_id := v_auth_user_id;
          v_same_or_unbound := true;
        END IF;
      END IF;
    END IF;
  END IF;

  IF v_matched_by = '' THEN
    IF v_is_stale_404 AND v_action IN ('REFUND', 'REVOKE') THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object('reason', 'unmatched_stale_404')
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'subscriptionId', v_subscription_id, 'reason', 'unmatched_stale_404');
    END IF;

    UPDATE public.paypal_webhook_events
      SET outcome = 'failed', processed_at = now(),
          details = v_details || jsonb_build_object('error', 'unmatched_profile')
    WHERE event_id = v_event_id;
    RETURN jsonb_build_object('outcome', 'unmatched_profile', 'eventId', v_event_id, 'subscriptionId', v_subscription_id);
  END IF;

  IF v_match_count > 1 AND v_action IN ('GRANT', 'PENDING_PAYMENT') THEN
    UPDATE public.paypal_webhook_events
      SET outcome = 'failed', processed_at = now(),
          details = v_details || jsonb_build_object('error', 'duplicate_subscription', 'count', v_match_count)
    WHERE event_id = v_event_id;
    RETURN jsonb_build_object('outcome', 'duplicate_subscription', 'eventId', v_event_id, 'subscriptionId', v_subscription_id);
  END IF;

  -- Verificare centralizată anti-reactivare după REFUNDED / REVERSED / DISPUTED
  IF v_action IN ('GRANT', 'PENDING_PAYMENT') THEN
    v_has_terminal_sale := EXISTS (
      SELECT 1 FROM public.paypal_sales s
      WHERE s.sale_state IN ('REFUNDED', 'REVERSED', 'DISPUTED')
        AND (
          btrim(COALESCE(s.subscription_id, '')) = v_subscription_id
          OR (v_target_user_id IS NOT NULL AND s.user_id = v_target_user_id)
        )
    );
    v_has_terminal_event := EXISTS (
      SELECT 1 FROM public.paypal_webhook_events e
      WHERE e.outcome = 'revoked'
        AND btrim(COALESCE(e.subscription_id, '')) = v_subscription_id
        AND e.event_type IN (
          'PAYMENT.SALE.REFUNDED', 'PAYMENT.SALE.REVERSED',
          'CUSTOMER.DISPUTE.CREATED', 'CUSTOMER.DISPUTE.UPDATED', 'CUSTOMER.DISPUTE.RESOLVED'
        )
    );
    v_has_terminal_history := (
      (v_matched_by IN ('subscription_id', 'custom_id') AND v_profile_ps IN ('REFUNDED', 'REVERSED', 'DISPUTED'))
      OR v_has_terminal_sale
      OR v_has_terminal_event
    );
  END IF;

  -- E. Acțiunea GRANT (strict din PAYMENT.SALE.COMPLETED verificat autoritativ la 200.00 EUR)
  IF v_action = 'GRANT' THEN
    SELECT * INTO v_sale_row FROM public.paypal_sales WHERE sale_id = v_sale_id FOR UPDATE;
    v_sale_found := FOUND;

    IF v_sale_found
       AND NULLIF(btrim(COALESCE(v_sale_row.subscription_id, '')), '') IS NOT NULL
       AND btrim(v_sale_row.subscription_id) <> v_subscription_id THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object('reason', 'sale_subscription_mismatch')
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'saleId', v_sale_id, 'reason', 'sale_subscription_mismatch');
    END IF;

    IF v_sale_found
       AND v_sale_row.user_id IS NOT NULL
       AND v_target_user_id IS NOT NULL
       AND v_sale_row.user_id <> v_target_user_id THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object('reason', 'user_sale_mismatch')
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'saleId', v_sale_id, 'reason', 'user_sale_mismatch');
    END IF;

    IF v_sale_found AND v_sale_row.sale_state IN ('REFUNDED', 'REVERSED', 'DENIED', 'DISPUTED', 'PARTIALLY_REFUNDED') THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object('reason', 'sale_already_' || lower(v_sale_row.sale_state))
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object(
        'outcome', 'ignored',
        'eventId', v_event_id,
        'saleId', v_sale_id,
        'reason', 'sale_already_' || lower(v_sale_row.sale_state)
      );
    END IF;

    IF v_sale_found AND v_sale_row.sale_state = 'COMPLETED' THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object('reason', 'sale_already_processed')
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object(
        'outcome', 'ignored',
        'eventId', v_event_id,
        'saleId', v_sale_id,
        'reason', 'sale_already_processed'
      );
    END IF;

    -- Anti-reactivare absolută după REFUNDED / REVERSED / DISPUTED (necesită revizie manuală)
    IF v_has_terminal_history THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object(
              'reason', CASE
                WHEN v_profile_ps IN ('REFUNDED', 'REVERSED', 'DISPUTED') THEN 'terminal_status_no_reactivation'
                WHEN v_has_terminal_sale THEN 'terminal_sale_no_reactivation'
                ELSE 'terminal_event_no_reactivation'
              END,
              'currentPlanStatus', NULLIF(v_profile_ps, '')
            )
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object(
        'outcome', 'ignored',
        'eventId', v_event_id,
        'subscriptionId', v_subscription_id,
        'saleId', v_sale_id,
        'reason', CASE
          WHEN v_profile_ps IN ('REFUNDED', 'REVERSED', 'DISPUTED') THEN 'terminal_status_no_reactivation'
          WHEN v_has_terminal_sale THEN 'terminal_sale_no_reactivation'
          ELSE 'terminal_event_no_reactivation'
        END
      );
    END IF;

    IF v_matched_by = 'custom_id' AND NOT v_same_or_unbound THEN
      IF COALESCE(v_profile.is_vip, false) = true OR v_profile_ps = 'ACTIVE' THEN
        UPDATE public.paypal_webhook_events
          SET outcome = 'ignored', processed_at = now(),
              details = v_details || jsonb_build_object('reason', 'different_active_subscription')
        WHERE event_id = v_event_id;
        RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', 'different_active_subscription');
      END IF;

      IF v_profile_ps = 'PENDING_PAYMENT' THEN
        UPDATE public.paypal_webhook_events
          SET outcome = 'ignored', processed_at = now(),
              details = v_details || jsonb_build_object('reason', 'different_pending_subscription')
        WHERE event_id = v_event_id;
        RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', 'different_pending_subscription');
      END IF;

      IF v_profile.last_paypal_revoke_at IS NOT NULL AND v_sale_time <= v_profile.last_paypal_revoke_at THEN
        INSERT INTO public.paypal_sales (
          sale_id, subscription_id, user_id, amount_cents, currency, sale_state, sale_time, last_event_time, updated_at
        )
        VALUES (
          v_sale_id, v_subscription_id, v_profile.id, v_sale_cents, v_currency, 'COMPLETED', v_sale_time, v_event_time, now()
        )
        ON CONFLICT (sale_id) DO NOTHING;

        UPDATE public.paypal_webhook_events
          SET outcome = 'ignored', processed_at = now(),
              details = v_details || jsonb_build_object('reason', 'stale_sale_before_revoke')
        WHERE event_id = v_event_id;
        RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', 'stale_sale_before_revoke');
      END IF;
    END IF;

    -- Blocaj anti-reactivare din evenimente întârziate pe același abonament (folosește strict v_sale_time!)
    IF v_matched_by IN ('subscription_id', 'custom_id')
       AND btrim(COALESCE(v_profile.paypal_subscription_id, '')) = v_subscription_id
       AND v_profile.last_paypal_revoke_at IS NOT NULL
       AND (v_profile.last_paypal_revoke_sub_id IS NULL OR v_profile.last_paypal_revoke_sub_id = v_subscription_id)
       AND v_sale_time <= v_profile.last_paypal_revoke_at THEN
      INSERT INTO public.paypal_sales (
        sale_id, subscription_id, user_id, amount_cents, currency, sale_state, sale_time, last_event_time, updated_at
      )
      VALUES (
        v_sale_id, v_subscription_id, v_profile.id, v_sale_cents, v_currency, 'COMPLETED', v_sale_time, v_event_time, now()
      )
      ON CONFLICT (sale_id) DO NOTHING;

      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object('reason', 'stale_sale_before_revoke')
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', 'stale_sale_before_revoke');
    END IF;

    -- Revendicare atomică a sale_id ÎNAINTE de a modifica public.profiles
    INSERT INTO public.paypal_sales (
      sale_id, subscription_id, user_id, amount_cents, currency, sale_state, sale_time, last_event_time, updated_at
    )
    VALUES (
      v_sale_id, v_subscription_id, v_target_user_id, v_sale_cents, v_currency,
      'COMPLETED', v_sale_time, v_event_time, now()
    )
    ON CONFLICT (sale_id) DO NOTHING
    RETURNING sale_id INTO v_inserted_sale_id;

    IF v_inserted_sale_id IS NULL THEN
      SELECT * INTO v_sale_row FROM public.paypal_sales WHERE sale_id = v_sale_id FOR UPDATE;
      IF NOT FOUND THEN
        RAISE EXCEPTION 'Conflict concurent pe paypal_sales pentru sale_id % dar rândul nu a putut fi recitit.', v_sale_id;
      END IF;

      IF NULLIF(btrim(COALESCE(v_sale_row.subscription_id, '')), '') IS NOT NULL
         AND btrim(v_sale_row.subscription_id) <> v_subscription_id THEN
        UPDATE public.paypal_webhook_events
          SET outcome = 'ignored', processed_at = now(),
              details = v_details || jsonb_build_object('reason', 'sale_subscription_mismatch', 'concurrentConflict', true)
        WHERE event_id = v_event_id;
        RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'saleId', v_sale_id, 'reason', 'sale_subscription_mismatch');
      END IF;

      IF v_sale_row.user_id IS NOT NULL AND v_target_user_id IS NOT NULL AND v_sale_row.user_id <> v_target_user_id THEN
        UPDATE public.paypal_webhook_events
          SET outcome = 'ignored', processed_at = now(),
              details = v_details || jsonb_build_object('reason', 'user_sale_mismatch', 'concurrentConflict', true)
        WHERE event_id = v_event_id;
        RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'saleId', v_sale_id, 'reason', 'user_sale_mismatch');
      END IF;

      IF v_sale_row.sale_state IN ('REFUNDED', 'REVERSED', 'DENIED', 'DISPUTED', 'PARTIALLY_REFUNDED') THEN
        UPDATE public.paypal_webhook_events
          SET outcome = 'ignored', processed_at = now(),
              details = v_details || jsonb_build_object('reason', 'sale_already_' || lower(v_sale_row.sale_state), 'concurrentConflict', true)
        WHERE event_id = v_event_id;
        RETURN jsonb_build_object(
          'outcome', 'ignored',
          'eventId', v_event_id,
          'saleId', v_sale_id,
          'reason', 'sale_already_' || lower(v_sale_row.sale_state)
        );
      END IF;

      IF v_sale_row.sale_state = 'COMPLETED' THEN
        UPDATE public.paypal_webhook_events
          SET outcome = 'ignored', processed_at = now(),
              details = v_details || jsonb_build_object('reason', 'sale_already_processed', 'concurrentConflict', true)
        WHERE event_id = v_event_id;
        RETURN jsonb_build_object(
          'outcome', 'ignored',
          'eventId', v_event_id,
          'saleId', v_sale_id,
          'reason', 'sale_already_processed'
        );
      END IF;

      RAISE EXCEPTION 'Conflict neobișnuit pe paypal_sales pentru sale_id % cu starea %.', v_sale_id, v_sale_row.sale_state;
    END IF;

    IF v_matched_by = 'auth_user_missing_profile' THEN
      INSERT INTO public.profiles (
        id, email, paypal_subscription_id, is_vip, plan_status,
        last_paid_sale_id, last_paid_at, last_paypal_event_at
      )
      VALUES (
        v_auth_user_id, lower(btrim(COALESCE(v_auth_user_email, ''))), v_subscription_id, true, 'ACTIVE',
        v_sale_id, v_sale_time, v_event_time
      );
    ELSE
      -- v3.4: NU ștergem last_paypal_revoke_at / last_paypal_revoke_sub_id la NULL,
      -- pentru a menține high-watermark-ul împotriva vânzărilor vechi întârziate.
      IF NOT v_same_or_unbound THEN
        UPDATE public.profiles
          SET is_vip = true,
              plan_status = 'ACTIVE',
              paypal_subscription_id = v_subscription_id,
              last_paid_sale_id = v_sale_id,
              last_paid_at = v_sale_time,
              last_paypal_event_at = GREATEST(COALESCE(last_paypal_event_at, v_event_time), v_event_time)
        WHERE id = v_profile.id;
      ELSE
        UPDATE public.profiles
          SET is_vip = true,
              plan_status = 'ACTIVE',
              paypal_subscription_id = v_subscription_id,
              last_paid_sale_id = CASE
                WHEN last_paid_sale_id IS NULL THEN v_sale_id
                WHEN last_paid_at IS NULL OR v_sale_time >= last_paid_at THEN v_sale_id
                ELSE last_paid_sale_id
              END,
              last_paid_at = GREATEST(COALESCE(last_paid_at, v_sale_time), v_sale_time),
              last_paypal_event_at = GREATEST(COALESCE(last_paypal_event_at, v_event_time), v_event_time)
        WHERE id = v_profile.id;
      END IF;

      GET DIAGNOSTICS v_updated_count = ROW_COUNT;
      IF v_updated_count <> 1 THEN
        RAISE EXCEPTION 'GRANT update affected % rows (expected 1)', v_updated_count;
      END IF;
    END IF;

    -- Eliberează blocajul de checkout odată ce plata este confirmată definitiv
    UPDATE public.paypal_checkout_locks
      SET state = 'IDLE',
          lease_token = NULL,
          subscription_id = v_subscription_id,
          expires_at = NULL,
          cooldown_until = NULL,
          last_reason = 'webhook_granted',
          updated_at = now()
    WHERE user_id = v_target_user_id;

    UPDATE public.paypal_webhook_events
      SET outcome = 'granted', processed_at = now(), details = v_details
    WHERE event_id = v_event_id;

    RETURN jsonb_build_object(
      'outcome', 'granted',
      'eventId', v_event_id,
      'subscriptionId', v_subscription_id,
      'saleId', v_sale_id,
      'matchedBy', v_matched_by,
      'isVip', true,
      'planStatus', 'ACTIVE'
    );
  END IF;

  -- F. Acțiunea PENDING_PAYMENT (ACTIVATED / RE-ACTIVATED — nu acordă VIP direct!)
  IF v_action = 'PENDING_PAYMENT' THEN
    -- Anti-reactivare absolută după REFUNDED / REVERSED / DISPUTED
    IF v_has_terminal_history THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object(
              'reason', CASE
                WHEN v_profile_ps IN ('REFUNDED', 'REVERSED', 'DISPUTED') THEN 'terminal_status_no_reactivation'
                WHEN v_has_terminal_sale THEN 'terminal_sale_no_reactivation'
                ELSE 'terminal_event_no_reactivation'
              END,
              'currentPlanStatus', NULLIF(v_profile_ps, '')
            )
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object(
        'outcome', 'ignored',
        'eventId', v_event_id,
        'subscriptionId', v_subscription_id,
        'reason', CASE
          WHEN v_profile_ps IN ('REFUNDED', 'REVERSED', 'DISPUTED') THEN 'terminal_status_no_reactivation'
          WHEN v_has_terminal_sale THEN 'terminal_sale_no_reactivation'
          ELSE 'terminal_event_no_reactivation'
        END
      );
    END IF;

    IF v_matched_by = 'auth_user_missing_profile' THEN
      INSERT INTO public.profiles (
        id, email, paypal_subscription_id, is_vip, plan_status, last_paypal_event_at
      )
      VALUES (
        v_auth_user_id, lower(btrim(COALESCE(v_auth_user_email, ''))), v_subscription_id,
        false, 'PENDING_PAYMENT', v_event_time
      );
      INSERT INTO public.paypal_checkout_locks (
        user_id, state, lease_token, subscription_id, last_reason, expires_at, cooldown_until, updated_at
      )
      VALUES (
        v_auth_user_id, 'AWAITING_WEBHOOK', NULL, v_subscription_id, 'webhook_pending_payment', NULL, NULL, now()
      )
      ON CONFLICT (user_id) DO UPDATE SET
        state = 'AWAITING_WEBHOOK',
        lease_token = NULL,
        subscription_id = EXCLUDED.subscription_id,
        last_reason = EXCLUDED.last_reason,
        expires_at = NULL,
        cooldown_until = NULL,
        updated_at = now();

      UPDATE public.paypal_webhook_events SET outcome = 'pending_payment', processed_at = now(), details = v_details WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'pending_payment', 'eventId', v_event_id, 'subscriptionId', v_subscription_id, 'matchedBy', v_matched_by);
    END IF;

    IF NOT v_same_or_unbound THEN
      IF COALESCE(v_profile.is_vip, false) = true OR v_profile_ps = 'ACTIVE' THEN
        UPDATE public.paypal_webhook_events
          SET outcome = 'ignored', processed_at = now(),
              details = v_details || jsonb_build_object('reason', 'already_active')
        WHERE event_id = v_event_id;
        RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', 'already_active');
      END IF;

      IF v_profile_ps = 'PENDING_PAYMENT' THEN
        UPDATE public.paypal_webhook_events
          SET outcome = 'ignored', processed_at = now(),
              details = v_details || jsonb_build_object('reason', 'different_pending_subscription')
        WHERE event_id = v_event_id;
        RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', 'different_pending_subscription');
      END IF;

      -- v3.4: REFUNDED, REVERSED și DISPUTED au fost eliminate explicit din stările permise
      IF v_profile_ps NOT IN (
           'CANCELLED', 'EXPIRED', 'SUSPENDED', 'PAYMENT_FAILED',
           'DENIED', 'FREE', ''
         )
         OR (
           v_profile.last_paypal_revoke_at IS NOT NULL
           AND (v_event_time IS NULL OR v_event_time <= v_profile.last_paypal_revoke_at)
         )
         OR EXISTS (
           SELECT 1
           FROM public.paypal_webhook_events e
           WHERE e.subscription_id = v_subscription_id
             AND e.outcome = 'revoked'
             AND (v_event_time IS NULL OR e.event_time IS NULL OR e.event_time >= v_event_time)
         ) THEN
        UPDATE public.paypal_webhook_events
          SET outcome = 'ignored', processed_at = now(),
              details = v_details || jsonb_build_object('reason', 'different_bound_subscription')
        WHERE event_id = v_event_id;
        RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', 'different_bound_subscription');
      END IF;
    END IF;

    IF COALESCE(v_profile.is_vip, false) = true OR v_profile_ps = 'ACTIVE' THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object('reason', 'already_active')
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', 'already_active');
    END IF;

    IF btrim(COALESCE(v_profile.paypal_subscription_id, '')) = v_subscription_id
       AND v_profile.last_paypal_revoke_at IS NOT NULL
       AND (v_profile.last_paypal_revoke_sub_id IS NULL OR v_profile.last_paypal_revoke_sub_id = v_subscription_id)
       AND (v_event_time IS NULL OR v_event_time <= v_profile.last_paypal_revoke_at) THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object('reason', 'stale_activation_event')
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', 'stale_activation_event');
    END IF;

    UPDATE public.profiles
      SET is_vip = false,
          plan_status = 'PENDING_PAYMENT',
          paypal_subscription_id = v_subscription_id,
          last_paid_sale_id = CASE WHEN NOT v_same_or_unbound THEN NULL ELSE last_paid_sale_id END,
          last_paid_at = CASE WHEN NOT v_same_or_unbound THEN NULL ELSE last_paid_at END,
          last_paypal_event_at = GREATEST(COALESCE(last_paypal_event_at, v_event_time), v_event_time)
    WHERE id = v_profile.id;

    INSERT INTO public.paypal_checkout_locks (
      user_id, state, lease_token, subscription_id, last_reason, expires_at, cooldown_until, updated_at
    )
    VALUES (
      v_profile.id, 'AWAITING_WEBHOOK', NULL, v_subscription_id, 'webhook_pending_payment', NULL, NULL, now()
    )
    ON CONFLICT (user_id) DO UPDATE SET
      state = 'AWAITING_WEBHOOK',
      lease_token = NULL,
      subscription_id = EXCLUDED.subscription_id,
      last_reason = EXCLUDED.last_reason,
      expires_at = NULL,
      cooldown_until = NULL,
      updated_at = now();

    UPDATE public.paypal_webhook_events SET outcome = 'pending_payment', processed_at = now(), details = v_details WHERE event_id = v_event_id;
    RETURN jsonb_build_object('outcome', 'pending_payment', 'eventId', v_event_id, 'subscriptionId', v_subscription_id, 'matchedBy', v_matched_by);
  END IF;

  -- G. Acțiunea REFUND (distinge rambursarea parțială verificată de rambursarea completă)
  IF v_action = 'REFUND' THEN
    IF v_sale_id IS NOT NULL THEN
      SELECT * INTO v_sale_row FROM public.paypal_sales WHERE sale_id = v_sale_id FOR UPDATE;
      v_sale_found := FOUND;
    END IF;

    IF v_sale_found
       AND NULLIF(btrim(COALESCE(v_sale_row.subscription_id, '')), '') IS NOT NULL
       AND btrim(v_sale_row.subscription_id) <> v_subscription_id THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object('reason', 'sale_subscription_mismatch')
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'saleId', v_sale_id, 'reason', 'sale_subscription_mismatch');
    END IF;

    IF v_refund_id IS NOT NULL THEN
      INSERT INTO public.paypal_refunds (refund_id, sale_id, subscription_id, amount_cents, currency, event_time)
      VALUES (v_refund_id, COALESCE(v_sale_id, 'unknown:' || v_event_id), v_subscription_id, v_refund_cents, v_currency, v_event_time)
      ON CONFLICT (refund_id) DO NOTHING
      RETURNING refund_id INTO v_inserted_refund_id;
      v_is_new_refund := (v_inserted_refund_id IS NOT NULL);

      IF NOT v_is_new_refund THEN
        SELECT * INTO v_refund_row FROM public.paypal_refunds WHERE refund_id = v_refund_id;
        IF FOUND AND (
          (v_sale_id IS NOT NULL AND v_refund_row.sale_id IS NOT NULL AND v_refund_row.sale_id NOT LIKE 'unknown:%' AND v_refund_row.sale_id <> v_sale_id)
          OR (NULLIF(btrim(COALESCE(v_refund_row.subscription_id, '')), '') IS NOT NULL AND btrim(v_refund_row.subscription_id) <> v_subscription_id)
        ) THEN
          UPDATE public.paypal_webhook_events
            SET outcome = 'ignored', processed_at = now(),
                details = v_details || jsonb_build_object('reason', 'refund_sale_mismatch')
          WHERE event_id = v_event_id;
          RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'saleId', v_sale_id, 'reason', 'refund_sale_mismatch');
        END IF;
      END IF;
    ELSE
      v_is_new_refund := true;
    END IF;

    -- Nu substitui event_time în locul sale_time la REFUND când GET sale returnează 404
    v_ref_sale_time := COALESCE(v_sale_time, CASE WHEN v_sale_found THEN v_sale_row.sale_time ELSE NULL END);

    v_expected_ref_currency := COALESCE(
      NULLIF(upper(btrim(COALESCE(CASE WHEN v_sale_found THEN v_sale_row.currency ELSE NULL END, ''))), ''),
      v_orig_currency,
      c_expected_currency
    );
    v_orig_currency_mismatch := (
      v_expected_ref_currency <> c_expected_currency
      OR (
        v_sale_found
        AND NULLIF(upper(btrim(COALESCE(v_sale_row.currency, ''))), '') IS NOT NULL
        AND v_orig_currency IS NOT NULL
        AND v_orig_currency <> upper(btrim(v_sale_row.currency))
      )
    );
    v_refund_currency_mismatch := (
      v_refund_cents IS NOT NULL
      AND (v_currency IS NULL OR v_currency <> v_expected_ref_currency)
    );
    v_total_currency_mismatch := (
      v_total_refunded_cents IS NOT NULL
      AND (v_total_refunded_currency IS NULL OR v_total_refunded_currency <> v_expected_ref_currency)
    );
    v_currency_mismatch := v_orig_currency_mismatch OR v_refund_currency_mismatch OR v_total_currency_mismatch;

    v_eff_orig_cents := COALESCE(v_orig_sale_cents, CASE WHEN v_sale_found THEN v_sale_row.amount_cents ELSE NULL END);
    v_cum_refunded := GREATEST(
      COALESCE(CASE WHEN v_sale_found THEN v_sale_row.refunded_cents ELSE 0 END, 0)
        + CASE WHEN v_is_new_refund AND NOT v_refund_currency_mismatch THEN COALESCE(v_refund_cents, 0) ELSE 0 END,
      CASE WHEN NOT v_total_currency_mismatch THEN COALESCE(v_total_refunded_cents, 0) ELSE 0 END
    );

    -- Regula de rambursare (fail-closed):
    -- • parțială verificată (suma cumulată < suma originală, aceeași monedă EUR, stare non-terminală) -> NU revocă VIP
    -- • completă sau incertă (ori vânzare deja terminală) -> revocă VIP și marchează REFUNDED
    v_is_full_refund := CASE
      WHEN v_currency_mismatch THEN true
      WHEN v_sale_found AND v_sale_row.sale_state IN ('REFUNDED', 'REVERSED', 'DISPUTED') THEN true
      WHEN COALESCE(v_auth_sale_state, '') = 'refunded' THEN true
      WHEN v_eff_orig_cents IS NOT NULL
           AND v_eff_orig_cents > 0
           AND v_cum_refunded >= v_eff_orig_cents THEN true
      WHEN v_eff_orig_cents IS NOT NULL
           AND v_eff_orig_cents > 0
           AND v_cum_refunded > 0
           AND v_cum_refunded < v_eff_orig_cents
           AND COALESCE(v_auth_sale_state, '') IN ('partially_refunded', 'completed', '') THEN false
      ELSE true
    END;

    IF v_sale_id IS NOT NULL THEN
      INSERT INTO public.paypal_sales (
        sale_id, subscription_id, user_id, amount_cents, currency, refunded_cents,
        sale_state, sale_time, last_event_time, updated_at
      )
      VALUES (
        v_sale_id,
        v_subscription_id,
        CASE WHEN v_matched_by IN ('subscription_id', 'custom_id') THEN v_profile.id ELSE v_auth_user_id END,
        v_eff_orig_cents,
        COALESCE(v_orig_currency, v_currency),
        v_cum_refunded,
        CASE WHEN v_is_full_refund THEN 'REFUNDED' ELSE 'PARTIALLY_REFUNDED' END,
        v_ref_sale_time,
        v_event_time,
        now()
      )
      ON CONFLICT (sale_id) DO UPDATE SET
        amount_cents = COALESCE(public.paypal_sales.amount_cents, EXCLUDED.amount_cents),
        currency = COALESCE(public.paypal_sales.currency, EXCLUDED.currency),
        refunded_cents = GREATEST(public.paypal_sales.refunded_cents, EXCLUDED.refunded_cents),
        sale_state = CASE
          WHEN public.paypal_sales.sale_state = 'REVERSED' THEN 'REVERSED'
          WHEN v_is_full_refund THEN 'REFUNDED'
          WHEN public.paypal_sales.sale_state IN ('REFUNDED', 'REVERSED', 'DENIED', 'DISPUTED') THEN public.paypal_sales.sale_state
          ELSE 'PARTIALLY_REFUNDED'
        END,
        sale_time = COALESCE(public.paypal_sales.sale_time, EXCLUDED.sale_time),
        last_event_time = GREATEST(COALESCE(public.paypal_sales.last_event_time, EXCLUDED.last_event_time), EXCLUDED.last_event_time),
        updated_at = now();
    END IF;

    IF NOT v_is_full_refund THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'partial_refund_logged', processed_at = now(),
            details = v_details || jsonb_build_object(
              'isFullRefund', false, 'refundedCents', v_cum_refunded, 'originalCents', v_eff_orig_cents,
              'currencyMismatch', v_currency_mismatch, 'totalRefundedCurrency', v_total_refunded_currency
            )
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object(
        'outcome', 'partial_refund_logged',
        'eventId', v_event_id,
        'subscriptionId', v_subscription_id,
        'saleId', v_sale_id,
        'revoked', false,
        'isFullRefund', false,
        'refundedCents', v_cum_refunded,
        'originalCents', v_eff_orig_cents
      );
    END IF;

    IF v_match_count > 1 THEN
      UPDATE public.profiles
        SET is_vip = false,
            plan_status = CASE
              WHEN upper(btrim(COALESCE(plan_status, ''))) = 'REVERSED' THEN 'REVERSED'
              ELSE 'REFUNDED'
            END,
            last_paypal_revoke_at = GREATEST(COALESCE(last_paypal_revoke_at, v_revoke_ts), v_revoke_ts),
            last_paypal_revoke_sub_id = v_subscription_id,
            last_paypal_event_at = GREATEST(COALESCE(last_paypal_event_at, v_event_time), v_event_time)
      WHERE btrim(COALESCE(paypal_subscription_id, '')) = v_subscription_id;

      UPDATE public.paypal_checkout_locks l
        SET state = 'IDLE',
            lease_token = NULL,
            expires_at = NULL,
            cooldown_until = NULL,
            last_reason = 'webhook_refunded',
            updated_at = now()
      FROM public.profiles p
      WHERE l.user_id = p.id
        AND btrim(COALESCE(p.paypal_subscription_id, '')) = v_subscription_id
        AND btrim(COALESCE(l.subscription_id, '')) = v_subscription_id;

      UPDATE public.paypal_webhook_events SET outcome = 'revoked', processed_at = now(), details = v_details WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'revoked', 'warning', 'duplicate_subscription_revoked', 'revoked', true, 'isFullRefund', true);
    END IF;

    IF NOT v_same_or_unbound THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object('reason', 'stale_subscription_event')
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', 'stale_subscription_event', 'isFullRefund', true);
    END IF;

    IF v_matched_by IN ('subscription_id', 'custom_id') THEN
      v_older_cycle := (
        v_profile.last_paid_sale_id IS NOT NULL
        AND v_sale_id IS NOT NULL
        AND v_profile.last_paid_sale_id <> v_sale_id
        AND v_ref_sale_time IS NOT NULL
        AND v_profile.last_paid_at IS NOT NULL
        AND v_ref_sale_time < v_profile.last_paid_at
      );
      IF v_older_cycle THEN
        UPDATE public.paypal_webhook_events
          SET outcome = 'ignored', processed_at = now(),
              details = v_details || jsonb_build_object('reason', 'older_cycle_refunded')
        WHERE event_id = v_event_id;
        RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', 'older_cycle_refunded', 'revoked', false);
      END IF;

      UPDATE public.profiles
        SET is_vip = false,
            plan_status = CASE WHEN v_profile_ps = 'REVERSED' THEN 'REVERSED' ELSE 'REFUNDED' END,
            paypal_subscription_id = v_subscription_id,
            last_paypal_revoke_at = GREATEST(COALESCE(last_paypal_revoke_at, v_revoke_ts), v_revoke_ts),
            last_paypal_revoke_sub_id = v_subscription_id,
            last_paypal_event_at = GREATEST(COALESCE(last_paypal_event_at, v_event_time), v_event_time)
      WHERE id = v_profile.id;
    ELSE
      INSERT INTO public.profiles (
        id, email, paypal_subscription_id, is_vip, plan_status, last_paypal_revoke_at, last_paypal_revoke_sub_id, last_paypal_event_at
      )
      VALUES (
        v_auth_user_id, lower(btrim(COALESCE(v_auth_user_email, ''))), v_subscription_id,
        false, 'REFUNDED', v_revoke_ts, v_subscription_id, v_event_time
      );
    END IF;

    UPDATE public.paypal_checkout_locks
      SET state = 'IDLE',
          lease_token = NULL,
          expires_at = NULL,
          cooldown_until = NULL,
          last_reason = 'webhook_refunded',
          updated_at = now()
    WHERE user_id = v_target_user_id
      AND btrim(COALESCE(subscription_id, '')) = v_subscription_id;

    UPDATE public.paypal_webhook_events SET outcome = 'revoked', processed_at = now(), details = v_details WHERE event_id = v_event_id;
    RETURN jsonb_build_object(
      'outcome', 'revoked',
      'eventId', v_event_id,
      'subscriptionId', v_subscription_id,
      'saleId', v_sale_id,
      'revoked', true,
      'isFullRefund', true,
      'isVip', false,
      'planStatus', CASE WHEN v_profile_ps = 'REVERSED' THEN 'REVERSED' ELSE 'REFUNDED' END,
      'warning', CASE WHEN v_user_sub_mismatch_warn THEN 'user_subscription_mismatch' ELSE NULL END
    );
  END IF;

  -- H. Acțiunea REVOKE (REVERSED, DENIED, CANCELLED, SUSPENDED, EXPIRED, PAYMENT_FAILED)
  IF v_action = 'REVOKE' THEN
    IF v_sale_id IS NOT NULL THEN
      SELECT * INTO v_sale_row FROM public.paypal_sales WHERE sale_id = v_sale_id FOR UPDATE;
      v_sale_found := FOUND;

      IF v_sale_found
         AND NULLIF(btrim(COALESCE(v_sale_row.subscription_id, '')), '') IS NOT NULL
         AND btrim(v_sale_row.subscription_id) <> v_subscription_id THEN
        UPDATE public.paypal_webhook_events
          SET outcome = 'ignored', processed_at = now(),
              details = v_details || jsonb_build_object('reason', 'sale_subscription_mismatch')
        WHERE event_id = v_event_id;
        RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'saleId', v_sale_id, 'reason', 'sale_subscription_mismatch');
      END IF;
    END IF;

    -- Nu substitui event_time în locul sale_time la REVERSED/DENIED când GET sale returnează 404
    v_ref_sale_time := COALESCE(v_sale_time, CASE WHEN v_sale_found THEN v_sale_row.sale_time ELSE NULL END);

    IF v_sale_id IS NOT NULL THEN
      INSERT INTO public.paypal_sales (
        sale_id, subscription_id, user_id, sale_state, sale_time, last_event_time, updated_at
      )
      VALUES (
        v_sale_id,
        v_subscription_id,
        CASE WHEN v_matched_by IN ('subscription_id', 'custom_id') THEN v_profile.id ELSE v_auth_user_id END,
        v_target_status,
        v_ref_sale_time,
        v_event_time,
        now()
      )
      ON CONFLICT (sale_id) DO UPDATE SET
        sale_state = CASE
          -- Nu retrograda niciodată o stare terminală (REFUNDED / REVERSED / DISPUTED)
          WHEN public.paypal_sales.sale_state IN ('REFUNDED', 'REVERSED') THEN public.paypal_sales.sale_state
          WHEN public.paypal_sales.sale_state = 'DISPUTED' AND EXCLUDED.sale_state <> 'REVERSED' THEN public.paypal_sales.sale_state
          WHEN public.paypal_sales.sale_state = 'PARTIALLY_REFUNDED' AND EXCLUDED.sale_state NOT IN ('REVERSED') THEN public.paypal_sales.sale_state
          ELSE EXCLUDED.sale_state
        END,
        sale_time = COALESCE(public.paypal_sales.sale_time, EXCLUDED.sale_time),
        last_event_time = GREATEST(COALESCE(public.paypal_sales.last_event_time, EXCLUDED.last_event_time), EXCLUDED.last_event_time),
        updated_at = now();
    END IF;

    IF v_match_count > 1 THEN
      UPDATE public.profiles
        SET is_vip = false,
            plan_status = CASE
              WHEN upper(btrim(COALESCE(plan_status, ''))) IN ('REFUNDED', 'REVERSED') THEN upper(btrim(plan_status))
              WHEN upper(btrim(COALESCE(plan_status, ''))) = 'DISPUTED' AND v_target_status <> 'REVERSED' THEN 'DISPUTED'
              ELSE v_target_status
            END,
            last_paypal_revoke_at = GREATEST(COALESCE(last_paypal_revoke_at, v_revoke_ts), v_revoke_ts),
            last_paypal_revoke_sub_id = v_subscription_id,
            last_paypal_event_at = GREATEST(COALESCE(last_paypal_event_at, v_event_time), v_event_time)
      WHERE btrim(COALESCE(paypal_subscription_id, '')) = v_subscription_id;

      UPDATE public.paypal_checkout_locks l
        SET state = 'IDLE',
            lease_token = NULL,
            expires_at = NULL,
            cooldown_until = NULL,
            last_reason = 'webhook_' || lower(v_target_status),
            updated_at = now()
      FROM public.profiles p
      WHERE l.user_id = p.id
        AND btrim(COALESCE(p.paypal_subscription_id, '')) = v_subscription_id
        AND btrim(COALESCE(l.subscription_id, '')) = v_subscription_id;

      UPDATE public.paypal_webhook_events SET outcome = 'revoked', processed_at = now(), details = v_details WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'revoked', 'warning', 'duplicate_subscription_revoked', 'planStatus', v_target_status);
    END IF;

    IF NOT v_same_or_unbound THEN
      UPDATE public.paypal_webhook_events
        SET outcome = 'ignored', processed_at = now(),
            details = v_details || jsonb_build_object('reason', 'stale_subscription_event')
      WHERE event_id = v_event_id;
      RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', 'stale_subscription_event');
    END IF;

    IF v_matched_by IN ('subscription_id', 'custom_id') THEN
      IF v_target_status = 'REVERSED' THEN
        v_older_cycle := (
          v_profile.last_paid_sale_id IS NOT NULL
          AND v_sale_id IS NOT NULL
          AND v_profile.last_paid_sale_id <> v_sale_id
          AND v_ref_sale_time IS NOT NULL
          AND v_profile.last_paid_at IS NOT NULL
          AND v_ref_sale_time < v_profile.last_paid_at
        );
        IF v_older_cycle THEN
          UPDATE public.paypal_webhook_events
            SET outcome = 'ignored', processed_at = now(),
                details = v_details || jsonb_build_object('reason', 'older_cycle_reversed')
          WHERE event_id = v_event_id;
          RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', 'older_cycle_reversed');
        END IF;
      ELSIF v_is_renewal_failure THEN
        IF (
          v_target_status = 'DENIED'
          AND v_profile.last_paid_sale_id IS NOT NULL
          AND v_sale_id IS NOT NULL
          AND v_profile.last_paid_sale_id <> v_sale_id
          AND v_ref_sale_time IS NOT NULL
          AND v_profile.last_paid_at IS NOT NULL
          AND v_ref_sale_time < v_profile.last_paid_at
        ) OR (
          v_profile.last_paid_at IS NOT NULL
          AND v_event_time IS NOT NULL
          AND v_event_time < v_profile.last_paid_at
        ) THEN
          UPDATE public.paypal_webhook_events
            SET outcome = 'ignored', processed_at = now(),
                details = v_details || jsonb_build_object('reason', 'stale_failure_before_paid_sale')
          WHERE event_id = v_event_id;
          RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', 'stale_failure_before_paid_sale');
        END IF;
      ELSE
        -- CANCELLED / SUSPENDED / EXPIRED: ignoră numai dacă evenimentul este anterior ultimei plăți ȘI PayPal confirmă ACTIVE
        IF COALESCE(v_auth_sub_status, '') = 'ACTIVE'
           AND v_profile.last_paid_at IS NOT NULL
           AND v_event_time IS NOT NULL
           AND v_event_time < v_profile.last_paid_at THEN
          UPDATE public.paypal_webhook_events
            SET outcome = 'ignored', processed_at = now(),
                details = v_details || jsonb_build_object('reason', 'stale_lifecycle_event')
          WHERE event_id = v_event_id;
          RETURN jsonb_build_object('outcome', 'ignored', 'eventId', v_event_id, 'reason', 'stale_lifecycle_event');
        END IF;
      END IF;

      UPDATE public.profiles
        SET is_vip = false,
            -- Păstrează precedența stărilor terminale (nu suprascrie REFUNDED/REVERSED/DISPUTED cu stări non-terminale)
            plan_status = CASE
              WHEN v_profile_ps IN ('REFUNDED', 'REVERSED') THEN v_profile_ps
              WHEN v_profile_ps = 'DISPUTED' AND v_target_status <> 'REVERSED' THEN 'DISPUTED'
              ELSE v_target_status
            END,
            paypal_subscription_id = v_subscription_id,
            last_paypal_revoke_at = GREATEST(COALESCE(last_paypal_revoke_at, v_revoke_ts), v_revoke_ts),
            last_paypal_revoke_sub_id = v_subscription_id,
            last_paypal_event_at = GREATEST(COALESCE(last_paypal_event_at, v_event_time), v_event_time)
      WHERE id = v_profile.id;
    ELSE
      INSERT INTO public.profiles (
        id, email, paypal_subscription_id, is_vip, plan_status, last_paypal_revoke_at, last_paypal_revoke_sub_id, last_paypal_event_at
      )
      VALUES (
        v_auth_user_id, lower(btrim(COALESCE(v_auth_user_email, ''))), v_subscription_id,
        false, v_target_status, v_revoke_ts, v_subscription_id, v_event_time
      );
    END IF;

    UPDATE public.paypal_checkout_locks
      SET state = 'IDLE',
          lease_token = NULL,
          expires_at = NULL,
          cooldown_until = NULL,
          last_reason = 'webhook_' || lower(v_target_status),
          updated_at = now()
    WHERE user_id = v_target_user_id
      AND btrim(COALESCE(subscription_id, '')) = v_subscription_id;

    UPDATE public.paypal_webhook_events SET outcome = 'revoked', processed_at = now(), details = v_details WHERE event_id = v_event_id;
    RETURN jsonb_build_object(
      'outcome', 'revoked',
      'eventId', v_event_id,
      'subscriptionId', v_subscription_id,
      'saleId', v_sale_id,
      'isVip', false,
      'planStatus', CASE
        WHEN v_profile_ps IN ('REFUNDED', 'REVERSED') THEN v_profile_ps
        WHEN v_profile_ps = 'DISPUTED' AND v_target_status <> 'REVERSED' THEN 'DISPUTED'
        ELSE v_target_status
      END,
      'warning', CASE WHEN v_user_sub_mismatch_warn THEN 'user_subscription_mismatch' ELSE NULL END
    );
  END IF;

  UPDATE public.paypal_webhook_events
    SET outcome = 'failed', processed_at = now(),
        details = v_details || jsonb_build_object('error', 'unknown_action', 'action', v_action)
  WHERE event_id = v_event_id;
  RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'unknown_action');
END;
$$;

REVOKE ALL ON FUNCTION public.apply_paypal_webhook_event(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.apply_paypal_webhook_event(jsonb) TO service_role;

-- -----------------------------------------------------------------------------
-- PASUL 4B (v3.4): Funcție atomică manage_paypal_checkout_lock(jsonb)
-- Apelabilă EXCLUSIV de service_role (Edge Function paypal-precheck).
-- Ordine strictă de blocare: advisory lock(user_id) → profiles FOR UPDATE →
-- paypal_checkout_locks FOR UPDATE (compatibil cu webhook, zero deadlock).
-- v3.4: validare strictă JSON (fără cast-uri neprinse) + blocaj complet după
-- REFUNDED / REVERSED / DISPUTED (inclusiv din paypal_sales și în RECORD_APPROVAL).
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.manage_paypal_checkout_lock(p_payload jsonb)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_jwt_role text := COALESCE(
    NULLIF(current_setting('request.jwt.claim.role', true), ''),
    NULLIF((NULLIF(current_setting('request.jwt.claims', true), '')::jsonb ->> 'role'), ''),
    ''
  );
  v_now timestamptz := now();
  v_checking_ttl interval := interval '60 seconds';
  v_leased_ttl interval := interval '10 minutes';
  v_cooldown_ttl interval := interval '10 seconds';

  v_tmp_raw jsonb;
  v_tmp_txt text;
  v_tmp_num numeric;
  v_tmp_key text;

  v_action text;
  v_raw_user_id text;
  v_raw_lease_token text;
  v_subscription_id text;
  v_reason text;
  v_http_status integer := NULL;
  v_allow_verified_override boolean := false;

  v_user_id uuid;
  v_lease_token uuid := NULL;
  v_new_token uuid;

  v_profile public.profiles%ROWTYPE;
  v_profile_found boolean := false;
  v_is_vip boolean := false;
  v_ps text := '';
  v_profile_sub text := NULL;
  v_has_terminal_sale boolean := false;

  v_lock public.paypal_checkout_locks%ROWTYPE;
  v_lock_found boolean := false;
  v_eff_state text := 'IDLE';
  v_retry_secs integer := 0;
  v_has_sale boolean := false;
  v_conflict_exists boolean := false;
  v_expires_at timestamptz;
  v_cooldown_until timestamptz;
BEGIN
  IF v_jwt_role <> 'service_role'
     AND session_user NOT IN ('postgres', 'supabase_admin', 'service_role') THEN
    RAISE EXCEPTION 'Forbidden: manage_paypal_checkout_lock este rezervată exclusiv rolului service_role.';
  END IF;

  IF p_payload IS NULL OR jsonb_typeof(p_payload) <> 'object' THEN
    RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'payload_not_object');
  END IF;

  FOREACH v_tmp_key IN ARRAY ARRAY['action', 'user_id', 'lease_token', 'subscription_id', 'reason'] LOOP
    v_tmp_raw := p_payload -> v_tmp_key;
    IF v_tmp_raw IS NOT NULL AND jsonb_typeof(v_tmp_raw) NOT IN ('string', 'null') THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_string_field', 'field', v_tmp_key);
    END IF;
  END LOOP;

  v_tmp_raw := p_payload -> 'http_status';
  IF v_tmp_raw IS NOT NULL AND jsonb_typeof(v_tmp_raw) <> 'null' THEN
    IF jsonb_typeof(v_tmp_raw) = 'number' THEN
      v_tmp_txt := btrim(v_tmp_raw::text);
    ELSIF jsonb_typeof(v_tmp_raw) = 'string' THEN
      v_tmp_txt := NULLIF(btrim(p_payload ->> 'http_status'), '');
    ELSE
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_http_status');
    END IF;
    IF v_tmp_txt IS NOT NULL THEN
      IF v_tmp_txt !~ '^\d+$' THEN
        RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_http_status');
      END IF;
      v_tmp_num := v_tmp_txt::numeric;
      IF v_tmp_num < 100 OR v_tmp_num > 599 THEN
        RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_http_status');
      END IF;
      v_http_status := v_tmp_num::integer;
    END IF;
  END IF;

  v_tmp_raw := p_payload -> 'allow_verified_override';
  IF v_tmp_raw IS NOT NULL AND jsonb_typeof(v_tmp_raw) <> 'null' THEN
    IF jsonb_typeof(v_tmp_raw) <> 'boolean' THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_allow_verified_override');
    END IF;
    v_allow_verified_override := (v_tmp_raw::text = 'true');
  END IF;

  v_action := upper(btrim(COALESCE(p_payload ->> 'action', '')));
  v_raw_user_id := btrim(COALESCE(p_payload ->> 'user_id', ''));
  v_raw_lease_token := NULLIF(btrim(COALESCE(p_payload ->> 'lease_token', '')), '');
  v_subscription_id := NULLIF(btrim(COALESCE(p_payload ->> 'subscription_id', '')), '');
  v_reason := NULLIF(left(btrim(COALESCE(p_payload ->> 'reason', '')), 120), '');

  IF v_action = '' OR v_raw_user_id = ''
     OR v_raw_user_id !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' THEN
    RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'missing_or_invalid_user_id');
  END IF;
  v_user_id := v_raw_user_id::uuid;

  IF v_raw_lease_token IS NOT NULL THEN
    IF v_raw_lease_token !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' THEN
      RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'invalid_lease_token');
    END IF;
    v_lease_token := v_raw_lease_token::uuid;
  END IF;

  -- Serializare completă per utilizator
  PERFORM pg_advisory_xact_lock(hashtextextended('itit_paypal_checkout:' || v_user_id::text, 0));

  -- Ordine consistentă de lock-uri cu webhook: întâi public.profiles, apoi paypal_checkout_locks
  IF v_action = 'STATUS' THEN
    SELECT * INTO v_profile FROM public.profiles WHERE id = v_user_id;
    v_profile_found := FOUND;
    SELECT * INTO v_lock FROM public.paypal_checkout_locks WHERE user_id = v_user_id;
    v_lock_found := FOUND;
  ELSE
    SELECT * INTO v_profile FROM public.profiles WHERE id = v_user_id FOR UPDATE;
    v_profile_found := FOUND;
    SELECT * INTO v_lock FROM public.paypal_checkout_locks WHERE user_id = v_user_id FOR UPDATE;
    v_lock_found := FOUND;
  END IF;

  IF v_profile_found THEN
    v_is_vip := COALESCE(v_profile.is_vip, false);
    v_ps := upper(btrim(COALESCE(v_profile.plan_status, '')));
    v_profile_sub := NULLIF(btrim(COALESCE(v_profile.paypal_subscription_id, '')), '');
  END IF;

  SELECT EXISTS (
    SELECT 1 FROM public.paypal_sales s
    WHERE s.sale_state IN ('REFUNDED', 'REVERSED', 'DISPUTED')
      AND (
        s.user_id = v_user_id
        OR (v_profile_sub IS NOT NULL AND btrim(COALESCE(s.subscription_id, '')) = v_profile_sub)
      )
  ) INTO v_has_terminal_sale;

  -- 1. STATUS (read-only; NU expune lease_token!)
  IF v_action = 'STATUS' THEN
    IF v_lock_found THEN
      IF v_lock.state = 'AWAITING_WEBHOOK' THEN
        v_eff_state := 'AWAITING_WEBHOOK';
        IF v_lock.cooldown_until IS NOT NULL AND v_lock.cooldown_until > v_now THEN
          v_retry_secs := GREATEST(1, ceil(extract(epoch FROM (v_lock.cooldown_until - v_now)))::integer);
        END IF;
      ELSIF v_lock.state = 'CHECKING' AND v_lock.expires_at IS NOT NULL AND v_lock.expires_at > v_now THEN
        v_eff_state := 'CHECKING';
        v_retry_secs := GREATEST(1, ceil(extract(epoch FROM (v_lock.expires_at - v_now)))::integer);
      ELSIF v_lock.state = 'LEASED' AND v_lock.expires_at IS NOT NULL AND v_lock.expires_at > v_now THEN
        v_eff_state := 'LEASED';
        v_retry_secs := GREATEST(1, ceil(extract(epoch FROM (v_lock.expires_at - v_now)))::integer);
      ELSIF v_lock.state = 'COOLDOWN' AND v_lock.cooldown_until IS NOT NULL AND v_lock.cooldown_until > v_now THEN
        v_eff_state := 'COOLDOWN';
        v_retry_secs := GREATEST(1, ceil(extract(epoch FROM (v_lock.cooldown_until - v_now)))::integer);
      ELSIF v_lock.cooldown_until IS NOT NULL AND v_lock.cooldown_until > v_now THEN
        v_eff_state := 'COOLDOWN';
        v_retry_secs := GREATEST(1, ceil(extract(epoch FROM (v_lock.cooldown_until - v_now)))::integer);
      ELSE
        v_eff_state := 'IDLE';
      END IF;
    END IF;

    RETURN jsonb_build_object(
      'outcome', 'status',
      'state', v_eff_state,
      'subscriptionId', CASE WHEN v_lock_found AND v_eff_state IN ('AWAITING_WEBHOOK', 'LEASED') THEN v_lock.subscription_id ELSE NULL END,
      'lastReason', CASE WHEN v_lock_found THEN v_lock.last_reason ELSE NULL END,
      'expiresAt', CASE WHEN v_lock_found AND v_eff_state IN ('CHECKING', 'LEASED') THEN v_lock.expires_at ELSE NULL END,
      'cooldownUntil', CASE WHEN v_lock_found AND v_retry_secs > 0 AND v_lock.cooldown_until IS NOT NULL AND v_lock.cooldown_until > v_now THEN v_lock.cooldown_until ELSE NULL END,
      'retryAfterSeconds', v_retry_secs,
      'isVip', v_is_vip,
      'profilePlanStatus', NULLIF(v_ps, ''),
      'profileSubscriptionId', v_profile_sub
    );
  END IF;

  -- 2. BEGIN_CHECK (dobândește atomic lock CHECKING cu TTL 60s sau verifică AWAITING_WEBHOOK)
  IF v_action = 'BEGIN_CHECK' THEN
    IF v_is_vip AND v_ps = 'ACTIVE' THEN
      RETURN jsonb_build_object('outcome', 'blocked', 'reason', 'already_vip', 'state', 'IDLE', 'isVip', true, 'planStatus', 'ACTIVE', 'subscriptionId', v_profile_sub);
    END IF;
    IF v_is_vip THEN
      RETURN jsonb_build_object('outcome', 'blocked', 'reason', 'already_vip', 'state', 'IDLE', 'isVip', true, 'planStatus', NULLIF(v_ps, ''), 'subscriptionId', v_profile_sub);
    END IF;
    IF v_ps = 'ACTIVE' THEN
      RETURN jsonb_build_object('outcome', 'blocked', 'reason', 'subscription_status_active', 'state', 'IDLE', 'isVip', false, 'planStatus', 'ACTIVE', 'subscriptionId', v_profile_sub);
    END IF;
    IF v_ps = 'PENDING_PAYMENT' THEN
      RETURN jsonb_build_object('outcome', 'blocked', 'reason', 'pending_payment', 'state', 'AWAITING_WEBHOOK', 'isVip', false, 'planStatus', 'PENDING_PAYMENT', 'subscriptionId', v_profile_sub);
    END IF;
    IF v_ps IN ('DISPUTED', 'REVERSED') THEN
      RETURN jsonb_build_object('outcome', 'blocked', 'reason', 'account_disputed', 'state', 'IDLE', 'isVip', false, 'planStatus', v_ps, 'subscriptionId', v_profile_sub);
    END IF;
    IF v_ps = 'REFUNDED' OR v_has_terminal_sale THEN
      RETURN jsonb_build_object(
        'outcome', 'blocked',
        'reason', CASE WHEN v_ps = 'REFUNDED' THEN 'account_refunded' ELSE 'account_disputed' END,
        'state', 'IDLE', 'isVip', false, 'planStatus', NULLIF(v_ps, ''), 'subscriptionId', v_profile_sub
      );
    END IF;

    IF v_lock_found THEN
      IF v_lock.state = 'AWAITING_WEBHOOK' THEN
        IF v_lock.subscription_id IS NULL OR btrim(v_lock.subscription_id) = '' OR btrim(v_lock.subscription_id) = 'necunoscut' THEN
          RETURN jsonb_build_object('outcome', 'blocked', 'reason', 'awaiting_webhook_unknown_sub', 'state', 'AWAITING_WEBHOOK', 'subscriptionId', v_lock.subscription_id);
        END IF;

        IF v_lock.cooldown_until IS NOT NULL AND v_lock.cooldown_until > v_now THEN
          v_retry_secs := GREATEST(1, ceil(extract(epoch FROM (v_lock.cooldown_until - v_now)))::integer);
          RETURN jsonb_build_object(
            'outcome', 'blocked',
            'reason', 'awaiting_webhook',
            'state', 'AWAITING_WEBHOOK',
            'subscriptionId', v_lock.subscription_id,
            'retryAfterSeconds', v_retry_secs,
            'cooldownUntil', v_lock.cooldown_until
          );
        END IF;

        v_new_token := gen_random_uuid();
        v_cooldown_until := v_now + v_cooldown_ttl;
        UPDATE public.paypal_checkout_locks
          SET lease_token = v_new_token,
              cooldown_until = v_cooldown_until,
              last_reason = 'verifying_awaiting_webhook',
              updated_at = v_now
        WHERE user_id = v_user_id;

        RETURN jsonb_build_object(
          'outcome', 'verify_awaiting',
          'state', 'AWAITING_WEBHOOK',
          'leaseToken', v_new_token,
          'subscriptionId', v_lock.subscription_id,
          'profileSubId', v_profile_sub,
          'planStatus', NULLIF(v_ps, ''),
          'cooldownUntil', v_cooldown_until,
          'cooldownTtlSeconds', 10
        );
      END IF;

      IF v_lock.state = 'CHECKING' AND v_lock.expires_at IS NOT NULL AND v_lock.expires_at > v_now THEN
        v_retry_secs := GREATEST(1, ceil(extract(epoch FROM (v_lock.expires_at - v_now)))::integer);
        RETURN jsonb_build_object(
          'outcome', 'blocked',
          'reason', 'checking_in_progress',
          'state', 'CHECKING',
          'retryAfterSeconds', v_retry_secs,
          'expiresAt', v_lock.expires_at
        );
      END IF;

      IF v_lock.state = 'LEASED' AND v_lock.expires_at IS NOT NULL AND v_lock.expires_at > v_now THEN
        v_retry_secs := GREATEST(1, ceil(extract(epoch FROM (v_lock.expires_at - v_now)))::integer);
        RETURN jsonb_build_object(
          'outcome', 'blocked',
          'reason', 'checkout_leased',
          'state', 'LEASED',
          'subscriptionId', v_lock.subscription_id,
          'retryAfterSeconds', v_retry_secs,
          'expiresAt', v_lock.expires_at
        );
      END IF;

      IF v_lock.cooldown_until IS NOT NULL AND v_lock.cooldown_until > v_now THEN
        v_retry_secs := GREATEST(1, ceil(extract(epoch FROM (v_lock.cooldown_until - v_now)))::integer);
        RETURN jsonb_build_object(
          'outcome', 'blocked',
          'reason', 'cooldown',
          'state', 'COOLDOWN',
          'retryAfterSeconds', v_retry_secs,
          'cooldownUntil', v_lock.cooldown_until
        );
      END IF;
    END IF;

    v_new_token := gen_random_uuid();
    v_expires_at := v_now + v_checking_ttl;

    INSERT INTO public.paypal_checkout_locks (
      user_id, state, lease_token, subscription_id, last_reason, last_http_status, expires_at, cooldown_until, updated_at
    )
    VALUES (
      v_user_id, 'CHECKING', v_new_token, NULL, 'precheck_started', NULL, v_expires_at, NULL, v_now
    )
    ON CONFLICT (user_id) DO UPDATE SET
      state = 'CHECKING',
      lease_token = EXCLUDED.lease_token,
      subscription_id = NULL,
      last_reason = EXCLUDED.last_reason,
      last_http_status = NULL,
      expires_at = EXCLUDED.expires_at,
      cooldown_until = NULL,
      updated_at = v_now;

    RETURN jsonb_build_object(
      'outcome', 'checking',
      'state', 'CHECKING',
      'leaseToken', v_new_token,
      'expiresAt', v_expires_at,
      'checkingTtlSeconds', 60,
      'leasedTtlSeconds', 600,
      'cooldownTtlSeconds', 10,
      'profileSubId', v_profile_sub,
      'planStatus', NULLIF(v_ps, '')
    );
  END IF;

  -- 3. GRANT_LEASE (promovează CHECKING -> LEASED cu TTL 10 minute, rotind token-ul)
  IF v_action = 'GRANT_LEASE' THEN
    IF v_is_vip OR v_ps IN ('ACTIVE', 'PENDING_PAYMENT', 'REFUNDED', 'DISPUTED', 'REVERSED') OR v_has_terminal_sale THEN
      IF v_lock_found AND v_lock.state = 'CHECKING' AND v_lease_token IS NOT NULL AND v_lock.lease_token = v_lease_token THEN
        UPDATE public.paypal_checkout_locks
          SET state = CASE WHEN v_ps = 'PENDING_PAYMENT' THEN 'AWAITING_WEBHOOK' ELSE 'IDLE' END,
              lease_token = NULL,
              subscription_id = CASE WHEN v_ps = 'PENDING_PAYMENT' THEN v_profile_sub ELSE NULL END,
              expires_at = NULL,
              cooldown_until = NULL,
              last_reason = 'profile_state_changed',
              updated_at = v_now
        WHERE user_id = v_user_id;
      END IF;
      RETURN jsonb_build_object(
        'outcome', 'blocked',
        'reason', CASE
          WHEN v_is_vip OR v_ps = 'ACTIVE' THEN 'already_vip'
          WHEN v_ps = 'PENDING_PAYMENT' THEN 'pending_payment'
          WHEN v_ps = 'REFUNDED' THEN 'account_refunded'
          ELSE 'account_disputed'
        END,
        'planStatus', NULLIF(v_ps, ''),
        'isVip', v_is_vip,
        'subscriptionId', v_profile_sub
      );
    END IF;

    IF NOT v_lock_found OR v_lock.state <> 'CHECKING'
       OR v_lease_token IS NULL OR v_lock.lease_token IS DISTINCT FROM v_lease_token
       OR v_lock.expires_at IS NULL OR v_lock.expires_at <= v_now THEN
      RETURN jsonb_build_object('outcome', 'lease_lost', 'reason', 'checking_lease_expired_or_replaced');
    END IF;

    v_new_token := gen_random_uuid();
    v_expires_at := v_now + v_leased_ttl;

    UPDATE public.paypal_checkout_locks
      SET state = 'LEASED',
          lease_token = v_new_token,
          subscription_id = NULL,
          last_reason = COALESCE(v_reason, 'precheck_passed'),
          last_http_status = 200,
          expires_at = v_expires_at,
          cooldown_until = NULL,
          updated_at = v_now
    WHERE user_id = v_user_id;

    RETURN jsonb_build_object(
      'outcome', 'leased',
      'state', 'LEASED',
      'leaseToken', v_new_token,
      'expiresAt', v_expires_at,
      'leasedTtlSeconds', 600
    );
  END IF;

  -- 4. SET_COOLDOWN (eroare temporară: cooldown 10 secunde; păstrează AWAITING_WEBHOOK intact)
  IF v_action = 'SET_COOLDOWN' THEN
    IF NOT v_lock_found OR v_lease_token IS NULL OR v_lock.lease_token IS DISTINCT FROM v_lease_token THEN
      RETURN jsonb_build_object('outcome', 'lease_lost', 'reason', 'token_mismatch');
    END IF;

    v_cooldown_until := v_now + v_cooldown_ttl;
    IF v_lock.state = 'AWAITING_WEBHOOK' THEN
      UPDATE public.paypal_checkout_locks
        SET lease_token = NULL,
            cooldown_until = v_cooldown_until,
            last_reason = COALESCE(v_reason, 'temporary_error'),
            last_http_status = v_http_status,
            updated_at = v_now
      WHERE user_id = v_user_id;
      RETURN jsonb_build_object(
        'outcome', 'cooldown',
        'state', 'AWAITING_WEBHOOK',
        'cooldownUntil', v_cooldown_until,
        'retryAfterSeconds', 10
      );
    ELSIF v_lock.state = 'CHECKING' THEN
      UPDATE public.paypal_checkout_locks
        SET state = 'COOLDOWN',
            lease_token = NULL,
            expires_at = v_cooldown_until,
            cooldown_until = v_cooldown_until,
            last_reason = COALESCE(v_reason, 'temporary_error'),
            last_http_status = v_http_status,
            updated_at = v_now
      WHERE user_id = v_user_id;
      RETURN jsonb_build_object(
        'outcome', 'cooldown',
        'state', 'COOLDOWN',
        'cooldownUntil', v_cooldown_until,
        'retryAfterSeconds', 10
      );
    END IF;
    RETURN jsonb_build_object('outcome', 'noop', 'state', v_lock.state);
  END IF;

  -- 5. RELEASE_CHECK (blocaj non-tranzitoriu detectat la verificare, eliberează doar CHECKING)
  IF v_action = 'RELEASE_CHECK' THEN
    IF v_lock_found AND v_lock.state = 'CHECKING'
       AND v_lease_token IS NOT NULL AND v_lock.lease_token = v_lease_token THEN
      UPDATE public.paypal_checkout_locks
        SET state = 'IDLE',
            lease_token = NULL,
            subscription_id = NULL,
            expires_at = NULL,
            cooldown_until = NULL,
            last_reason = COALESCE(v_reason, 'check_blocked'),
            last_http_status = v_http_status,
            updated_at = v_now
      WHERE user_id = v_user_id;
      RETURN jsonb_build_object('outcome', 'released', 'state', 'IDLE');
    END IF;
    RETURN jsonb_build_object('outcome', 'noop', 'state', CASE WHEN v_lock_found THEN v_lock.state ELSE 'IDLE' END);
  END IF;

  -- 6. RELEASE_LEASE (onCancel / onError / create rejection — nu atinge NICIODATĂ AWAITING_WEBHOOK)
  IF v_action = 'RELEASE_LEASE' THEN
    IF NOT v_lock_found THEN
      RETURN jsonb_build_object('outcome', 'noop', 'state', 'IDLE');
    END IF;
    IF v_lock.state = 'AWAITING_WEBHOOK' THEN
      RETURN jsonb_build_object('outcome', 'blocked', 'reason', 'awaiting_webhook', 'state', 'AWAITING_WEBHOOK', 'subscriptionId', v_lock.subscription_id);
    END IF;
    IF v_lock.state = 'LEASED' AND v_lease_token IS NOT NULL AND v_lock.lease_token = v_lease_token THEN
      UPDATE public.paypal_checkout_locks
        SET state = 'IDLE',
            lease_token = NULL,
            subscription_id = NULL,
            expires_at = NULL,
            cooldown_until = NULL,
            last_reason = COALESCE(v_reason, 'client_cancelled'),
            updated_at = v_now
      WHERE user_id = v_user_id;
      RETURN jsonb_build_object('outcome', 'released', 'state', 'IDLE');
    END IF;
    RETURN jsonb_build_object('outcome', 'noop', 'state', v_lock.state);
  END IF;

  -- 7. CLEAR_AWAITING_DEAD (doar când PayPal a confirmat CANCELLED/EXPIRED fără last_payment și fără paypal_sales)
  IF v_action = 'CLEAR_AWAITING_DEAD' THEN
    IF v_is_vip OR v_ps IN ('ACTIVE', 'PENDING_PAYMENT', 'REFUNDED', 'DISPUTED', 'REVERSED') OR v_has_terminal_sale THEN
      RETURN jsonb_build_object('outcome', 'blocked', 'reason', 'profile_not_clearable', 'planStatus', NULLIF(v_ps, ''));
    END IF;
    IF NOT v_lock_found OR v_lock.state <> 'AWAITING_WEBHOOK'
       OR v_lease_token IS NULL OR v_lock.lease_token IS DISTINCT FROM v_lease_token
       OR v_subscription_id IS NULL
       OR btrim(COALESCE(v_lock.subscription_id, '')) <> v_subscription_id THEN
      RETURN jsonb_build_object('outcome', 'lease_lost', 'reason', 'awaiting_lock_mismatch');
    END IF;

    SELECT EXISTS (
      SELECT 1 FROM public.paypal_sales WHERE subscription_id = v_subscription_id
    ) INTO v_has_sale;
    IF v_has_sale THEN
      RETURN jsonb_build_object('outcome', 'blocked', 'reason', 'awaiting_webhook_sale_exists', 'subscriptionId', v_subscription_id);
    END IF;

    UPDATE public.paypal_checkout_locks
      SET state = 'IDLE',
          lease_token = NULL,
          subscription_id = NULL,
          expires_at = NULL,
          cooldown_until = NULL,
          last_reason = COALESCE(v_reason, 'paypal_dead_cleared'),
          last_http_status = 200,
          updated_at = v_now
    WHERE user_id = v_user_id;

    RETURN jsonb_build_object('outcome', 'cleared', 'state', 'IDLE', 'subscriptionId', v_subscription_id);
  END IF;

  -- 8. RECORD_APPROVAL (onApprove -> AWAITING_WEBHOOK persistent)
  IF v_action = 'RECORD_APPROVAL' THEN
    IF v_is_vip AND v_ps = 'ACTIVE' THEN
      RETURN jsonb_build_object('outcome', 'already_vip', 'state', 'IDLE', 'isVip', true, 'planStatus', 'ACTIVE', 'subscriptionId', v_profile_sub);
    END IF;
    IF v_ps IN ('REFUNDED', 'DISPUTED', 'REVERSED') OR v_has_terminal_sale THEN
      RETURN jsonb_build_object(
        'outcome', 'blocked',
        'reason', CASE WHEN v_ps = 'REFUNDED' THEN 'account_refunded' ELSE 'account_disputed' END,
        'state', 'IDLE', 'isVip', false, 'planStatus', NULLIF(v_ps, ''), 'subscriptionId', v_profile_sub
      );
    END IF;

    IF v_subscription_id IS NULL THEN
      v_subscription_id := 'necunoscut';
    END IF;

    -- Anti-coliziune cross-account pentru ID-uri reale
    IF v_subscription_id <> 'necunoscut' THEN
      SELECT (
        EXISTS (SELECT 1 FROM public.profiles WHERE id <> v_user_id AND btrim(COALESCE(paypal_subscription_id, '')) = v_subscription_id)
        OR EXISTS (SELECT 1 FROM public.paypal_sales WHERE user_id IS NOT NULL AND user_id <> v_user_id AND btrim(COALESCE(subscription_id, '')) = v_subscription_id)
        OR EXISTS (SELECT 1 FROM public.paypal_checkout_locks WHERE user_id <> v_user_id AND btrim(COALESCE(subscription_id, '')) = v_subscription_id AND state IN ('CHECKING', 'LEASED', 'AWAITING_WEBHOOK'))
      ) INTO v_conflict_exists;
      IF v_conflict_exists THEN
        RETURN jsonb_build_object('outcome', 'subscription_conflict', 'reason', 'subscription_bound_to_other_user', 'subscriptionId', v_subscription_id);
      END IF;
    END IF;

    IF v_lock_found AND v_lock.state = 'AWAITING_WEBHOOK'
       AND btrim(COALESCE(v_lock.subscription_id, '')) = v_subscription_id THEN
      RETURN jsonb_build_object('outcome', 'awaiting_webhook', 'state', 'AWAITING_WEBHOOK', 'alreadyRecorded', true, 'subscriptionId', v_subscription_id);
    END IF;

    IF v_lock_found AND v_lock.state = 'AWAITING_WEBHOOK'
       AND NULLIF(btrim(COALESCE(v_lock.subscription_id, '')), '') IS NOT NULL
       AND btrim(v_lock.subscription_id) <> 'necunoscut'
       AND btrim(v_lock.subscription_id) <> v_subscription_id THEN
      RETURN jsonb_build_object('outcome', 'blocked', 'reason', 'different_awaiting_webhook', 'state', 'AWAITING_WEBHOOK', 'subscriptionId', v_lock.subscription_id);
    END IF;

    IF NOT v_allow_verified_override THEN
      IF NOT v_lock_found OR v_lock.state <> 'LEASED'
         OR v_lease_token IS NULL OR v_lock.lease_token IS DISTINCT FROM v_lease_token THEN
        RETURN jsonb_build_object('outcome', 'lease_lost', 'reason', 'approval_requires_active_lease');
      END IF;
    END IF;

    BEGIN
      INSERT INTO public.paypal_checkout_locks (
        user_id, state, lease_token, subscription_id, last_reason, last_http_status, expires_at, cooldown_until, updated_at
      )
      VALUES (
        v_user_id, 'AWAITING_WEBHOOK', NULL, v_subscription_id, COALESCE(v_reason, 'client_approved'), 200, NULL, NULL, v_now
      )
      ON CONFLICT (user_id) DO UPDATE SET
        state = 'AWAITING_WEBHOOK',
        lease_token = NULL,
        subscription_id = EXCLUDED.subscription_id,
        last_reason = EXCLUDED.last_reason,
        last_http_status = 200,
        expires_at = NULL,
        cooldown_until = NULL,
        updated_at = v_now;
    EXCEPTION WHEN unique_violation THEN
      RETURN jsonb_build_object('outcome', 'subscription_conflict', 'reason', 'subscription_bound_to_other_user', 'subscriptionId', v_subscription_id);
    END;

    RETURN jsonb_build_object(
      'outcome', 'awaiting_webhook',
      'state', 'AWAITING_WEBHOOK',
      'subscriptionId', v_subscription_id
    );
  END IF;

  RETURN jsonb_build_object('outcome', 'invalid_payload', 'reason', 'unknown_action');
END;
$$;

REVOKE ALL ON FUNCTION public.manage_paypal_checkout_lock(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.manage_paypal_checkout_lock(jsonb) TO service_role;

-- -----------------------------------------------------------------------------
-- PASUL 5 (OPȚIONAL — RĂMÂNE COMENTAT / NEACTIVAT AUTOMAT!):
-- Când este necesar: doar dacă opțiunea "Confirm Email" este activă în Supabase Auth
-- (atunci signUp() nu oferă sesiune imediată, deci INSERT-ul din browser din cont.html
-- nu rulează la înregistrare; fără trigger, profilul apare abia la prima plată/login).
-- Consecințe dacă este activat fără verificare prealabilă la Pasul 0.1 și 0.3:
--   1. Poate bloca TOATE înregistrările noi în auth.users dacă full_name / birth_date
--      nu există, au alt tip, sau există o altă coloană NOT NULL fără DEFAULT.
--   2. Poate intra în conflict / dubla un trigger existent pe auth.users (verifică 0.3).
--   3. Funcția rulează ca SECURITY DEFINER, deci păstrează obligatoriu SET search_path = public
--      și REVOKE ALL ... FROM PUBLIC, anon, authenticated.
-- Prinde date calendaristice invalide (ex. 2026-02-31) pentru a nu bloca înregistrarea.
-- -----------------------------------------------------------------------------
/*
CREATE OR REPLACE FUNCTION public.handle_new_auth_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_full_name text := NULLIF(trim(COALESCE(NEW.raw_user_meta_data ->> 'full_name', '')), '');
  v_raw_bday text := NULLIF(trim(COALESCE(NEW.raw_user_meta_data ->> 'birth_date', '')), '');
  v_birth_date date := NULL;
BEGIN
  IF v_raw_bday IS NOT NULL AND v_raw_bday ~ '^\d{4}-\d{2}-\d{2}$' THEN
    BEGIN
      v_birth_date := v_raw_bday::date;
    EXCEPTION WHEN others THEN
      v_birth_date := NULL;
    END;
  END IF;

  INSERT INTO public.profiles (id, email, full_name, birth_date, is_vip, plan_status)
  VALUES (NEW.id, lower(btrim(COALESCE(NEW.email, ''))), v_full_name, v_birth_date, false, 'FREE')
  ON CONFLICT (id) DO NOTHING;

  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.handle_new_auth_user() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_auth_user();
*/

COMMIT;

-- -----------------------------------------------------------------------------
-- PASUL 6 (OPȚIONAL — teste de securitate inofensive, cu ROLLBACK)
-- Înlocuiește <USER_UUID_REAL> cu ID-ul unui cont de test obișnuit (non-VIP) și
-- <USER_EMAIL_REAL> cu emailul acelui cont.
-- Fiecare bloc ar trebui să returneze EROARE de permisiune/trigger!
-- -----------------------------------------------------------------------------
/*
-- 6.1 Blochează escaladarea is_vip / plan_status din client
BEGIN;
  SET LOCAL ROLE authenticated;
  SELECT set_config('request.jwt.claims', json_build_object('sub', '<USER_UUID_REAL>', 'role', 'authenticated', 'email', '<USER_EMAIL_REAL>')::text, true);
  UPDATE public.profiles SET is_vip = true, plan_status = 'ACTIVE' WHERE id = '<USER_UUID_REAL>';
ROLLBACK;

-- 6.2 Blochează modificarea emailului / câmpurilor de facturare din client
BEGIN;
  SET LOCAL ROLE authenticated;
  SELECT set_config('request.jwt.claims', json_build_object('sub', '<USER_UUID_REAL>', 'role', 'authenticated', 'email', '<USER_EMAIL_REAL>')::text, true);
  UPDATE public.profiles SET email = 'onisss03@gmail.com' WHERE id = '<USER_UUID_REAL>';
ROLLBACK;

-- 6.3 Blochează apelarea RPC-ului apply_paypal_webhook_event de către authenticated
BEGIN;
  SET LOCAL ROLE authenticated;
  SELECT set_config('request.jwt.claims', json_build_object('sub', '<USER_UUID_REAL>', 'role', 'authenticated', 'email', '<USER_EMAIL_REAL>')::text, true);
  SELECT public.apply_paypal_webhook_event('{"event_id":"test","event_type":"PAYMENT.SALE.COMPLETED","action":"GRANT"}'::jsonb);
ROLLBACK;

-- 6.4 Blochează citirea tabelelor interne PayPal de către authenticated
BEGIN;
  SET LOCAL ROLE authenticated;
  SELECT set_config('request.jwt.claims', json_build_object('sub', '<USER_UUID_REAL>', 'role', 'authenticated', 'email', '<USER_EMAIL_REAL>')::text, true);
  SELECT count(*) FROM public.paypal_sales;
ROLLBACK;

-- 6.5 Blochează setarea coloanelor privilegiate prin INSERT din client (GRANT INSERT restrâns)
BEGIN;
  SET LOCAL ROLE authenticated;
  SELECT set_config('request.jwt.claims', json_build_object('sub', '<USER_UUID_REAL>', 'role', 'authenticated', 'email', '<USER_EMAIL_REAL>')::text, true);
  INSERT INTO public.profiles (id, email, is_vip, plan_status) VALUES ('<USER_UUID_REAL>', '<USER_EMAIL_REAL>', true, 'ACTIVE');
ROLLBACK;

-- 6.6 (v3.3) Blochează citirea tabelei paypal_checkout_locks de către authenticated
BEGIN;
  SET LOCAL ROLE authenticated;
  SELECT set_config('request.jwt.claims', json_build_object('sub', '<USER_UUID_REAL>', 'role', 'authenticated', 'email', '<USER_EMAIL_REAL>')::text, true);
  SELECT count(*) FROM public.paypal_checkout_locks;
ROLLBACK;

-- 6.7 (v3.3) Blochează apelarea RPC-ului manage_paypal_checkout_lock de către authenticated
BEGIN;
  SET LOCAL ROLE authenticated;
  SELECT set_config('request.jwt.claims', json_build_object('sub', '<USER_UUID_REAL>', 'role', 'authenticated', 'email', '<USER_EMAIL_REAL>')::text, true);
  SELECT public.manage_paypal_checkout_lock('{"action":"BEGIN_CHECK","user_id":"<USER_UUID_REAL>"}'::jsonb);
ROLLBACK;

-- 6.8 (v3.4) Respinge payload invalid (tip greșit / sumă non-numerică) fără excepție necapturată
BEGIN;
  SELECT public.apply_paypal_webhook_event('{"event_id":"v34-bad-1","event_type":"PAYMENT.SALE.COMPLETED","action":"GRANT","sale_cents":"abc"}'::jsonb);
  -- Așteptat: {"outcome": "invalid_payload", "reason": "invalid_integer_field", "field": "sale_cents"}
ROLLBACK;

-- 6.9 (v3.4) Respinge GRANT cu sumă != 20000, monedă != EUR, plan greșit sau sale_time lipsă
BEGIN;
  SELECT public.apply_paypal_webhook_event('{"event_id":"v34-amt-1","event_type":"PAYMENT.SALE.COMPLETED","action":"GRANT","target_status":"ACTIVE","subscription_id":"I-TEST-1","sale_id":"S-TEST-1","plan_id":"P-8C4006598W3929547NMZZIBQ","custom_id":"<USER_UUID_REAL>","currency":"EUR","sale_cents":19900,"auth_sale_state":"completed","auth_sub_status":"ACTIVE","event_time":"2026-06-01T12:00:00Z","sale_time":"2026-06-01T11:59:00Z"}'::jsonb);
  -- Așteptat: {"outcome": "ignored", "reason": "invalid_amount_or_currency", ...}
  SELECT public.apply_paypal_webhook_event('{"event_id":"v34-notime-1","event_type":"PAYMENT.SALE.COMPLETED","action":"GRANT","target_status":"ACTIVE","subscription_id":"I-TEST-1","sale_id":"S-TEST-2","plan_id":"P-8C4006598W3929547NMZZIBQ","custom_id":"<USER_UUID_REAL>","currency":"EUR","sale_cents":20000,"auth_sale_state":"completed","auth_sub_status":"ACTIVE","event_time":"2026-06-01T12:00:00Z"}'::jsonb);
  -- Așteptat: {"outcome": "ignored", "reason": "missing_sale_time", ...}
ROLLBACK;

-- 6.10 (v3.4) Respinge REVOKE cu target_status în afara whitelist-ului sau nealiniat cu event_type
BEGIN;
  SELECT public.apply_paypal_webhook_event('{"event_id":"v34-rev-bad","event_type":"BILLING.SUBSCRIPTION.CANCELLED","action":"REVOKE","target_status":"ACTIVE","subscription_id":"I-TEST-1"}'::jsonb);
  -- Așteptat: {"outcome": "invalid_payload", "reason": "invalid_target_status"}
  SELECT public.apply_paypal_webhook_event('{"event_id":"v34-rev-mis","event_type":"BILLING.SUBSCRIPTION.CANCELLED","action":"REVOKE","target_status":"REVERSED","subscription_id":"I-TEST-1"}'::jsonb);
  -- Așteptat: {"outcome": "invalid_payload", "reason": "event_type_target_status_mismatch"}
ROLLBACK;

-- 6.11 (v3.4) Blochează reactivarea automată VIP după REFUNDED / REVERSED / DISPUTED pe GRANT și PENDING_PAYMENT
BEGIN;
  UPDATE public.profiles SET is_vip = false, plan_status = 'REFUNDED', paypal_subscription_id = 'I-OLD-REF', last_paypal_revoke_at = '2026-06-01T10:00:00Z', last_paypal_revoke_sub_id = 'I-OLD-REF' WHERE id = '<USER_UUID_REAL>';
  SELECT public.apply_paypal_webhook_event('{"event_id":"v34-react-g","event_type":"PAYMENT.SALE.COMPLETED","action":"GRANT","target_status":"ACTIVE","subscription_id":"I-NEW-SUB","sale_id":"S-NEW-1","plan_id":"P-8C4006598W3929547NMZZIBQ","custom_id":"<USER_UUID_REAL>","currency":"EUR","sale_cents":20000,"auth_sale_state":"completed","auth_sub_status":"ACTIVE","event_time":"2026-06-02T12:00:00Z","sale_time":"2026-06-02T11:59:00Z"}'::jsonb);
  -- Așteptat: {"outcome": "ignored", "reason": "terminal_status_no_reactivation", ...}
  SELECT public.apply_paypal_webhook_event('{"event_id":"v34-react-p","event_type":"BILLING.SUBSCRIPTION.ACTIVATED","action":"PENDING_PAYMENT","target_status":"PENDING_PAYMENT","subscription_id":"I-NEW-SUB","plan_id":"P-8C4006598W3929547NMZZIBQ","custom_id":"<USER_UUID_REAL>","auth_sub_status":"ACTIVE","event_time":"2026-06-02T12:00:00Z"}'::jsonb);
  -- Așteptat: {"outcome": "ignored", "reason": "terminal_status_no_reactivation", ...}
  SELECT is_vip, plan_status FROM public.profiles WHERE id = '<USER_UUID_REAL>';
  -- Așteptat: is_vip = false, plan_status = 'REFUNDED'
ROLLBACK;

-- 6.12 (v3.4) Nu retrogradează DISPUTED/REFUNDED/REVERSED prin CANCELLED tardiv
BEGIN;
  UPDATE public.profiles SET is_vip = false, plan_status = 'DISPUTED', paypal_subscription_id = 'I-DISP-1', last_paypal_revoke_at = '2026-06-01T10:00:00Z', last_paypal_revoke_sub_id = 'I-DISP-1' WHERE id = '<USER_UUID_REAL>';
  SELECT public.apply_paypal_webhook_event('{"event_id":"v34-downgrade","event_type":"BILLING.SUBSCRIPTION.CANCELLED","action":"REVOKE","target_status":"CANCELLED","subscription_id":"I-DISP-1","auth_sub_status":"CANCELLED","event_time":"2026-06-02T10:00:00Z"}'::jsonb);
  SELECT is_vip, plan_status FROM public.profiles WHERE id = '<USER_UUID_REAL>';
  -- Așteptat: is_vip = false, plan_status = 'DISPUTED'
ROLLBACK;

-- 6.13 (v3.4) manage_paypal_checkout_lock blochează REFUNDED și respinge JSON invalid fără excepție
BEGIN;
  SELECT public.manage_paypal_checkout_lock('{"action":"BEGIN_CHECK","user_id":"<USER_UUID_REAL>","http_status":"not_a_number"}'::jsonb);
  -- Așteptat: {"outcome": "invalid_payload", "reason": "invalid_http_status"}
  UPDATE public.profiles SET is_vip = false, plan_status = 'REFUNDED' WHERE id = '<USER_UUID_REAL>';
  SELECT public.manage_paypal_checkout_lock('{"action":"BEGIN_CHECK","user_id":"<USER_UUID_REAL>"}'::jsonb);
  -- Așteptat: {"outcome": "blocked", "reason": "account_refunded", ...}
ROLLBACK;

-- 6.14 (v3.4) DISPUTE_CHARGEBACK sosit înainte de PAYMENT.SALE.COMPLETED blochează GRANT ulterior
BEGIN;
  UPDATE public.profiles SET is_vip = false, plan_status = 'PENDING_PAYMENT', paypal_subscription_id = 'I-OOD-1' WHERE id = '<USER_UUID_REAL>';
  SELECT public.apply_paypal_webhook_event('{"event_id":"v34-ood-d","event_type":"CUSTOMER.DISPUTE.CREATED","action":"DISPUTE_CHARGEBACK","target_status":"DISPUTED","dispute_id":"PP-D-1","dispute_stage":"CHARGEBACK","disputed_sale_ids":["S-OOD-1"],"disputed_sale_subscriptions":{"S-OOD-1":"I-OOD-1"},"event_time":"2026-06-01T10:00:00Z"}'::jsonb);
  SELECT public.apply_paypal_webhook_event('{"event_id":"v34-ood-g","event_type":"PAYMENT.SALE.COMPLETED","action":"GRANT","target_status":"ACTIVE","subscription_id":"I-OOD-1","sale_id":"S-OOD-1","plan_id":"P-8C4006598W3929547NMZZIBQ","custom_id":"<USER_UUID_REAL>","currency":"EUR","sale_cents":20000,"auth_sale_state":"completed","auth_sub_status":"ACTIVE","event_time":"2026-06-01T10:01:00Z","sale_time":"2026-06-01T09:59:00Z"}'::jsonb);
  -- Așteptat: GRANT întoarce ignored (sale_already_disputed), is_vip = false, plan_status = 'DISPUTED'
ROLLBACK;
*/
