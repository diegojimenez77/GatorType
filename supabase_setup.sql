-- GatorType — Supabase schema + Row Level Security setup
-- Run this in the Supabase SQL Editor (or `supabase db query` / MCP execute_sql).
--
-- Auth model: the app uses Clerk's native Third-Party Auth integration. The
-- Clerk session token is passed to Supabase via the supabase-js `accessToken`
-- callback and verified through Clerk's JWKS (no shared JWT secret / no JWT
-- template — that approach was deprecated April 2025).
--
-- A signed-in user's token carries:
--   * sub  = the Clerk user id  -> matched against typing_stats.user_id
--   * role = 'authenticated'    -> request runs as the `authenticated` role
-- So RLS is keyed off `auth.jwt() ->> 'sub'` and scoped to `authenticated`.
-- The subselect form `(select auth.jwt() ...)` lets Postgres evaluate the claim
-- once per statement instead of once per row (RLS performance best practice).

-- 1. Table -------------------------------------------------------------------
create table if not exists public.typing_stats (
    id          bigint generated always as identity primary key,
    user_id     text        not null,
    wpm         integer     not null,
    accuracy    integer     not null,
    total_chars integer     not null,
    created_at  timestamptz not null default now()
);

create index if not exists typing_stats_user_id_created_at_idx
    on public.typing_stats (user_id, created_at);

-- 2. Enable Row Level Security ----------------------------------------------
alter table public.typing_stats enable row level security;

-- 3. Policies ----------------------------------------------------------------
-- Each policy restricts access to rows whose user_id matches the JWT subject.
drop policy if exists "select own stats" on public.typing_stats;
create policy "select own stats"
    on public.typing_stats
    for select
    to authenticated
    using ( (select auth.jwt() ->> 'sub') = user_id );

drop policy if exists "insert own stats" on public.typing_stats;
create policy "insert own stats"
    on public.typing_stats
    for insert
    to authenticated
    with check ( (select auth.jwt() ->> 'sub') = user_id );

-- (Optional) allow users to delete their own history.
drop policy if exists "delete own stats" on public.typing_stats;
create policy "delete own stats"
    on public.typing_stats
    for delete
    to authenticated
    using ( (select auth.jwt() ->> 'sub') = user_id );

-- NOTE: For Clerk tokens to be accepted, enable the native integration:
--   * Clerk dashboard -> "Connect with Supabase" (adds the `role: authenticated`
--     claim to session tokens).
--   * Supabase dashboard -> Authentication -> Sign In / Providers -> Third-Party
--     Auth -> add Clerk (register your Clerk domain).
-- No Clerk JWT template is required with the native integration.

-- 4. Column constraints (reject invalid / forged values) ---------------------
alter table public.typing_stats drop constraint if exists typing_stats_wpm_range;
alter table public.typing_stats
    add constraint typing_stats_wpm_range check (wpm between 0 and 500);

alter table public.typing_stats drop constraint if exists typing_stats_accuracy_range;
alter table public.typing_stats
    add constraint typing_stats_accuracy_range check (accuracy between 0 and 100);

alter table public.typing_stats drop constraint if exists typing_stats_total_chars_nonneg;
alter table public.typing_stats
    add constraint typing_stats_total_chars_nonneg check (total_chars >= 0);

-- 5. Privileges (defense in depth alongside RLS) -----------------------------
revoke all on public.typing_stats from anon, public;
grant select, insert, delete on public.typing_stats to authenticated;

-- 6. Insert rate limit (max 10 rows per user per minute) ---------------------
create or replace function public.enforce_typing_stats_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
    if (
        select count(*)
        from public.typing_stats
        where user_id = new.user_id
          and created_at > now() - interval '1 minute'
    ) >= 10 then
        raise exception 'typing_stats rate limit exceeded';
    end if;
    return new;
end;
$$;

drop trigger if exists typing_stats_rate_limit on public.typing_stats;
create trigger typing_stats_rate_limit
    before insert on public.typing_stats
    for each row
    execute function public.enforce_typing_stats_rate_limit();
