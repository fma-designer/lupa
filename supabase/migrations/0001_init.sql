-- Lupa: accounts, employer job ads, applications and email alerts.
-- Run in the Supabase SQL editor (EU region project) or with `supabase db push`.

create type public.user_role as enum ('candidate', 'employer');
create type public.job_status as enum ('published', 'closed');

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  role public.user_role not null default 'candidate',
  full_name text,
  company_name text,
  locale text not null default 'pt',
  created_at timestamptz not null default now()
);

create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles on delete cascade,
  company_name text not null default '',
  color text,
  title text not null check (char_length(title) between 3 and 120),
  location text not null,
  district text not null,
  remote boolean not null default false,
  category text not null,
  salary_min integer check (salary_min > 0),
  salary_max integer check (salary_max is null or salary_max >= salary_min),
  contract text,
  description text not null check (char_length(description) <= 8000),
  featured boolean not null default false,
  status public.job_status not null default 'published',
  published_at timestamptz not null default now()
);
create index jobs_published_idx on public.jobs (status, published_at desc);

create table public.applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs on delete cascade,
  candidate_id uuid not null references public.profiles on delete cascade,
  created_at timestamptz not null default now(),
  unique (job_id, candidate_id)
);

create table public.alerts (
  id uuid primary key default gen_random_uuid(),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  query text not null default '',
  marketing boolean not null default false,
  confirmed boolean not null default false,
  created_at timestamptz not null default now()
);

-- New auth user -> profile, taking role and names from sign-up metadata.
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, role, full_name, company_name, locale)
  values (
    new.id,
    case when new.raw_user_meta_data->>'role' = 'employer' then 'employer'::public.user_role else 'candidate'::public.user_role end,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'company_name',
    coalesce(new.raw_user_meta_data->>'locale', 'pt')
  );
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Job rows always carry the owner's company name; featured is set only by Lupa staff.
create function public.stamp_job() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  new.company_name := coalesce((select company_name from public.profiles where id = new.owner_id), '');
  if tg_op = 'INSERT' then
    new.featured := false;
    new.status := 'published';
    new.published_at := now();
  else
    new.featured := old.featured;
    new.published_at := old.published_at;
    new.owner_id := old.owner_id;
  end if;
  return new;
end $$;
create trigger jobs_stamp before insert or update on public.jobs
  for each row execute function public.stamp_job();

-- People cannot change their own account type.
create function public.keep_role() returns trigger language plpgsql set search_path = '' as $$
begin
  new.role := old.role;
  return new;
end $$;
create trigger profiles_keep_role before update on public.profiles
  for each row execute function public.keep_role();

alter table public.profiles enable row level security;
alter table public.jobs enable row level security;
alter table public.applications enable row level security;
alter table public.alerts enable row level security;

create policy "own profile read" on public.profiles for select using (auth.uid() = id);
create policy "own profile update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "employers read applicant profiles" on public.profiles for select using (
  exists (select 1 from public.applications a join public.jobs j on j.id = a.job_id where a.candidate_id = profiles.id and j.owner_id = auth.uid())
);

create policy "anyone reads published jobs" on public.jobs for select using (status = 'published' or owner_id = auth.uid());
create policy "employers create jobs" on public.jobs for insert with check (
  owner_id = auth.uid() and exists (select 1 from public.profiles where id = auth.uid() and role = 'employer')
);
create policy "owners update jobs" on public.jobs for update using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "owners delete jobs" on public.jobs for delete using (owner_id = auth.uid());

create policy "candidates apply" on public.applications for insert with check (
  candidate_id = auth.uid() and exists (select 1 from public.jobs where id = job_id and status = 'published')
);
create policy "candidate or job owner reads" on public.applications for select using (
  candidate_id = auth.uid() or exists (select 1 from public.jobs where id = job_id and owner_id = auth.uid())
);

-- Anyone may create an alert; nobody can read alerts through the API (the sender uses the service role).
-- The sender must send a confirmation email first and only mail confirmed alerts (double opt-in).
create policy "anyone creates alert" on public.alerts for insert with check (true);
