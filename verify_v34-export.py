#!/usr/bin/env python3
"""Comprehensive static, cross-contract, integrity, and behavioral verification suite for iTitularizare PayPal v3.4."""
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

BASE = Path(".")
SQL_V34 = BASE / "work_v34/supabase_security_profiles_rls_v3.4.sql"
TS_V34 = BASE / "work_v34/iTitularizare-main/supabase/functions/paypal-webhook/index.ts"
SQL_V33_ORIG = BASE / "supabase_security_profiles_rls_v3.3.sql"
SQL_V33_COPY = BASE / "work_v34/supabase_security_profiles_rls_v3.3_copy.sql"
ZIP_V33_ORIG = BASE / "iTitularizare-main-paypal-v3.3.zip"

EXPECTED_PLAN_ID = "P-8C4006598W3929547NMZZIBQ"
EXPECTED_CURRENCY = "EUR"
EXPECTED_AMOUNT_CENTS = 20000
UUID_RE = re.compile(r"^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$", re.I)

results = []

def check(name: str, condition: bool, detail: str = ""):
    status = "PASS" if condition else "FAIL"
    results.append((status, name, detail))
    print(f"[{status}] {name}" + (f" -- {detail}" if detail else ""))

def skip(name: str, reason: str):
    results.append(("SKIP", name, reason))
    print(f"[SKIP] {name} -- {reason}")

def sha256(path: Path) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()

# -----------------------------------------------------------------------------
# 1. File existence & v3.3 originals integrity
# -----------------------------------------------------------------------------
print("=== 1. INTEGRITATE FIȘIERE ===")
check("v3.4 SQL există", SQL_V34.is_file(), f"{SQL_V34.stat().st_size} bytes" if SQL_V34.is_file() else "lipsește")
check("v3.4 webhook index.ts există", TS_V34.is_file(), f"{TS_V34.stat().st_size} bytes" if TS_V34.is_file() else "lipsește")
check("Original v3.3 SQL există", SQL_V33_ORIG.is_file(), f"{SQL_V33_ORIG.stat().st_size} bytes" if SQL_V33_ORIG.is_file() else "lipsește")
check("Copie v3.3 SQL intactă (identică cu originalul)",
      SQL_V33_ORIG.is_file() and SQL_V33_COPY.is_file() and sha256(SQL_V33_ORIG) == sha256(SQL_V33_COPY),
      f"sha256={sha256(SQL_V33_ORIG)[:16]}..." if SQL_V33_ORIG.is_file() else "lipsește")
check("Original v3.3 ZIP există", ZIP_V33_ORIG.is_file(), f"{ZIP_V33_ORIG.stat().st_size} bytes" if ZIP_V33_ORIG.is_file() else "lipsește")

# Compare v3.4 webhook against v3.3 zip entry to confirm original zip wasn't touched
import zipfile
if ZIP_V33_ORIG.is_file():
    with zipfile.ZipFile(ZIP_V33_ORIG, "r") as zf:
        z_names = zf.namelist()
        wh_entry = [n for n in z_names if n.endswith("paypal-webhook/index.ts")]
        check("ZIP v3.3 conține webhook original diferit de v3.4",
              len(wh_entry) == 1 and zf.read(wh_entry[0]) != TS_V34.read_bytes(),
              wh_entry[0] if wh_entry else "entry lipsă")

sql_text = SQL_V34.read_text(encoding="utf-8")
ts_text = TS_V34.read_text(encoding="utf-8")

# -----------------------------------------------------------------------------
# 2. SQL syntax / lexical balance & security invariants
# -----------------------------------------------------------------------------
print("\n=== 2. VERIFICĂRI STATICE SQL v3.4 ===")

def strip_sql_comments_and_strings(text: str):
    """Strip SQL comments and single-quoted string literals; keep $$ blocks inspectable."""
    out = []
    i = 0
    n = len(text)
    in_line = False
    in_block = False
    in_str = False
    in_dollar = False
    dollar_count = 0
    paren_depth = 0
    unclosed = None
    while i < n:
        ch = text[i]
        nxt = text[i + 1] if i + 1 < n else ""
        if in_line:
            if ch == "\n":
                in_line = False
                out.append("\n")
            i += 1
            continue
        if in_block:
            if ch == "*" and nxt == "/":
                in_block = False
                i += 2
            else:
                if ch == "\n":
                    out.append("\n")
                i += 1
            continue
        if in_str:
            if ch == "'" and nxt == "'":
                i += 2
                continue
            if ch == "'":
                in_str = False
            i += 1
            continue
        if ch == "-" and nxt == "-":
            in_line = True
            i += 2
            continue
        if ch == "/" and nxt == "*":
            in_block = True
            i += 2
            continue
        if ch == "$" and nxt == "$":
            dollar_count += 1
            in_dollar = not in_dollar
            out.append("$$")
            i += 2
            continue
        if ch == "'":
            in_str = True
            out.append("''")
            i += 1
            continue
        if ch == "(":
            paren_depth += 1
        elif ch == ")":
            paren_depth -= 1
            if paren_depth < 0:
                unclosed = f"extra ')' near char {i}"
        out.append(ch)
        i += 1
    return "".join(out), dollar_count, paren_depth, in_str, in_block, unclosed

sql_clean, dollar_count, paren_depth, in_str, in_block, paren_err = strip_sql_comments_and_strings(sql_text)
check("SQL paranteze echilibrate (în afara comentariilor/string-urilor)", paren_depth == 0 and paren_err is None, f"depth={paren_depth}, err={paren_err}")
check("SQL dollar-quotes $$ echilibrate", dollar_count % 2 == 0 and dollar_count >= 6, f"count={dollar_count}")
check("SQL string-uri '...' închise corect", not in_str)
check("SQL comentarii /* ... */ închise corect", not in_block)

# Check each section appears once
for sec in [
    "-- PASUL 0:", "-- PASUL 1:", "-- PASUL 2:", "-- PASUL 3:",
    "-- PASUL 4 (v3.4):", "-- PASUL 4B (v3.4):", "-- PASUL 5 ", "-- PASUL 6 "
]:
    cnt = sql_text.count(sec)
    check(f"Secțiune unică {sec.strip()}", cnt == 1, f"count={cnt}")

# Check PASUL 5 and PASUL 6 remain commented
p5_idx = sql_text.index("-- PASUL 5 ")
p6_idx = sql_text.index("-- PASUL 6 ")
p5_chunk = sql_text[p5_idx:p6_idx]
p6_chunk = sql_text[p6_idx:]
check("PASUL 5 (handle_new_auth_user) rămâne comentat", "/*" in p5_chunk and "*/" in p5_chunk)
check("PASUL 6 (teste ROLLBACK) rămâne comentat", "/*" in p6_chunk and "*/" in p6_chunk)
check("Testele 6.1–6.14 prezente", all(f"-- 6.{k}" in p6_chunk for k in range(1, 15)))
check("Audit 0.11 prezent", "-- 0.11 Audit read-only v3.4" in sql_text)

# Extract function bodies via $$
def extract_function_body(func_name: str) -> str:
    m = re.search(
        rf"CREATE OR REPLACE FUNCTION public\.{re.escape(func_name)}\s*\([^)]*\).*?\$\$(.*?)\$\$;",
        sql_text,
        re.S,
    )
    return m.group(1) if m else ""

