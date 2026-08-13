-- Security-advisor finding: claim_lead_for_buyer/release_lead_claim are
-- SECURITY DEFINER and were exposed to anon+authenticated (and PUBLIC, which
-- every role implicitly inherits) via PostgREST RPC by default. These must
-- only be callable by the service role — the routing engine runs server-side
-- with the service-role key — or anyone could manipulate lead routing via a
-- raw REST call to /rest/v1/rpc/claim_lead_for_buyer.
revoke execute on function claim_lead_for_buyer(uuid, uuid, uuid, text) from anon, authenticated, public;
revoke execute on function release_lead_claim(uuid) from anon, authenticated, public;
grant execute on function claim_lead_for_buyer(uuid, uuid, uuid, text) to service_role;
grant execute on function release_lead_claim(uuid) to service_role;
