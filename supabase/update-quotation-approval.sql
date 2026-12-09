-- Quotation approval checks (2026-12-09), also in schema.sql. Run once in the Supabase SQL Editor. Safe to run again;
-- it changes no quotation that exists.
begin;

-- Who approves, by the GP to two decimals as the admin shows it (centavo rounding made exactly 25% count as over 25%)
create or replace function public.quotation_approvers(margin numeric) returns text[]
language sql immutable as $$
    select case
        when round(margin, 2) < 15 then array['jamesugarte@sjkguahan.com']                                  -- GM
        when round(margin, 2) <= 25 then array['jerusvergara@sjkguahan.com', 'jamesugarte@sjkguahan.com']   -- sales manager, or the GM
        else '{}'::text[]                                                                        -- the Sales Executive
    end
$$;

-- What a quotation needs before it's submitted (2026-12-09): a cost on every line (one without it counted as free, so
-- the GP looked higher and it could skip approval; cost 0 only on a free line), and a discount no more than its total.
-- Runs before quotations_workflow (triggers run in name order), which then works out who approves it.
create or replace function public.quotation_check() returns trigger
language plpgsql as $$
begin
    if exists (select 1 from jsonb_array_elements(new.lines) as l
        where l ->> 'cost_usd' is null
            or ((l ->> 'cost_usd')::numeric <= 0 and coalesce((l ->> 'price_php')::numeric, 0) > 0)) then
        raise exception 'Every line needs its cost before the quotation is submitted';
    end if;
    if new.discount_php > 0 and new.discount_php > new.units * (
        select coalesce(sum(coalesce((l ->> 'price_php')::numeric, 0) * coalesce((l ->> 'qty')::numeric, 1)), 0)
        from jsonb_array_elements(new.lines) as l) then
        raise exception 'The discount is more than the total';
    end if;
    return new;
end $$;

drop trigger if exists quotations_check on public.quotations;
create trigger quotations_check before update on public.quotations
    for each row when (old.status in ('draft', 'returned') and new.status = 'submitted')
    execute function public.quotation_check();

commit;
