-- DRAFT foundation schema for India Arrival. Not yet applied anywhere (planned for Phase 6).
create extension if not exists postgis;

create type content_status as enum ('draft', 'under_review', 'published', 'archived');
create type user_role as enum ('super_admin', 'admin', 'content_editor', 'translator', 'moderator', 'researcher', 'traveller');
create type trip_role as enum ('owner', 'editor', 'viewer');

-- Reference ------------------------------------------------------------------
create table languages (
  code text primary key,
  native_name text not null,
  english_name text not null,
  direction text not null check (direction in ('ltr', 'rtl')),
  is_enabled boolean not null default true
);

create table currencies (
  code char(3) primary key,
  minor_units smallint not null default 2
);

create table exchange_rates (
  id uuid primary key default gen_random_uuid(),
  base char(3) not null references currencies(code),
  quote char(3) not null references currencies(code),
  rate numeric(20, 10) not null check (rate > 0),
  provider text not null,
  observed_at timestamptz not null,
  unique (base, quote, provider, observed_at)
);

create table countries (
  code char(2) primary key,
  name text not null
);

create table states (
  id uuid primary key default gen_random_uuid(),
  country_code char(2) not null references countries(code) on delete restrict,
  slug text not null,
  name text not null,
  is_union_territory boolean not null default false,
  unique (country_code, slug)
);

create table cities (
  id uuid primary key default gen_random_uuid(),
  state_id uuid not null references states(id) on delete restrict,
  slug text not null,
  name text not null,
  location geography(Point, 4326),
  time_zone text not null default 'Asia/Kolkata',
  unique (state_id, slug)
);

-- Content governance -----------------------------------------------------------
create table content_sources (
  id uuid primary key default gen_random_uuid(),
  url text not null,
  organisation text not null,
  is_official boolean not null default false,
  researched_at date not null,
  created_at timestamptz not null default now()
);

create table content_source_links (
  source_id uuid not null references content_sources(id) on delete restrict,
  entity_type text not null,
  entity_id uuid not null,
  primary key (source_id, entity_type, entity_id)
);

create table content_versions (
  id uuid primary key default gen_random_uuid(),
  entity_type text not null,
  entity_id uuid not null,
  version int not null,
  snapshot jsonb not null,
  editor_id uuid,
  created_at timestamptz not null default now(),
  unique (entity_type, entity_id, version)
);

create table destinations (
  id uuid primary key default gen_random_uuid(),
  city_id uuid references cities(id) on delete restrict,
  slug text not null unique,
  name text not null,
  summary text,
  location geography(Point, 4326),
  status content_status not null default 'draft',
  verified_at date,
  next_review_at date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index destinations_location_idx on destinations using gist (location);
create index destinations_status_idx on destinations (status);

-- Users ------------------------------------------------------------------------
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role user_role not null default 'traveller',
  created_at timestamptz not null default now()
);

create table user_preferences (
  user_id uuid primary key references profiles(id) on delete cascade,
  locale text references languages(code),
  currency char(3) references currencies(code),
  women_focused boolean not null default false,
  solo_focused boolean not null default false,
  dietary text[] not null default '{}',
  accessibility text[] not null default '{}',
  updated_at timestamptz not null default now()
);

-- Trips --------------------------------------------------------------------------
create table trips (
  id uuid primary key, -- client-generated so guest trips keep their IDs when migrated
  owner_id uuid not null references profiles(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  start_date date,
  end_date date check (end_date is null or start_date is null or end_date >= start_date),
  budget_minor bigint check (budget_minor is null or budget_minor >= 0),
  budget_currency char(3) references currencies(code),
  version int not null default 1,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table trip_members (
  trip_id uuid not null references trips(id) on delete cascade,
  user_id uuid not null references profiles(id) on delete cascade,
  role trip_role not null,
  primary key (trip_id, user_id)
);

create table trip_days (
  id uuid primary key,
  trip_id uuid not null references trips(id) on delete cascade,
  day_date date,
  position int not null,
  city_id uuid references cities(id) on delete set null,
  version int not null default 1,
  deleted_at timestamptz,
  unique (trip_id, position) deferrable initially deferred
);

create table trip_activities (
  id uuid primary key,
  trip_day_id uuid not null references trip_days(id) on delete cascade,
  title text not null,
  starts_at_local time,
  ends_at_local time,
  time_zone text not null default 'Asia/Kolkata',
  destination_id uuid references destinations(id) on delete set null,
  cost_minor bigint check (cost_minor is null or cost_minor >= 0),
  cost_currency char(3) references currencies(code),
  position int not null,
  completed boolean not null default false,
  version int not null default 1,
  deleted_at timestamptz,
  updated_at timestamptz not null default now()
);
create index trip_activities_day_idx on trip_activities (trip_day_id, position);

-- Audit --------------------------------------------------------------------------
create table audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid,
  action text not null,
  entity_type text not null,
  entity_id text,
  details jsonb,
  created_at timestamptz not null default now()
);

-- Row-level security -------------------------------------------------------------
alter table profiles enable row level security;
alter table user_preferences enable row level security;
alter table trips enable row level security;
alter table trip_members enable row level security;
alter table trip_days enable row level security;
alter table trip_activities enable row level security;
alter table destinations enable row level security;
alter table audit_logs enable row level security;

create policy "own profile" on profiles for all using (id = auth.uid()) with check (id = auth.uid());
create policy "own preferences" on user_preferences for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create function is_trip_member(t uuid, roles trip_role[] default array['owner','editor','viewer']::trip_role[])
returns boolean language sql security definer stable set search_path = public as $$
  select exists (select 1 from trip_members where trip_id = t and user_id = auth.uid() and role = any(roles));
$$;

create policy "members read trips" on trips for select using (is_trip_member(id));
create policy "owner creates trips" on trips for insert with check (owner_id = auth.uid());
create policy "editors update trips" on trips for update using (is_trip_member(id, array['owner','editor']::trip_role[]));
create policy "owner deletes trips" on trips for delete using (owner_id = auth.uid());

create policy "members read membership" on trip_members for select using (is_trip_member(trip_id));
create policy "owner manages membership" on trip_members for all
  using (is_trip_member(trip_id, array['owner']::trip_role[]))
  with check (is_trip_member(trip_id, array['owner']::trip_role[]));

create policy "members read days" on trip_days for select using (is_trip_member(trip_id));
create policy "editors write days" on trip_days for all
  using (is_trip_member(trip_id, array['owner','editor']::trip_role[]))
  with check (is_trip_member(trip_id, array['owner','editor']::trip_role[]));

create policy "members read activities" on trip_activities for select
  using (is_trip_member((select trip_id from trip_days d where d.id = trip_day_id)));
create policy "editors write activities" on trip_activities for all
  using (is_trip_member((select trip_id from trip_days d where d.id = trip_day_id), array['owner','editor']::trip_role[]))
  with check (is_trip_member((select trip_id from trip_days d where d.id = trip_day_id), array['owner','editor']::trip_role[]));

create policy "public reads published destinations" on destinations for select using (status = 'published');
-- audit_logs: no policies → only the service role can read or write.