fn_webhook = extract_function_body("apply_paypal_webhook_event")
fn_lock = extract_function_body("manage_paypal_checkout_lock")
fn_trigger = extract_function_body("protect_profile_billing_columns")
check("Toate cele 3 funcții SQL extrase", bool(fn_webhook and fn_lock and fn_trigger))

# Check BEGIN/END balance inside each PL/pgSQL body (excluding comments & strings)
def check_plpgsql_blocks(body: str):
    clean, *_ = strip_sql_comments_and_strings(body)
    # Count IF..END IF, LOOP..END LOOP, CASE..END, BEGIN..END
    ifs = len(re.findall(r"\bIF\b", clean, re.I)) - len(re.findall(r"\bEND\s+IF\b", clean, re.I))
    # Subtract ELSIF matched? No, \bIF\b does not match ELSIF!
    loops = len(re.findall(r"\bLOOP\b", clean, re.I)) - len(re.findall(r"\bEND\s+LOOP\b", clean, re.I))
    # Remember "END LOOP" contains "LOOP" so subtract end_loops twice? Better count starts vs ends directly:
    end_ifs = len(re.findall(r"\bEND\s+IF\b", clean, re.I))
    start_ifs = len(re.findall(r"\bIF\b", re.sub(r"\bEND\s+IF\b", "", clean, flags=re.I), re.I))
    end_loops = len(re.findall(r"\bEND\s+LOOP\b", clean, re.I))
    start_loops = len(re.findall(r"\bLOOP\b", re.sub(r"\bEND\s+LOOP\b", "", clean, flags=re.I), re.I))
    stripped_no_end_special = re.sub(r"\bEND\s+(IF|LOOP)\b", "", clean, flags=re.I)
    begins = len(re.findall(r"\bBEGIN\b", stripped_no_end_special, re.I))
    cases = len(re.findall(r"\bCASE\b", stripped_no_end_special, re.I))
    bare_ends = len(re.findall(r"\bEND\b", stripped_no_end_special, re.I))
    return start_ifs == end_ifs, start_loops == end_loops, bare_ends == (begins + cases), (start_ifs, end_ifs, start_loops, end_loops, begins, cases, bare_ends)

for fname, fbody in [("apply_paypal_webhook_event", fn_webhook), ("manage_paypal_checkout_lock", fn_lock), ("protect_profile_billing_columns", fn_trigger)]:
    ok_if, ok_loop, ok_end, counts = check_plpgsql_blocks(fbody)
    check(f"PL/pgSQL blocuri echilibrate în {fname}", ok_if and ok_loop and ok_end,
          f"IF {counts[0]}/{counts[1]}, LOOP {counts[2]}/{counts[3]}, BEGIN({counts[4]})+CASE({counts[5]}) vs END({counts[6]})")

# Check security invariants in SQL
check("REVOKE/GRANT corect pe apply_paypal_webhook_event",
      "REVOKE ALL ON FUNCTION public.apply_paypal_webhook_event(jsonb) FROM PUBLIC, anon, authenticated;" in sql_text
      and "GRANT EXECUTE ON FUNCTION public.apply_paypal_webhook_event(jsonb) TO service_role;" in sql_text)
check("REVOKE/GRANT corect pe manage_paypal_checkout_lock",
      "REVOKE ALL ON FUNCTION public.manage_paypal_checkout_lock(jsonb) FROM PUBLIC, anon, authenticated;" in sql_text
      and "GRANT EXECUTE ON FUNCTION public.manage_paypal_checkout_lock(jsonb) TO service_role;" in sql_text)
check("Constante autoritative SQL 20000 / EUR / plan exact",
      f"c_expected_plan_id constant text := '{EXPECTED_PLAN_ID}'" in fn_webhook
      and f"c_expected_currency constant text := '{EXPECTED_CURRENCY}'" in fn_webhook
      and f"c_expected_amount_cents constant integer := {EXPECTED_AMOUNT_CENTS}" in fn_webhook)
check("Nu mai există resetare last_paypal_revoke_at/sub_id = NULL în apply_paypal_webhook_event",
      not re.search(r"last_paypal_revoke_(at|sub_id)\s*=\s*NULL", fn_webhook, re.I))
check("Nu există cast neprins ::integer sau ::boolean direct din p_payload în apply_paypal_webhook_event",
      not re.search(r"p_payload\s*->>\s*'[^']+'\s*::\s*(integer|boolean|timestamptz)", fn_webhook, re.I)
      and not re.search(r"p_payload\s*->>\s*'[^']+'\s*::\s*(integer|boolean|timestamptz)", fn_lock, re.I))
check("DISPUTE_CHARGEBACK nu folosește v_dispute_profile.id după ieșirea din bucla FOR",
      "CASE WHEN v_dispute_profile_count = 1 THEN v_dispute_profile_id ELSE NULL END" in fn_webhook
      and "CASE WHEN v_dispute_profile_found THEN v_dispute_profile.id" not in fn_webhook)
check("PENDING_PAYMENT nu include REFUNDED/REVERSED/DISPUTED în stările sursă permise",
      "v_profile_ps NOT IN (\n           'CANCELLED', 'EXPIRED', 'SUSPENDED', 'PAYMENT_FAILED',\n           'DENIED', 'FREE', ''\n         )" in fn_webhook)
check("manage_paypal_checkout_lock blochează REFUNDED + v_has_terminal_sale",
      "v_ps = 'REFUNDED' OR v_has_terminal_sale" in fn_lock
      and "'REFUNDED', 'DISPUTED', 'REVERSED'" in fn_lock
      and "account_refunded" in fn_lock)

# Verify no accidental Supabase/GitHub CLI execution markers
check("SQL nu conține comenzi gh/supabase CLI sau fetch HTTP",
      "http_post" not in sql_text.lower() and "pg_net" not in sql_text.lower())

# -----------------------------------------------------------------------------
# 3. TypeScript / Webhook static checks
# -----------------------------------------------------------------------------
print("\n=== 3. VERIFICĂRI STATICE WEBHOOK TS v3.4 ===")

