-- The blessings wall (app/api/blessings). Run once in the Supabase SQL editor.
--
-- Only the site's server touches this table, with the project's secret key (the service_role).
-- RLS is on with no policies and nothing is granted to anon or authenticated, so the publishable
-- key and the public Data API can neither read nor write it.

create table public.blessings (
  id         bigint generated always as identity primary key,
  name       text not null check (char_length(name) between 1 and 60),
  message    text not null check (char_length(message) between 1 and 300),
  -- HMAC of the sender's IP address, keyed by the secret key: enough to rate limit, not to recover the address.
  ip_hash    text not null,
  -- Set to true in the Table Editor to take a blessing off the wall without deleting it.
  hidden     boolean not null default false,
  created_at timestamptz not null default now()
);

comment on table public.blessings is
  'Guest blessings for the wedding site. Read and written only by the site server (service_role); no RLS policies by design.';

-- The wall: newest visible blessings first.
create index blessings_wall_idx on public.blessings (created_at desc) where not hidden;
-- Rate limit: blessings from one address in the last few minutes.
create index blessings_ip_recent_idx on public.blessings (ip_hash, created_at desc);

alter table public.blessings enable row level security;

-- This project's default privileges still grant every new public table to all three API roles,
-- so take those back and give the server only what it uses.
revoke all on table public.blessings from anon, authenticated, service_role;
grant select, insert on table public.blessings to service_role;
