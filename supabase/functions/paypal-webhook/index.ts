import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const PAYPAL_CLIENT_ID = (Deno.env.get("PAYPAL_CLIENT_ID") ?? "").trim();
const PAYPAL_CLIENT_SECRET = (Deno.env.get("PAYPAL_CLIENT_SECRET") ?? "").trim();
const PAYPAL_WEBHOOK_ID = (Deno.env.get("PAYPAL_WEBHOOK_ID") ?? "").trim();
const PAYPAL_API_BASE = (Deno.env.get("PAYPAL_API_BASE") ?? "https://api-m.paypal.com")
  .trim()
  .replace(/\/+$/, "")
  .replace(/\/v1$/, "");

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

async function getPayPalAccessToken(): Promise<string> {
  if (!PAYPAL_CLIENT_ID || !PAYPAL_CLIENT_SECRET) {
    throw new Error("Missing PayPal OAuth credentials");
  }
  const auth = btoa(`${PAYPAL_CLIENT_ID}:${PAYPAL_CLIENT_SECRET}`);
  const res = await fetch(`${PAYPAL_API_BASE}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });
  if (!res.ok) {
    const details = await res.text().catch(() => "");
    throw new Error(`PayPal OAuth failed: ${res.status} ${details}`);
  }
  const data = await res.json();
  return data.access_token;
}

async function verifyPayPalSignature(req: Request, rawBody: string): Promise<boolean> {
  const token = await getPayPalAccessToken();
  const payload = {
    auth_algo: req.headers.get("paypal-auth-algo"),
    cert_url: req.headers.get("paypal-cert-url"),
    transmission_id: req.headers.get("paypal-transmission-id"),
    transmission_sig: req.headers.get("paypal-transmission-sig"),
    transmission_time: req.headers.get("paypal-transmission-time"),
    webhook_id: PAYPAL_WEBHOOK_ID,
    webhook_event: JSON.parse(rawBody),
  };

  const res = await fetch(`${PAYPAL_API_BASE}/v1/notifications/verify-webhook-signature`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) return false;
  const data = await res.json();
  return data.verification_status === "SUCCESS";
}

serve(async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const rawBody = await req.text();

  try {
    const valid = await verifyPayPalSignature(req, rawBody);
    if (!valid) {
      return new Response(JSON.stringify({ error: "Invalid PayPal signature" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    const event = JSON.parse(rawBody);
    const eventType: string = event.event_type ?? "";
    const resource = event.resource ?? {};
    const subscriptionId: string | undefined = resource.id ?? resource.billing_agreement_id;

    if (!subscriptionId) {
      return new Response(JSON.stringify({ ok: true, ignored: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    let isVip: boolean | null = null;
    let planStatus: string | null = null;

    if (eventType === "BILLING.SUBSCRIPTION.ACTIVATED" || eventType === "PAYMENT.SALE.COMPLETED") {
      isVip = true;
      planStatus = "ACTIVE";
    } else if (
      eventType === "BILLING.SUBSCRIPTION.CANCELLED" ||
      eventType === "BILLING.SUBSCRIPTION.SUSPENDED" ||
      eventType === "BILLING.SUBSCRIPTION.EXPIRED"
    ) {
      isVip = false;
      planStatus = eventType.split(".").pop() ?? "INACTIVE";
    }

    if (isVip !== null) {
      const { error } = await supabase
        .from("profiles")
        .update({ is_vip: isVip, plan_status: planStatus })
        .eq("paypal_subscription_id", subscriptionId);

      if (error) {
        console.error("Supabase update error:", error);
        return new Response(JSON.stringify({ error: error.message }), {
          status: 500,
          headers: { "Content-Type": "application/json" },
        });
      }
    }

    return new Response(JSON.stringify({ ok: true, eventType, subscriptionId }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Webhook error:", err);
    return new Response(JSON.stringify({ error: "Webhook processing failed" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
});