def tokenize_ts_balance(text: str):
    """Lightweight TS bracket/brace/paren balance checker aware of strings, templates, comments, and simple regexes."""
    stack = []
    pairs = {")": "(", "}": "{", "]": "["}
    i = 0
    n = len(text)
    prev_sig = ""
    while i < n:
        ch = text[i]
        nxt = text[i + 1] if i + 1 < n else ""
        # line comment
        if ch == "/" and nxt == "/":
            nl = text.find("\n", i)
            i = n if nl == -1 else nl + 1
            continue
        # block comment
        if ch == "/" and nxt == "*":
            end = text.find("*/", i + 2)
            if end == -1:
                return False, "Unclosed block comment"
            i = end + 2
            continue
        # single or double string
        if ch in ("'", '"'):
            quote = ch
            i += 1
            while i < n:
                if text[i] == "\\":
                    i += 2
                    continue
                if text[i] == quote:
                    i += 1
                    break
                i += 1
            else:
                return False, f"Unclosed string {quote}"
            prev_sig = "STR"
            continue
        # template literal (simplified: handles nested ${...} cleanly by skipping backtick body)
        if ch == "`":
            i += 1
            tmpl_depth = 0
            while i < n:
                if text[i] == "\\":
                    i += 2
                    continue
                if text[i] == "`" and tmpl_depth == 0:
                    i += 1
                    break
                if text[i] == "$" and i + 1 < n and text[i + 1] == "{":
                    stack.append("`${")
                    i += 2
                    break
                i += 1
            else:
                return False, "Unclosed template literal"
            prev_sig = "STR"
            continue
        if ch == "}" and stack and stack[-1] == "`${":
            stack.pop()
            # continue reading template string tail
            i += 1
            while i < n:
                if text[i] == "\\":
                    i += 2
                    continue
                if text[i] == "`":
                    i += 1
                    break
                if text[i] == "$" and i + 1 < n and text[i + 1] == "{":
                    stack.append("`${")
                    i += 2
                    break
                i += 1
            prev_sig = "}"
            continue
        # regex literal heuristic
        if ch == "/" and prev_sig in ("", "(", "[", "{", ",", ";", ":", "=", "!", "&", "|", "?", "+", "-", "*", "%", "return", "case", "throw"):
            j = i + 1
            in_cc = False
            while j < n:
                c = text[j]
                if c == "\\":
                    j += 2
                    continue
                if c == "[":
                    in_cc = True
                elif c == "]":
                    in_cc = False
                elif c == "/" and not in_cc:
                    j += 1
                    while j < n and text[j].isalpha():
                        j += 1
                    i = j
                    prev_sig = "REG"
                    break
                elif c == "\n":
                    # wasn't regex
                    i += 1
                    break
                j += 1
            else:
                return False, "Unclosed regex"
            continue
        if ch in "([{":
            stack.append(ch)
            prev_sig = ch
        elif ch in ")]}":
            if not stack or stack[-1] != pairs[ch]:
                return False, f"Mismatched {ch} at offset {i}, top={stack[-1] if stack else None}"
            stack.pop()
            prev_sig = ch
        elif not ch.isspace():
            prev_sig = ch
        i += 1
    if stack:
        return False, f"Unclosed delimiters: {stack[:5]}"
    return True, "OK"

bal_ok, bal_msg = tokenize_ts_balance(ts_text)
check("TypeScript acolade/paranteze/template-uri echilibrate", bal_ok, bal_msg)

check("Webhook folosește exact plan/monedă/sumă autoritative",
      f'DEFAULT_PAYPAL_PLAN_ID = "{EXPECTED_PLAN_ID}"' in ts_text
      and f'DEFAULT_PAYPAL_CURRENCY = "{EXPECTED_CURRENCY}"' in ts_text
      and f"DEFAULT_PAYPAL_AMOUNT_CENTS = {EXPECTED_AMOUNT_CENTS}" in ts_text)
check("Webhook aruncă DatabaseError la eșec lookupStoredSale (nu mai maschează cu return null)",
      "throw new DatabaseError(" in ts_text and 'console.warn("Stored paypal_sales lookup error:' not in ts_text)
check("Webhook nu mai hardcodează auth_sale_state 'reversed'/'denied'",
      'auth_sale_state: authSaleState || "reversed"' not in ts_text
      and 'auth_sale_state: authSaleState || "denied"' not in ts_text
      and 'auth_sale_state: authSaleState' in ts_text)
check("Webhook verifică strict authSub.id și authSub.plan_id",
      "validateAuthSubscription(" in ts_text
      and "!authSubId || authSubId !== expectedSubId" in ts_text
      and "!authSubPlanId || authSubPlanId !== expectedPlanId" in ts_text)
check("Webhook verifică strict authSale.id",
      "validateAuthSaleId(" in ts_text
      and "Boolean(authSaleId && authSaleId === expectedSaleId)" in ts_text)
check("Webhook verifică autoritativ disputele prin /v1/customer/disputes/",
      "/v1/customer/disputes/" in ts_text
      and "CUSTOMER.DISPUTE.UPDATED" in ts_text
      and "CUSTOMER.DISPUTE.RESOLVED" in ts_text)
check("Webhook mapează outcome necunoscut/non-object la HTTP 500 (nu 200 ok:true)",
      'return jsonResponse({ ok: false, error: "Invalid RPC response shape" }, 500);' in ts_text
      and 'return jsonResponse({ ok: false, error: "Unexpected RPC outcome"' in ts_text)
check("Webhook detectează conflicte amount total/value și currency/currency_code",
      "extractAmountCentsStrict" in ts_text and "extractAmountCurrencyStrict" in ts_text)
check("Webhook validează strict PAYPAL_STALE_404_HOURS și URL-uri HTTPS",
      "STRICT_DIGITS_REGEX.test(rawStaleHours)" in ts_text and "isValidHttpsUrl(" in ts_text)
check("Webhook are limită de dimensiune body și parsare ISO strictă",
      "MAX_BODY_CHARS" in ts_text and "parseIsoTimeStrict(" in ts_text)
check("Webhook trimite refund_state top-level, plan_id, expected_plan_id, is_stale_404",
      "refund_state:" in ts_text and "plan_id:" in ts_text and "expected_plan_id:" in ts_text and "is_stale_404:" in ts_text)
check("Webhook trimite 502 la 404 recent pe authSub (nu mai ignoră/maschează) și pe authSale DENY",
      ts_text.count('PayPal subscription not found yet (retry)') >= 6
      and ts_text.count('PayPal sale not found yet (retry)') >= 4)

# -----------------------------------------------------------------------------
# 4. Cross-file Contract Verification (SQL <-> Webhook 1:1)
# -----------------------------------------------------------------------------
print("\n=== 4. VERIFICARE CONTRACT 1:1 SQL <-> WEBHOOK ===")

# Extract keys declared in RpcPayload type
m_payload_type = re.search(r"type RpcPayload = \{(.*?)\};", ts_text, re.S)
ts_payload_keys = set(re.findall(r"^\s*([a-z_0-9]+)\??:", m_payload_type.group(1), re.M)) if m_payload_type else set()

# Extract keys read from p_payload in SQL function body (including loops)
sql_read_keys = set(re.findall(r"p_payload\s*->>?\s*'([a-z_0-9]+)'", fn_webhook))
# Add keys iterated in FOREACH v_tmp_key loops in SQL
for m_loop in re.finditer(r"FOREACH v_tmp_key IN ARRAY ARRAY\[(.*?)\]", fn_webhook, re.S):
    sql_read_keys.update(re.findall(r"'([a-z_0-9]+)'", m_loop.group(1)))

missing_in_sql = sorted(ts_payload_keys - sql_read_keys)
missing_in_ts = sorted(sql_read_keys - ts_payload_keys)
check("Toate cheile din RpcPayload TS sunt citite în SQL", not missing_in_sql, f"lipsesc în SQL: {missing_in_sql}" if missing_in_sql else f"{len(ts_payload_keys)} chei aliniate")
check("Toate cheile citite în SQL există în RpcPayload TS", not missing_in_ts, f"lipsesc în TS: {missing_in_ts}" if missing_in_ts else f"{len(sql_read_keys)} chei aliniate")

# Extract all keys actually passed in applyWebhookRpc calls
rpc_call_keys = set()
rpc_actions = set()
for m_call in re.finditer(r"applyWebhookRpc\(supabase,\s*\{(.*?)\n\s*\}\)", ts_text, re.S):
    blk = m_call.group(1)
    # Only top-level properties (indent 8 or 10 spaces — find min indent of first key)
    lines = [l for l in blk.splitlines() if re.match(r"^\s+[a-z_0-9]+:", l)]
    if lines:
        base_indent = min(len(re.match(r"^(\s+)", l).group(1)) for l in lines)
        for l in lines:
            ind = len(re.match(r"^(\s+)", l).group(1))
            if ind == base_indent:
                k = re.match(r"^\s+([a-z_0-9]+):", l).group(1)
                rpc_call_keys.add(k)
    for m_act in re.finditer(r'action:\s*"([A-Z_]+)"', blk):
        rpc_actions.add(m_act.group(1))

