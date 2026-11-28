-- ============================================================================
-- LingoUz Supabase Schema: Profiles, User Progress & Live Weekly Leagues
-- ============================================================================

-- 1. PROFILES TABLE
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default 'LingoUz O''quvchisi',
  city text not null default 'Toshkent',
  avatar_emoji text not null default '🦁',
  league_tier text not null default 'gold',
  total_xp integer not null default 0,
  weekly_xp integer not null default 0,
  streak integer not null default 1,
  gems integer not null default 500,
  hearts integer not null default 5,
  last_heart_lost_at timestamptz null,
  is_super boolean not null default false,
  active_course_id text not null default 'en',
  updated_at timestamptz not null default now()
);

-- Index for fast weekly league leaderboards
create index if not exists idx_profiles_league_weekly_xp
  on public.profiles (league_tier, weekly_xp desc);

-- 2. USER PROGRESS TABLE
create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  completed_nodes jsonb not null default '[]'::jsonb,
  claimed_chests jsonb not null default '[]'::jsonb,
  completed_stories jsonb not null default '[]'::jsonb,
  claimed_quests jsonb not null default '[]'::jsonb,
  weak_challenges jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- 3. ROW LEVEL SECURITY (RLS)
alter table public.profiles enable row level security;
alter table public.user_progress enable row level security;

-- Anyone (authenticated or anon) can read leaderboard profiles
drop policy if exists "Public leaderboard profiles are viewable by everyone" on public.profiles;
create policy "Public leaderboard profiles are viewable by everyone"
  on public.profiles
  for select
  using (true);

-- Users can insert their own profile
drop policy if exists "Users can insert their own profile" on public.profiles;
create policy "Users can insert their own profile"
  on public.profiles
  for insert
  with check (auth.uid() = id);

-- Users can update their own profile
drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles
  for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Users can read their own progress
drop policy if exists "Users can view their own progress" on public.user_progress;
create policy "Users can view their own progress"
  on public.user_progress
  for select
  using (auth.uid() = user_id);

-- Users can insert their own progress
drop policy if exists "Users can insert their own progress" on public.user_progress;
create policy "Users can insert their own progress"
  on public.user_progress
  for insert
  with check (auth.uid() = user_id);

-- Users can update their own progress
drop policy if exists "Users can update their own progress" on public.user_progress;
create policy "Users can update their own progress"
  on public.user_progress
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 4. PAYMENT ORDERS TABLE (Click Up, Payme, Uzum Pay, Stripe)
create table if not exists public.payment_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  item_type text not null,
  item_id text not null,
  billing_cycle text,
  provider text not null,
  amount_uzs integer not null,
  status text not null default 'pending',
  external_tx_id text,
  created_at timestamptz not null default now()
);

create index if not exists idx_payment_orders_user_id
  on public.payment_orders (user_id, created_at desc);

alter table public.payment_orders enable row level security;

-- Authenticated users can view their own payment orders
drop policy if exists "Users can view their own payment orders" on public.payment_orders;
create policy "Users can view their own payment orders"
  on public.payment_orders
  for select
  using (auth.uid() = user_id);

