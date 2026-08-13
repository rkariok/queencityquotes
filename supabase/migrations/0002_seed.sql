-- Seed data: 3 pilot trades, budget bands/pricing (revised per the financial
-- audit — decks/patios raised from the original $110 max to $150-250), and
-- the Charlotte NC exurb-ring served_areas. See lib/domain/trades.ts for the
-- TypeScript mirror of these values.

insert into trades (slug, name, min_budget_cents, priority) values
  ('fencing', 'Fencing', 150000, 0),
  ('decks-patios', 'Decks & Patios', 200000, 1),
  ('flooring', 'Flooring', 80000, 2);

-- Fencing bands
insert into budget_bands (trade_id, band_label, min_value_cents, sort_order)
select id, 'Under $3,000', 0, 0 from trades where slug = 'fencing'
union all
select id, '$3,000–$6,000', 300000, 1 from trades where slug = 'fencing'
union all
select id, '$6,000+', 600000, 2 from trades where slug = 'fencing';

-- Decks & Patios bands
insert into budget_bands (trade_id, band_label, min_value_cents, sort_order)
select id, 'Under $5,000', 0, 0 from trades where slug = 'decks-patios'
union all
select id, '$5,000–$10,000', 500000, 1 from trades where slug = 'decks-patios'
union all
select id, '$10,000+', 1000000, 2 from trades where slug = 'decks-patios';

-- Flooring bands
insert into budget_bands (trade_id, band_label, min_value_cents, sort_order)
select id, 'Under $2,000', 0, 0 from trades where slug = 'flooring'
union all
select id, '$2,000–$5,000', 200000, 1 from trades where slug = 'flooring'
union all
select id, '$5,000+', 500000, 2 from trades where slug = 'flooring';

-- Pricing per trade/band (cents). Fencing $35-90, Decks $60-200, Flooring $30-60.
insert into trade_pricing (trade_id, budget_band_id, price_cents)
select bb.trade_id, bb.id,
  case
    when t.slug = 'fencing' and bb.sort_order = 0 then 3500
    when t.slug = 'fencing' and bb.sort_order = 1 then 5500
    when t.slug = 'fencing' and bb.sort_order = 2 then 9000
    when t.slug = 'decks-patios' and bb.sort_order = 0 then 6000
    when t.slug = 'decks-patios' and bb.sort_order = 1 then 12000
    when t.slug = 'decks-patios' and bb.sort_order = 2 then 20000
    when t.slug = 'flooring' and bb.sort_order = 0 then 3000
    when t.slug = 'flooring' and bb.sort_order = 1 then 4500
    when t.slug = 'flooring' and bb.sort_order = 2 then 6000
  end
from budget_bands bb join trades t on t.id = bb.trade_id;

-- Served areas: Charlotte NC exurb ring (Fort Mill/Concord/Huntersville/Matthews/Waxhaw),
-- same list for all 3 trades. Operator should verify/expand once buyers are onboarded
-- in specific towns — this is a reasonable pilot seed, not a surveyed final list.
insert into served_areas (trade_id, zip)
select t.id, z.zip
from trades t
cross join (values
  ('29708'), ('29715'), ('29707'), -- Fort Mill, SC
  ('28025'), ('28027'), ('28075'), -- Concord, NC
  ('28078'),                       -- Huntersville, NC
  ('28105'), ('28104'),            -- Matthews, NC
  ('28173')                        -- Waxhaw, NC
) as z(zip);