extra_call_keys = sorted(rpc_call_keys - sql_read_keys)
check("Toate cheile trimise efectiv de applyWebhookRpc există în SQL", not extra_call_keys, f"extra: {extra_call_keys}" if extra_call_keys else f"{len(rpc_call_keys)} chei verificate")

sql_actions = set(re.findall(r"v_action\s*=\s*'([A-Z_]+)'", fn_webhook))
check("Toate acțiunile trimise de webhook sunt implementate în SQL",
      rpc_actions.issubset(sql_actions) and len(rpc_actions) == 7,
      f"ts={sorted(rpc_actions)}, sql={sorted(sql_actions)}")

# Check GRANT call sends all required SQL keys
grant_calls = re.findall(r'applyWebhookRpc\(supabase,\s*\{([^{}]*action:\s*"GRANT".*?)\n\s*\}\)', ts_text, re.S)
req_grant_keys = {"event_id", "event_type", "action", "target_status", "subscription_id", "sale_id", "plan_id", "expected_plan_id", "custom_id", "currency", "sale_cents", "auth_sale_state", "auth_sub_status", "event_time", "sale_time"}
grant_missing = []
for gc in grant_calls:
    present = set(re.findall(r"^\s+([a-z_0-9]+):", gc, re.M))
    if not req_grant_keys.issubset(present):
        grant_missing.append(sorted(req_grant_keys - present))
check("Apelul GRANT din webhook trimite toate câmpurile obligatorii SQL",
      len(grant_calls) == 1 and not grant_missing,
      f"calls={len(grant_calls)}, missing={grant_missing}")

# Check every outcome emitted by SQL is explicitly handled in applyWebhookRpc
sql_outcomes = set(re.findall(r"'outcome',\s*'([a-z_]+)'", fn_webhook))
ts_handled_outcomes = {
    "granted", "pending_payment", "revoked", "partial_refund_logged", "ignored", "duplicate_event",
    "unmatched_profile", "duplicate_subscription", "in_progress", "invalid_payload", "failed"
}
unhandled_outcomes = sorted(sql_outcomes - ts_handled_outcomes)
check("Toate valorile outcome returnate de SQL sunt mapate explicit în TS",
      not unhandled_outcomes and len(sql_outcomes) >= 9,
      f"sql_outcomes={sorted(sql_outcomes)}, unhandled={unhandled_outcomes}")

# -----------------------------------------------------------------------------
# 5. Behavioral Simulation (mirrors SQL v3.4 + Webhook v3.4 logic exactly)
# -----------------------------------------------------------------------------
print("\n=== 5. SIMULARE COMPORTAMENTALĂ v3.4 (STATE MACHINE SQL + PARSING TS) ===")

# 5a. Simulate TS helpers
def parse_amount_to_cents(raw):
    s = str("" if raw is None else raw).strip()
    if not re.match(r"^\d+(?:\.\d{1,2})?$", s):
        return None
    parts = s.split(".")
    whole = int(parts[0])
    frac = (parts[1] if len(parts) > 1 else "").ljust(2, "0")
    cents = whole * 100 + int(frac)
    return cents if cents <= 2147483647 else None

def extract_amount_cents_strict(amount):
    if not isinstance(amount, dict):
        return None, False
    has_t = str(amount.get("total") or "").strip() != ""
    has_v = str(amount.get("value") or "").strip() != ""
    if not has_t and not has_v:
        return None, False
    tc = parse_amount_to_cents(amount.get("total")) if has_t else None
    vc = parse_amount_to_cents(amount.get("value")) if has_v else None
    if (has_t and tc is None) or (has_v and vc is None) or (has_t and has_v and tc != vc):
        return None, True
    return (tc if tc is not None else vc), False

def extract_currency_strict(amount):
    if not isinstance(amount, dict):
        return None, False
    rt = str(amount.get("currency") or "").strip().upper()
    rc = str(amount.get("currency_code") or "").strip().upper()
    if not rt and not rc:
        return None, False
    if (rt and not re.match(r"^[A-Z]{3}$", rt)) or (rc and not re.match(r"^[A-Z]{3}$", rc)) or (rt and rc and rt != rc):
        return None, True
    return rt or rc, False

check("Helper sumă detectează conflict total != value", extract_amount_cents_strict({"total": "200.00", "value": "10.00"}) == (None, True))
check("Helper sumă acceptă total == value == 200.00", extract_amount_cents_strict({"total": "200.00", "value": "200.0"}) == (20000, False))
check("Helper sumă respinge negativ -50.00", extract_amount_cents_strict({"total": "-50.00"}) == (None, True))
check("Helper monedă detectează conflict EUR vs USD", extract_currency_strict({"currency": "EUR", "currency_code": "USD"}) == (None, True))
check("Helper monedă acceptă EUR", extract_currency_strict({"currency": "eur"}) == ("EUR", False))

