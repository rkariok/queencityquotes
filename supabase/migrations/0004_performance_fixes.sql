-- Performance-advisor findings: wrap auth.uid() in (select ...) so the query
-- planner evaluates it once per query instead of re-evaluating per row, and
-- add covering indexes for foreign keys the advisor flagged as unindexed.

drop policy buyers_own_row_select on buyers;
create policy buyers_own_row_select on buyers for select using (auth_user_id = (select auth.uid()));

drop policy buyers_own_row_update on buyers;
create policy buyers_own_row_update on buyers for update
  using (auth_user_id = (select auth.uid())) with check (auth_user_id = (select auth.uid()));

drop policy buyers_own_row_insert on buyers;
create policy buyers_own_row_insert on buyers for insert
  with check (auth_user_id = (select auth.uid()));

drop policy buyer_filters_own_select on buyer_filters;
create policy buyer_filters_own_select on buyer_filters for select
  using (buyer_id in (select id from buyers where auth_user_id = (select auth.uid())));

drop policy buyer_filters_own_insert on buyer_filters;
create policy buyer_filters_own_insert on buyer_filters for insert
  with check (buyer_id in (select id from buyers where auth_user_id = (select auth.uid())));

drop policy buyer_filters_own_update on buyer_filters;
create policy buyer_filters_own_update on buyer_filters for update
  using (buyer_id in (select id from buyers where auth_user_id = (select auth.uid())))
  with check (buyer_id in (select id from buyers where auth_user_id = (select auth.uid())));

create index idx_buyer_filters_min_budget_band on buyer_filters(min_budget_band_id);
create index idx_buyer_filters_trade on buyer_filters(trade_id);
create index idx_disputes_lead on lead_disputes(lead_id);
create index idx_leads_budget_band on leads(budget_band_id);
create index idx_leads_sold_to_buyer on leads(sold_to_buyer_id);
create index idx_trade_pricing_budget_band on trade_pricing(budget_band_id);
