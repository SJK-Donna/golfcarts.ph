-- Unique request references (2026-12-19). Run once in the Supabase SQL editor.
-- The pages made up QT-/SRV-/PRT- numbers at random, so two requests could share one. Now the pages ask the database
-- for a free one (new_quote_reference), and a request saved with a taken one gets a free one instead.
-- Existing requests are not changed.

create or replace function public.new_quote_reference(prefix text) returns text
language plpgsql volatile security definer set search_path = public as $$
declare
    candidate text;
begin
    if prefix is null or prefix not in ('QT', 'SRV', 'PRT') then prefix := 'QT'; end if;
    loop
        candidate := prefix || '-' || (100000 + floor(random() * 900000))::int;
        exit when not exists (select 1 from public.quotes where reference = candidate);
    end loop;
    return candidate;
end $$;
revoke execute on function public.new_quote_reference(text) from public;
grant execute on function public.new_quote_reference(text) to anon, authenticated;

create or replace function public.quote_unique_reference() returns trigger
language plpgsql security definer set search_path = public as $$
begin
    -- One request at a time here, so two sent together can't both take the same free reference
    perform pg_advisory_xact_lock(hashtext('quote_reference'));
    if coalesce(new.reference, '') = '' or exists (select 1 from public.quotes where reference = new.reference) then
        new.reference := public.new_quote_reference(split_part(coalesce(new.reference, ''), '-', 1));
    end if;
    return new;
end $$;

drop trigger if exists quotes_unique_reference on public.quotes;
create trigger quotes_unique_reference before insert on public.quotes
    for each row execute function public.quote_unique_reference();

-- Check: a fresh reference, and how many references are already shared (old requests; not changed)
select public.new_quote_reference('QT') as sample,
       (select count(*) from (select reference from public.quotes group by reference having count(*) > 1) d) as shared_references_so_far;