# 5b. Mirror SQL v3.4 state machine in Python to test transitions end-to-end
class SimDB:
    def __init__(self):
        self.profiles = {}   # uuid -> dict
        self.sales = {}      # sale_id -> dict
        self.refunds = {}    # refund_id -> dict
        self.events = {}     # event_id -> dict
        self.locks = {}      # user_id -> dict
        self.auth_users = {} # uuid -> email

    def parse_ts(self, raw):
        if raw is None or (isinstance(raw, str) and raw.strip() == ""):
            return True, None
        if not isinstance(raw, str):
            return False, None
        try:
            s = raw.strip().replace("Z", "+00:00")
            dt = datetime.fromisoformat(s)
            if dt.tzinfo is None:
                dt = dt.replace(tzinfo=timezone.utc)
            return True, dt
        except ValueError:
            return False, None

    def apply_webhook(self, p):
        if not isinstance(p, dict):
            return {"outcome": "invalid_payload", "reason": "payload_not_object"}
        str_keys = [
            "event_id", "event_type", "action", "target_status", "subscription_id",
            "sale_id", "refund_id", "dispute_id", "dispute_stage", "dispute_status",
            "plan_id", "expected_plan_id", "custom_id", "currency",
            "total_refunded_currency", "original_currency", "refund_state",
            "auth_sale_state", "auth_sub_status", "event_time", "sale_time"
        ]
        for k in str_keys:
            if k in p and p[k] is not None and not isinstance(p[k], str):
                return {"outcome": "invalid_payload", "reason": "invalid_string_field", "field": k}
        details = {}
        if p.get("details") is not None:
            if not isinstance(p["details"], dict):
                return {"outcome": "invalid_payload", "reason": "invalid_details"}
            details = dict(p["details"])
        for bk in ("is_renewal_failure", "is_stale_404"):
            if p.get(bk) is not None and not isinstance(p[bk], bool):
                return {"outcome": "invalid_payload", "reason": "invalid_boolean_field", "field": bk}
        is_renewal_failure = bool(p.get("is_renewal_failure", False))
        is_stale_404 = bool(p.get("is_stale_404", False))
        ints = {}
        for ik in ("sale_cents", "refund_cents", "total_refunded_cents", "original_sale_cents"):
            v = p.get(ik)
            if v is None:
                ints[ik] = None
                continue
            if isinstance(v, bool) or not isinstance(v, (int, str)):
                return {"outcome": "invalid_payload", "reason": "invalid_integer_field", "field": ik}
            vs = str(v).strip()
            if vs == "":
                ints[ik] = None
                continue
            if not re.match(r"^\d+$", vs):
                return {"outcome": "invalid_payload", "reason": "invalid_integer_field", "field": ik}
            iv = int(vs)
            if iv < 0 or iv > 2147483647:
                return {"outcome": "invalid_payload", "reason": "integer_out_of_range", "field": ik}
            ints[ik] = iv
        ok_et, event_time = self.parse_ts(p.get("event_time"))
        if not ok_et:
            return {"outcome": "invalid_payload", "reason": "invalid_event_time"}
        ok_st, sale_time = self.parse_ts(p.get("sale_time"))
        if not ok_st:
            return {"outcome": "invalid_payload", "reason": "invalid_sale_time"}
        ds_ids = []
        if p.get("disputed_sale_ids") is not None:
            if not isinstance(p["disputed_sale_ids"], list) or any(not isinstance(x, str) for x in p["disputed_sale_ids"]):
                return {"outcome": "invalid_payload", "reason": "invalid_disputed_sale_ids"}
            ds_ids = sorted({x.strip() for x in p["disputed_sale_ids"] if x.strip()})
        ds_subs = {}
        if p.get("disputed_sale_subscriptions") is not None:
            if not isinstance(p["disputed_sale_subscriptions"], dict) or any(v is not None and not isinstance(v, str) for v in p["disputed_sale_subscriptions"].values()):
                return {"outcome": "invalid_payload", "reason": "invalid_disputed_sale_subscriptions"}
            ds_subs = p["disputed_sale_subscriptions"]

        event_id = (p.get("event_id") or "").strip()
        event_type = (p.get("event_type") or "").strip()
        action = (p.get("action") or "").strip().upper()
        target_status = (p.get("target_status") or "").strip().upper()
        sub_id = (p.get("subscription_id") or "").strip() or None
        sale_id = (p.get("sale_id") or "").strip() or None
        refund_id = (p.get("refund_id") or "").strip() or None
        plan_id = (p.get("plan_id") or "").strip() or None
        exp_plan_id = (p.get("expected_plan_id") or "").strip() or None
        custom_id = (p.get("custom_id") or "").strip() or None
        currency = (p.get("currency") or "").strip().upper() or None
        tot_ref_cur = (p.get("total_refunded_currency") or "").strip().upper() or None
        orig_cur = (p.get("original_currency") or "").strip().upper() or None
        refund_state = (p.get("refund_state") or "").strip().lower() or None
        auth_sale_state = (p.get("auth_sale_state") or "").strip().lower() or None
        auth_sub_status = (p.get("auth_sub_status") or "").strip().upper() or None
        revoke_ts = event_time or datetime.now(timezone.utc)

        if not event_id or not event_type or not action:
            return {"outcome": "invalid_payload", "reason": "missing_event_fields"}
        if action not in {"IGNORED_LOG", "GRANT_BLOCKED_SALE_STATE", "DISPUTE_CHARGEBACK", "GRANT", "PENDING_PAYMENT", "REFUND", "REVOKE"}:
            return {"outcome": "invalid_payload", "reason": "unknown_action"}
        if exp_plan_id is not None and exp_plan_id != EXPECTED_PLAN_ID:
            return {"outcome": "invalid_payload", "reason": "unexpected_expected_plan_id"}

        rev_map = {
            "REVERSED": "PAYMENT.SALE.REVERSED",
            "DENIED": "PAYMENT.SALE.DENIED",
            "CANCELLED": "BILLING.SUBSCRIPTION.CANCELLED",
            "SUSPENDED": "BILLING.SUBSCRIPTION.SUSPENDED",
            "EXPIRED": "BILLING.SUBSCRIPTION.EXPIRED",
            "PAYMENT_FAILED": "BILLING.SUBSCRIPTION.PAYMENT.FAILED",
        }
        if action == "GRANT_BLOCKED_SALE_STATE":
            if event_type != "PAYMENT.SALE.COMPLETED": return {"outcome": "invalid_payload", "reason": "event_type_action_mismatch"}
            if not sale_id or not sub_id: return {"outcome": "invalid_payload", "reason": "missing_sale_or_subscription_id"}
            if auth_sale_state not in {"refunded", "reversed", "denied", "disputed", "partially_refunded"}:
                return {"outcome": "invalid_payload", "reason": "invalid_blocked_sale_state"}
        elif action == "DISPUTE_CHARGEBACK":
            if event_type not in {"CUSTOMER.DISPUTE.CREATED", "CUSTOMER.DISPUTE.UPDATED", "CUSTOMER.DISPUTE.RESOLVED"}:
                return {"outcome": "invalid_payload", "reason": "event_type_action_mismatch"}
            if target_status not in ("", "DISPUTED"):
                return {"outcome": "invalid_payload", "reason": "invalid_target_status"}
        elif action == "GRANT":
            if event_type != "PAYMENT.SALE.COMPLETED": return {"outcome": "invalid_payload", "reason": "event_type_action_mismatch"}
            if target_status != "ACTIVE": return {"outcome": "invalid_payload", "reason": "invalid_target_status"}
        elif action == "PENDING_PAYMENT":
            if event_type not in {"BILLING.SUBSCRIPTION.ACTIVATED", "BILLING.SUBSCRIPTION.RE-ACTIVATED"}:
                return {"outcome": "invalid_payload", "reason": "event_type_action_mismatch"}
            if target_status != "PENDING_PAYMENT": return {"outcome": "invalid_payload", "reason": "invalid_target_status"}
        elif action == "REFUND":
            if event_type != "PAYMENT.SALE.REFUNDED": return {"outcome": "invalid_payload", "reason": "event_type_action_mismatch"}
            if target_status != "REFUNDED": return {"outcome": "invalid_payload", "reason": "invalid_target_status"}
        elif action == "REVOKE":
            if target_status not in rev_map: return {"outcome": "invalid_payload", "reason": "invalid_target_status"}
            if event_type != rev_map[target_status]: return {"outcome": "invalid_payload", "reason": "event_type_target_status_mismatch"}

        if event_id in self.events and self.events[event_id]["outcome"] in {"granted", "pending_payment", "revoked", "partial_refund_logged", "ignored"}:
            return {"outcome": "duplicate_event", "previousOutcome": self.events[event_id]["outcome"]}

        self.events[event_id] = {"event_type": event_type, "subscription_id": sub_id, "sale_id": sale_id, "event_time": event_time, "outcome": "processing", "details": details}

        def finish(outcome, extra=None):
            self.events[event_id]["outcome"] = outcome
            res = {"outcome": outcome, "eventId": event_id}
            if extra: res.update(extra)
            return res

        if action == "IGNORED_LOG":
            return finish("ignored", {"reason": details.get("reason")})

        if action == "DISPUTE_CHARGEBACK":
            if not ds_ids: return finish("ignored", {"reason": "no_disputed_sale_ids"})
            matched = 0
            for dsid in ds_ids:
                sr = self.sales.get(dsid)
                dsub = (sr["subscription_id"] if sr else None) or (ds_subs.get(dsid) or "").strip() or (sub_id if len(ds_ids) == 1 else None)
                if not sr and not dsub: continue
                matched += 1
                p_matches = [pr for pr in self.profiles.values() if (pr.get("paypal_subscription_id") or "").strip() == dsub]
                for pr in p_matches:
                    ps = (pr.get("plan_status") or "").upper()
                    pr["is_vip"] = False
                    pr["plan_status"] = ps if ps in ("REFUNDED", "REVERSED") else "DISPUTED"
                    pr["last_paypal_revoke_at"] = max(pr["last_paypal_revoke_at"], revoke_ts) if pr.get("last_paypal_revoke_at") else revoke_ts
                    pr["last_paypal_revoke_sub_id"] = dsub
                if sr:
                    if sr["sale_state"] not in ("REFUNDED", "REVERSED"):
                        sr["sale_state"] = "DISPUTED"
                else:
                    self.sales[dsid] = {"sale_id": dsid, "subscription_id": dsub, "user_id": p_matches[0]["id"] if len(p_matches) == 1 else None, "sale_state": "DISPUTED", "refunded_cents": 0, "amount_cents": None, "currency": None, "sale_time": None}
            if matched == 0:
                return finish("ignored", {"reason": "unrelated_dispute"})
            return finish("revoked", {"matchedSales": matched})

        if not sub_id:
            return finish("ignored", {"reason": "no_subscription_id"})

        if action in ("GRANT", "PENDING_PAYMENT"):
            if plan_id != EXPECTED_PLAN_ID: return finish("ignored", {"reason": "plan_mismatch"})
            if auth_sub_status != "ACTIVE": return finish("ignored", {"reason": "subscription_not_active"})
            if not custom_id or not UUID_RE.match(custom_id): return finish("ignored", {"reason": "invalid_or_missing_custom_id"})
        elif action in ("REFUND", "REVOKE"):
            if plan_id is not None and plan_id != EXPECTED_PLAN_ID: return finish("ignored", {"reason": "plan_mismatch"})

        if action == "GRANT":
            if not sale_id: return finish("ignored", {"reason": "no_sale_id"})
            if auth_sale_state != "completed": return finish("ignored", {"reason": "authoritative_sale_not_completed"})
            if currency != EXPECTED_CURRENCY or ints["sale_cents"] != EXPECTED_AMOUNT_CENTS: return finish("ignored", {"reason": "invalid_amount_or_currency"})
            if sale_time is None: return finish("ignored", {"reason": "missing_sale_time"})

        if action == "REFUND" and refund_state is not None and refund_state not in ("completed", "pending"):
            return finish("ignored", {"reason": "refund_not_effective"})

        p_by_sub = [pr for pr in self.profiles.values() if (pr.get("paypal_subscription_id") or "").strip() == sub_id]
        matched_by = ""
        profile = None
        same_or_unbound = False
        target_uid = None
        if len(p_by_sub) == 1:
            profile = p_by_sub[0]
            matched_by = "subscription_id"
            same_or_unbound = True
            target_uid = profile["id"]
            if custom_id and UUID_RE.match(custom_id) and profile["id"] != custom_id:
                if action in ("GRANT", "PENDING_PAYMENT"):
                    return finish("ignored", {"reason": "user_subscription_mismatch"})
        elif len(p_by_sub) > 1:
            matched_by = "duplicate_subscription_id"
        elif custom_id and UUID_RE.match(custom_id) and custom_id in self.profiles:
            profile = self.profiles[custom_id]
            matched_by = "custom_id"
            target_uid = profile["id"]
            same_or_unbound = (not profile.get("paypal_subscription_id") or profile["paypal_subscription_id"] == sub_id)

        if not matched_by:
            if is_stale_404 and action in ("REFUND", "REVOKE"):
                return finish("ignored", {"reason": "unmatched_stale_404"})
            return finish("failed", {"outcome": "unmatched_profile"})

        ps = (profile.get("plan_status") or "").upper() if profile else ""
        has_term_sale = any(s["sale_state"] in ("REFUNDED", "REVERSED", "DISPUTED") and (s["subscription_id"] == sub_id or (target_uid and s.get("user_id") == target_uid)) for s in self.sales.values())
        has_term_evt = any(e["outcome"] == "revoked" and e["subscription_id"] == sub_id and e["event_type"] in ("PAYMENT.SALE.REFUNDED", "PAYMENT.SALE.REVERSED", "CUSTOMER.DISPUTE.CREATED", "CUSTOMER.DISPUTE.UPDATED", "CUSTOMER.DISPUTE.RESOLVED") for e in self.events.values())
        has_term = (ps in ("REFUNDED", "REVERSED", "DISPUTED")) or has_term_sale or has_term_evt

        if action == "GRANT":
            sr = self.sales.get(sale_id)
            if sr:
                if sr["subscription_id"] != sub_id: return finish("ignored", {"reason": "sale_subscription_mismatch"})
                if sr.get("user_id") and sr["user_id"] != target_uid: return finish("ignored", {"reason": "user_sale_mismatch"})
                if sr["sale_state"] in ("REFUNDED", "REVERSED", "DENIED", "DISPUTED", "PARTIALLY_REFUNDED"):
                    return finish("ignored", {"reason": "sale_already_" + sr["sale_state"].lower()})
                if sr["sale_state"] == "COMPLETED":
                    return finish("ignored", {"reason": "sale_already_processed"})
            if has_term:
                return finish("ignored", {"reason": "terminal_status_no_reactivation" if ps in ("REFUNDED", "REVERSED", "DISPUTED") else ("terminal_sale_no_reactivation" if has_term_sale else "terminal_event_no_reactivation")})
            if profile.get("last_paypal_revoke_at") and sale_time <= profile["last_paypal_revoke_at"] and (not profile.get("last_paypal_revoke_sub_id") or profile["last_paypal_revoke_sub_id"] == sub_id):
                return finish("ignored", {"reason": "stale_sale_before_revoke"})
            self.sales[sale_id] = {"sale_id": sale_id, "subscription_id": sub_id, "user_id": target_uid, "amount_cents": ints["sale_cents"], "currency": currency, "refunded_cents": 0, "sale_state": "COMPLETED", "sale_time": sale_time}
            profile["is_vip"] = True
            profile["plan_status"] = "ACTIVE"
            profile["paypal_subscription_id"] = sub_id
            profile["last_paid_sale_id"] = sale_id
            profile["last_paid_at"] = sale_time
            # v3.4: NU ștergem last_paypal_revoke_at / last_paypal_revoke_sub_id!
            return finish("granted", {"isVip": True, "planStatus": "ACTIVE"})

        if action == "PENDING_PAYMENT":
            if has_term:
                return finish("ignored", {"reason": "terminal_status_no_reactivation" if ps in ("REFUNDED", "REVERSED", "DISPUTED") else "terminal_sale_no_reactivation"})
            if not same_or_unbound and ps not in ("CANCELLED", "EXPIRED", "SUSPENDED", "PAYMENT_FAILED", "DENIED", "FREE", ""):
                return finish("ignored", {"reason": "different_bound_subscription"})
            profile["is_vip"] = False
            profile["plan_status"] = "PENDING_PAYMENT"
            profile["paypal_subscription_id"] = sub_id
            return finish("pending_payment")

        if action == "REFUND":
            sr = self.sales.get(sale_id) if sale_id else None
            if sr and sr["subscription_id"] != sub_id:
                return finish("ignored", {"reason": "sale_subscription_mismatch"})
            is_new_ref = True
            if refund_id:
                if refund_id in self.refunds:
                    is_new_ref = False
                    if self.refunds[refund_id]["subscription_id"] != sub_id or (sale_id and self.refunds[refund_id]["sale_id"] != sale_id):
                        return finish("ignored", {"reason": "refund_sale_mismatch"})
                else:
                    self.refunds[refund_id] = {"sale_id": sale_id or f"unknown:{event_id}", "subscription_id": sub_id}
            exp_cur = (sr.get("currency") if sr else None) or orig_cur or EXPECTED_CURRENCY
            cur_mis = (exp_cur != EXPECTED_CURRENCY) or (ints["refund_cents"] is not None and currency != exp_cur) or (ints["total_refunded_cents"] is not None and tot_ref_cur != exp_cur)
            eff_orig = ints["original_sale_cents"] if ints["original_sale_cents"] is not None else (sr.get("amount_cents") if sr else None)
            cum = max((sr.get("refunded_cents", 0) if sr else 0) + (ints["refund_cents"] or 0 if is_new_ref else 0), ints["total_refunded_cents"] or 0)
            full = True if (cur_mis or (sr and sr["sale_state"] in ("REFUNDED", "REVERSED", "DISPUTED")) or auth_sale_state == "refunded" or not eff_orig or cum >= eff_orig) else False
            if sale_id:
                self.sales[sale_id] = {"sale_id": sale_id, "subscription_id": sub_id, "user_id": target_uid, "amount_cents": eff_orig, "currency": exp_cur, "refunded_cents": cum, "sale_state": ("REVERSED" if sr and sr["sale_state"] == "REVERSED" else ("REFUNDED" if full else "PARTIALLY_REFUNDED")), "sale_time": sale_time or (sr.get("sale_time") if sr else None)}
            if not full:
                return finish("partial_refund_logged", {"revoked": False, "refundedCents": cum})
            profile["is_vip"] = False
            profile["plan_status"] = "REVERSED" if ps == "REVERSED" else "REFUNDED"
            profile["last_paypal_revoke_at"] = revoke_ts
            profile["last_paypal_revoke_sub_id"] = sub_id
            return finish("revoked", {"isVip": False, "planStatus": profile["plan_status"]})

        if action == "REVOKE":
            profile["is_vip"] = False
            if ps in ("REFUNDED", "REVERSED"):
                new_ps = ps
            elif ps == "DISPUTED" and target_status != "REVERSED":
                new_ps = "DISPUTED"
            else:
                new_ps = target_status
            profile["plan_status"] = new_ps
            profile["last_paypal_revoke_at"] = revoke_ts
            profile["last_paypal_revoke_sub_id"] = sub_id
            return finish("revoked", {"isVip": False, "planStatus": new_ps})

