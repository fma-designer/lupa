-- Newer Supabase projects do not expose new tables to the API automatically.
-- Grant only what the site needs; row level security still decides which rows.
grant usage on schema public to anon, authenticated;

grant select on public.jobs to anon, authenticated;
grant insert, update, delete on public.jobs to authenticated;

grant select, update on public.profiles to authenticated;

grant select, insert on public.applications to authenticated;

grant insert on public.alerts to anon, authenticated;
