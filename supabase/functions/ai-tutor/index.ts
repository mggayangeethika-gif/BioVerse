// Supabase Edge Function starter. Configure AI_PROVIDER_API_KEY as a server-side secret.
// Adapt URL and payload to your chosen AI provider before deployment.
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
const cors = {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return new Response(JSON.stringify({error:"Method not allowed"}), {status:405,headers:{...cors,"Content-Type":"application/json"}});
  const key = Deno.env.get("AI_PROVIDER_API_KEY");
  if (!key) return new Response(JSON.stringify({error:"AI provider secret is not configured"}), {status:503,headers:{...cors,"Content-Type":"application/json"}});
  let body: {question?: string};
  try { body = await req.json(); } catch { return new Response(JSON.stringify({error:"Invalid JSON"}), {status:400,headers:{...cors,"Content-Type":"application/json"}}); }
  const question = (body.question || "").trim();
  if (!question || question.length > 3000) return new Response(JSON.stringify({error:"Question must contain 1–3000 characters"}), {status:400,headers:{...cors,"Content-Type":"application/json"}});
  // TODO: call your selected provider here. Add auth verification, per-user rate limiting,
  // moderation, logging policy and provider-specific response parsing before production use.
  return new Response(JSON.stringify({error:"Provider adapter not configured. Implement the provider call in this function."}), {status:501,headers:{...cors,"Content-Type":"application/json"}});
});