U1 = "11111111-1111-4111-8111-111111111111"
U2 = "22222222-2222-4222-8222-222222222222"
U3 = "33333333-3333-4333-8333-333333333333"
db = SimDB()
db.profiles[U1] = {"id": U1, "is_vip": False, "plan_status": "FREE", "paypal_subscription_id": None}
db.profiles[U2] = {"id": U2, "is_vip": False, "plan_status": "FREE", "paypal_subscription_id": None}
db.profiles[U3] = {"id": U3, "is_vip": False, "plan_status": "FREE", "paypal_subscription_id": None}

# Test scenarios
r = db.apply_webhook({"event_id": "e1", "event_type": "PAYMENT.SALE.COMPLETED", "action": "GRANT", "sale_cents": "abc"})
check("Sim: sale_cents non-numeric -> invalid_payload", r["outcome"] == "invalid_payload" and r.get("field") == "sale_cents")

r = db.apply_webhook({"event_id": "e2", "event_type": "PAYMENT.SALE.COMPLETED", "action": "GRANT", "target_status": "ACTIVE", "subscription_id": "I-1", "sale_id": "S-1", "plan_id": EXPECTED_PLAN_ID, "custom_id": U1, "currency": "EUR", "sale_cents": 19900, "auth_sale_state": "completed", "auth_sub_status": "ACTIVE", "event_time": "2026-06-01T12:00:00Z", "sale_time": "2026-06-01T11:59:00Z"})
check("Sim: GRANT cu 199 EUR respins", r["outcome"] == "ignored" and r["reason"] == "invalid_amount_or_currency")

r = db.apply_webhook({"event_id": "e3", "event_type": "PAYMENT.SALE.COMPLETED", "action": "GRANT", "target_status": "ACTIVE", "subscription_id": "I-1", "sale_id": "S-1", "plan_id": "P-WRONG", "custom_id": U1, "currency": "EUR", "sale_cents": 20000, "auth_sale_state": "completed", "auth_sub_status": "ACTIVE", "event_time": "2026-06-01T12:00:00Z", "sale_time": "2026-06-01T11:59:00Z"})
check("Sim: GRANT cu plan greșit respins", r["outcome"] == "ignored" and r["reason"] == "plan_mismatch")

r = db.apply_webhook({"event_id": "e4", "event_type": "PAYMENT.SALE.COMPLETED", "action": "GRANT", "target_status": "ACTIVE", "subscription_id": "I-1", "sale_id": "S-1", "plan_id": EXPECTED_PLAN_ID, "custom_id": U1, "currency": "EUR", "sale_cents": 20000, "auth_sale_state": "completed", "auth_sub_status": "ACTIVE", "event_time": "2026-06-01T12:00:00Z"})
check("Sim: GRANT fără sale_time respins", r["outcome"] == "ignored" and r["reason"] == "missing_sale_time")

r = db.apply_webhook({"event_id": "e5", "event_type": "PAYMENT.SALE.COMPLETED", "action": "GRANT", "target_status": "ACTIVE", "subscription_id": "I-1", "sale_id": "S-1", "plan_id": EXPECTED_PLAN_ID, "custom_id": U1, "currency": "EUR", "sale_cents": 20000, "auth_sale_state": "completed", "auth_sub_status": "ACTIVE", "event_time": "2026-06-01T12:00:00Z", "sale_time": "2026-06-01T11:59:00Z"})
check("Sim: GRANT valid 200 EUR acordă VIP", r["outcome"] == "granted" and db.profiles[U1]["is_vip"] is True)

r = db.apply_webhook({"event_id": "e5", "event_type": "PAYMENT.SALE.COMPLETED", "action": "GRANT", "target_status": "ACTIVE"})
check("Sim: replay event_id -> duplicate_event", r["outcome"] == "duplicate_event")

r = db.apply_webhook({"event_id": "e6", "event_type": "PAYMENT.SALE.REFUNDED", "action": "REFUND", "target_status": "REFUNDED", "subscription_id": "I-1", "sale_id": "S-1", "refund_id": "R-1", "refund_state": "completed", "plan_id": EXPECTED_PLAN_ID, "currency": "EUR", "refund_cents": 5000, "original_sale_cents": 20000, "original_currency": "EUR", "auth_sale_state": "partially_refunded", "event_time": "2026-06-02T10:00:00Z"})
check("Sim: rambursare parțială 50 EUR păstrează VIP", r["outcome"] == "partial_refund_logged" and db.profiles[U1]["is_vip"] is True)

r = db.apply_webhook({"event_id": "e7", "event_type": "PAYMENT.SALE.REFUNDED", "action": "REFUND", "target_status": "REFUNDED", "subscription_id": "I-1", "sale_id": "S-1", "refund_id": "R-2", "refund_state": "completed", "plan_id": EXPECTED_PLAN_ID, "currency": "EUR", "refund_cents": 15000, "original_sale_cents": 20000, "original_currency": "EUR", "auth_sale_state": "refunded", "event_time": "2026-06-02T12:00:00Z"})
check("Sim: rambursare cumulată 200 EUR revocă VIP -> REFUNDED", r["outcome"] == "revoked" and db.profiles[U1]["is_vip"] is False and db.profiles[U1]["plan_status"] == "REFUNDED")

r = db.apply_webhook({"event_id": "e8", "event_type": "PAYMENT.SALE.COMPLETED", "action": "GRANT", "target_status": "ACTIVE", "subscription_id": "I-1-NEW", "sale_id": "S-1-NEW", "plan_id": EXPECTED_PLAN_ID, "custom_id": U1, "currency": "EUR", "sale_cents": 20000, "auth_sale_state": "completed", "auth_sub_status": "ACTIVE", "event_time": "2026-06-03T12:00:00Z", "sale_time": "2026-06-03T11:59:00Z"})
check("Sim: reactivare GRANT după REFUNDED blocată chiar și pe abonament nou", r["outcome"] == "ignored" and r["reason"] == "terminal_status_no_reactivation" and db.profiles[U1]["is_vip"] is False)

r = db.apply_webhook({"event_id": "e9", "event_type": "BILLING.SUBSCRIPTION.ACTIVATED", "action": "PENDING_PAYMENT", "target_status": "PENDING_PAYMENT", "subscription_id": "I-1-NEW", "plan_id": EXPECTED_PLAN_ID, "custom_id": U1, "auth_sub_status": "ACTIVE", "event_time": "2026-06-03T12:05:00Z"})
check("Sim: reactivare PENDING_PAYMENT după REFUNDED blocată", r["outcome"] == "ignored" and db.profiles[U1]["plan_status"] == "REFUNDED")

r = db.apply_webhook({"event_id": "e10", "event_type": "BILLING.SUBSCRIPTION.CANCELLED", "action": "REVOKE", "target_status": "CANCELLED", "subscription_id": "I-1", "event_time": "2026-06-04T10:00:00Z"})
check("Sim: CANCELLED tardiv nu retrogradează REFUNDED", r["outcome"] == "revoked" and db.profiles[U1]["plan_status"] == "REFUNDED")

r = db.apply_webhook({"event_id": "e11", "event_type": "BILLING.SUBSCRIPTION.CANCELLED", "action": "REVOKE", "target_status": "REVERSED", "subscription_id": "I-1"})
check("Sim: mismatch event_type vs target_status -> invalid_payload", r["outcome"] == "invalid_payload" and r["reason"] == "event_type_target_status_mismatch")

# Out-of-order dispute before GRANT
db.profiles[U2]["paypal_subscription_id"] = "I-2"
db.profiles[U2]["plan_status"] = "PENDING_PAYMENT"
r = db.apply_webhook({"event_id": "e12", "event_type": "CUSTOMER.DISPUTE.CREATED", "action": "DISPUTE_CHARGEBACK", "target_status": "DISPUTED", "disputed_sale_ids": ["S-OOD"], "disputed_sale_subscriptions": {"S-OOD": "I-2"}, "event_time": "2026-06-05T10:00:00Z"})
check("Sim: dispută out-of-order revocă profilul și marchează vânzarea DISPUTED", r["outcome"] == "revoked" and db.profiles[U2]["plan_status"] == "DISPUTED" and db.sales["S-OOD"]["sale_state"] == "DISPUTED")
r = db.apply_webhook({"event_id": "e13", "event_type": "PAYMENT.SALE.COMPLETED", "action": "GRANT", "target_status": "ACTIVE", "subscription_id": "I-2", "sale_id": "S-OOD", "plan_id": EXPECTED_PLAN_ID, "custom_id": U2, "currency": "EUR", "sale_cents": 20000, "auth_sale_state": "completed", "auth_sub_status": "ACTIVE", "event_time": "2026-06-05T10:05:00Z", "sale_time": "2026-06-05T09:59:00Z"})
check("Sim: GRANT ulterior după dispută out-of-order este blocat", r["outcome"] == "ignored" and db.profiles[U2]["is_vip"] is False)

# Stale 404 unmatched -> ignored instead of 422
r = db.apply_webhook({"event_id": "e14", "event_type": "BILLING.SUBSCRIPTION.CANCELLED", "action": "REVOKE", "target_status": "CANCELLED", "subscription_id": "I-GHOST", "is_stale_404": True})
check("Sim: stale 404 neasociat pe REVOKE -> ignored (unmatched_stale_404)", r["outcome"] == "ignored" and r["reason"] == "unmatched_stale_404")

# REVERSED cannot be downgraded by CANCELLED
db.profiles[U3]["paypal_subscription_id"] = "I-3"
db.profiles[U3]["is_vip"] = True
db.profiles[U3]["plan_status"] = "ACTIVE"
r = db.apply_webhook({"event_id": "e15", "event_type": "PAYMENT.SALE.REVERSED", "action": "REVOKE", "target_status": "REVERSED", "subscription_id": "I-3", "sale_id": "S-3", "event_time": "2026-06-06T10:00:00Z"})
check("Sim: REVERSED revocă VIP -> REVERSED", r["outcome"] == "revoked" and db.profiles[U3]["plan_status"] == "REVERSED")
r = db.apply_webhook({"event_id": "e16", "event_type": "BILLING.SUBSCRIPTION.CANCELLED", "action": "REVOKE", "target_status": "CANCELLED", "subscription_id": "I-3", "event_time": "2026-06-06T11:00:00Z"})
check("Sim: CANCELLED nu retrogradează REVERSED", db.profiles[U3]["plan_status"] == "REVERSED" and db.profiles[U3]["is_vip"] is False)

# -----------------------------------------------------------------------------
# 6. Check external CLI tools availability (honestly report SKIPs)
# -----------------------------------------------------------------------------
print("\n=== 6. VERIFICĂRI CU TOOL-URI EXTERNE (DISPONIBILITATE SANDBOX) ===")
for tool_name, label, args in [
    ("psql", "Execuție reală SQL / pg_parse pe PostgreSQL", ["--version"]),
    ("deno", "Verificare tipuri / sintaxă Deno (`deno check`) pentru index.ts", ["--version"]),
    ("tsc", "Compilare TypeScript (`tsc --noEmit`) pentru index.ts", ["--version"]),
    ("node", "Rulare teste JS/TS în Node", ["--version"]),
]:
    path = shutil.which(tool_name)
    if path:
        ver = subprocess.check_output([path] + args, text=True, stderr=subprocess.STDOUT).strip().splitlines()[0]
        print(f"[INFO] {tool_name} disponibil: {ver}")
    else:
        skip(label, f"'{tool_name}' nu este instalat în sandbox")

# Try sqlparse if installed in Python
try:
    import sqlparse
    stmts = sqlparse.parse(sql_text)
    check("sqlparse tokenizare SQL v3.4", len(stmts) > 10, f"{len(stmts)} statement-uri")
except ImportError:
    skip("sqlparse AST/tokenizare SQL", "pachetul Python 'sqlparse' nu este instalat în sandbox")

# Summary
n_pass = sum(1 for s, _, _ in results if s == "PASS")
n_fail = sum(1 for s, _, _ in results if s == "FAIL")
n_skip = sum(1 for s, _, _ in results if s == "SKIP")
print(f"\nREZUMAT: {n_pass} PASS, {n_fail} FAIL, {n_skip} SKIP (total {len(results)})")
if n_fail > 0:
    sys.exit(1)
