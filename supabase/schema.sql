create table if not exists public.calculations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  platform text not null,
  input jsonb not null,
  result jsonb not null,
  advice text,
  created_at timestamptz not null default now()
);

create table if not exists public.generations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  type text not null,
  product text,
  input jsonb not null,
  output text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.card_analyses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  platform text not null,
  title text,
  description text,
  features text,
  result jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.competitor_analyses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  platform text not null,
  url text not null,
  result jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.calculations enable row level security;
alter table public.generations enable row level security;
alter table public.card_analyses enable row level security;
alter table public.competitor_analyses enable row level security;

drop policy if exists "Users can read own calculations" on public.calculations;
drop policy if exists "Users can insert own calculations" on public.calculations;
drop policy if exists "Users can delete own calculations" on public.calculations;

create policy "Users can read own calculations"
on public.calculations for select
using (auth.uid() = user_id);

create policy "Users can insert own calculations"
on public.calculations for insert
with check (auth.uid() = user_id);

create policy "Users can delete own calculations"
on public.calculations for delete
using (auth.uid() = user_id);

drop policy if exists "Users can read own generations" on public.generations;
drop policy if exists "Users can insert own generations" on public.generations;
drop policy if exists "Users can delete own generations" on public.generations;

create policy "Users can read own generations"
on public.generations for select
using (auth.uid() = user_id);

create policy "Users can insert own generations"
on public.generations for insert
with check (auth.uid() = user_id);

create policy "Users can delete own generations"
on public.generations for delete
using (auth.uid() = user_id);

drop policy if exists "Users can read own card analyses" on public.card_analyses;
drop policy if exists "Users can insert own card analyses" on public.card_analyses;
drop policy if exists "Users can delete own card analyses" on public.card_analyses;

create policy "Users can read own card analyses"
on public.card_analyses for select
using (auth.uid() = user_id);

create policy "Users can insert own card analyses"
on public.card_analyses for insert
with check (auth.uid() = user_id);

create policy "Users can delete own card analyses"
on public.card_analyses for delete
using (auth.uid() = user_id);

drop policy if exists "Users can read own competitor analyses" on public.competitor_analyses;
drop policy if exists "Users can insert own competitor analyses" on public.competitor_analyses;
drop policy if exists "Users can delete own competitor analyses" on public.competitor_analyses;

create policy "Users can read own competitor analyses"
on public.competitor_analyses for select
using (auth.uid() = user_id);

create policy "Users can insert own competitor analyses"
on public.competitor_analyses for insert
with check (auth.uid() = user_id);

create policy "Users can delete own competitor analyses"
on public.competitor_analyses for delete
using (auth.uid() = user_id);


create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.usage_limits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  month_key text not null,
  ai_requests integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(user_id, month_key)
);

alter table public.profiles enable row level security;
alter table public.usage_limits enable row level security;

drop policy if exists "Users can read own profile" on public.profiles;
drop policy if exists "Users can insert own profile" on public.profiles;
drop policy if exists "Users can update own profile" on public.profiles;

create policy "Users can read own profile"
on public.profiles for select
using (auth.uid() = user_id);

create policy "Users can insert own profile"
on public.profiles for insert
with check (auth.uid() = user_id);

create policy "Users can update own profile"
on public.profiles for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can read own usage" on public.usage_limits;
drop policy if exists "Users can insert own usage" on public.usage_limits;
drop policy if exists "Users can update own usage" on public.usage_limits;

create policy "Users can read own usage"
on public.usage_limits for select
using (auth.uid() = user_id);

create policy "Users can insert own usage"
on public.usage_limits for insert
with check (auth.uid() = user_id);

create policy "Users can update own usage"
on public.usage_limits for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);


alter table public.profiles
add column if not exists pro_expires_at timestamptz;

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  yookassa_payment_id text unique not null,
  user_id uuid references auth.users(id) on delete set null,
  status text not null,
  amount jsonb,
  event text,
  raw jsonb,
  created_at timestamptz not null default now()
);

alter table public.payments enable row level security;

drop policy if exists "Users can read own payments" on public.payments;

create policy "Users can read own payments"
on public.payments for select
using (auth.uid() = user_id);


create table if not exists public.photo_analyses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  image_url text,
  result jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.photo_analyses enable row level security;

drop policy if exists "Users can read own photo analyses" on public.photo_analyses;
drop policy if exists "Users can insert own photo analyses" on public.photo_analyses;
drop policy if exists "Users can delete own photo analyses" on public.photo_analyses;

create policy "Users can read own photo analyses"
on public.photo_analyses for select
using (auth.uid() = user_id);

create policy "Users can insert own photo analyses"
on public.photo_analyses for insert
with check (auth.uid() = user_id);

create policy "Users can delete own photo analyses"
on public.photo_analyses for delete
using (auth.uid() = user_id);


create table if not exists public.tracked_products (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  platform text not null,
  url text not null,
  title text,
  last_price numeric,
  last_rating numeric,
  last_reviews integer,
  last_snapshot_at timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.scraper_jobs (
  id uuid primary key default gen_random_uuid(),
  type text not null,
  payload jsonb not null,
  status text not null default 'queued',
  attempts integer not null default 0,
  error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.scraper_snapshots (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.tracked_products(id) on delete cascade,
  platform text,
  url text not null,
  title text,
  price numeric,
  rating numeric,
  reviews integer,
  description text,
  characteristics jsonb,
  images jsonb,
  raw jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.tracking_alerts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid references public.tracked_products(id) on delete cascade,
  type text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.admin_audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_user_id uuid references auth.users(id) on delete set null,
  action text not null,
  payload jsonb,
  created_at timestamptz not null default now()
);

alter table public.tracked_products enable row level security;
alter table public.scraper_snapshots enable row level security;
alter table public.tracking_alerts enable row level security;
alter table public.admin_audit_logs enable row level security;

drop policy if exists "Users can read own tracked products" on public.tracked_products;
drop policy if exists "Users can insert own tracked products" on public.tracked_products;
drop policy if exists "Users can update own tracked products" on public.tracked_products;
drop policy if exists "Users can delete own tracked products" on public.tracked_products;

create policy "Users can read own tracked products"
on public.tracked_products for select
using (auth.uid() = user_id);

create policy "Users can insert own tracked products"
on public.tracked_products for insert
with check (auth.uid() = user_id);

create policy "Users can update own tracked products"
on public.tracked_products for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users can delete own tracked products"
on public.tracked_products for delete
using (auth.uid() = user_id);

drop policy if exists "Users can read own snapshots" on public.scraper_snapshots;

create policy "Users can read own snapshots"
on public.scraper_snapshots for select
using (
  exists (
    select 1 from public.tracked_products
    where tracked_products.id = scraper_snapshots.product_id
    and tracked_products.user_id = auth.uid()
  )
);

drop policy if exists "Users can read own alerts" on public.tracking_alerts;
drop policy if exists "Users can update own alerts" on public.tracking_alerts;

create policy "Users can read own alerts"
on public.tracking_alerts for select
using (auth.uid() = user_id);

create policy "Users can update own alerts"
on public.tracking_alerts for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);


alter table public.profiles
add column if not exists plan text not null default 'free';

alter table public.profiles
add column if not exists team_id uuid;

alter table public.profiles
add column if not exists stripe_customer_id text;

create table if not exists public.teams (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  owner_user_id uuid references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  team_id uuid references public.teams(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  role text not null default 'member',
  created_at timestamptz not null default now()
);

alter table public.teams enable row level security;
alter table public.team_members enable row level security;


create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  title text not null,
  platform text,
  product_url text,
  preview_image text,
  seller_score integer,
  result jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.projects enable row level security;

drop policy if exists "Users can read own projects" on public.projects;
drop policy if exists "Users can insert own projects" on public.projects;
drop policy if exists "Users can update own projects" on public.projects;
drop policy if exists "Users can delete own projects" on public.projects;

create policy "Users can read own projects"
on public.projects for select
using (auth.uid() = user_id);

create policy "Users can insert own projects"
on public.projects for insert
with check (auth.uid() = user_id);

create policy "Users can update own projects"
on public.projects for update
using (auth.uid() = user_id);

create policy "Users can delete own projects"
on public.projects for delete
using (auth.uid() = user_id);


create table if not exists public.ai_usage (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  action_type text not null,
  action_cost integer not null default 1,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.ai_usage enable row level security;

drop policy if exists "Users can read own ai usage" on public.ai_usage;
drop policy if exists "Service role can insert ai usage" on public.ai_usage;

create policy "Users can read own ai usage"
on public.ai_usage for select
using (auth.uid() = user_id);

create policy "Service role can insert ai usage"
on public.ai_usage for insert
with check (true);

create index if not exists ai_usage_user_created_idx
on public.ai_usage (user_id, created_at desc);

create index if not exists ai_usage_action_type_idx
on public.ai_usage (action_type);


create table if not exists public.marketplace_snapshots (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  platform text not null,
  product_id text,
  product_url text not null,
  title text,
  price numeric,
  rating numeric,
  reviews_count integer,
  image_url text,
  data jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.marketplace_snapshots enable row level security;

drop policy if exists "Users can read own marketplace snapshots" on public.marketplace_snapshots;
drop policy if exists "Users can insert own marketplace snapshots" on public.marketplace_snapshots;

create policy "Users can read own marketplace snapshots"
on public.marketplace_snapshots for select
using (auth.uid() = user_id);

create policy "Users can insert own marketplace snapshots"
on public.marketplace_snapshots for insert
with check (auth.uid() = user_id);

create index if not exists marketplace_snapshots_user_created_idx
on public.marketplace_snapshots (user_id, created_at desc);

create index if not exists marketplace_snapshots_product_idx
on public.marketplace_snapshots (platform, product_id);


create table if not exists public.tracked_competitors (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  platform text not null,
  product_url text not null,
  product_id text,
  title text,
  image_url text,
  last_price numeric,
  last_rating numeric,
  last_reviews_count integer,
  last_checked_at timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.competitor_snapshots (
  id uuid primary key default gen_random_uuid(),
  competitor_id uuid references public.tracked_competitors(id) on delete cascade,
  price numeric,
  rating numeric,
  reviews_count integer,
  title text,
  image_url text,
  data jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.competitor_changes (
  id uuid primary key default gen_random_uuid(),
  competitor_id uuid references public.tracked_competitors(id) on delete cascade,
  change_type text,
  summary text,
  old_value text,
  new_value text,
  created_at timestamptz not null default now()
);

alter table public.tracked_competitors enable row level security;
alter table public.competitor_snapshots enable row level security;
alter table public.competitor_changes enable row level security;

drop policy if exists "Users can read own tracked competitors" on public.tracked_competitors;
drop policy if exists "Users can insert own tracked competitors" on public.tracked_competitors;
drop policy if exists "Users can update own tracked competitors" on public.tracked_competitors;

create policy "Users can read own tracked competitors"
on public.tracked_competitors for select
using (auth.uid() = user_id);

create policy "Users can insert own tracked competitors"
on public.tracked_competitors for insert
with check (auth.uid() = user_id);

create policy "Users can update own tracked competitors"
on public.tracked_competitors for update
using (auth.uid() = user_id);

drop policy if exists "Users can read own competitor snapshots" on public.competitor_snapshots;
create policy "Users can read own competitor snapshots"
on public.competitor_snapshots for select
using (
  exists (
    select 1 from public.tracked_competitors tc
    where tc.id = competitor_snapshots.competitor_id
    and tc.user_id = auth.uid()
  )
);

drop policy if exists "Users can read own competitor changes" on public.competitor_changes;
create policy "Users can read own competitor changes"
on public.competitor_changes for select
using (
  exists (
    select 1 from public.tracked_competitors tc
    where tc.id = competitor_changes.competitor_id
    and tc.user_id = auth.uid()
  )
);

create index if not exists tracked_competitors_user_idx
on public.tracked_competitors (user_id, created_at desc);

create index if not exists competitor_snapshots_competitor_idx
on public.competitor_snapshots (competitor_id, created_at desc);

create index if not exists competitor_changes_competitor_idx
on public.competitor_changes (competitor_id, created_at desc);


create table if not exists public.alerts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  type text not null,
  title text not null,
  message text not null,
  severity text not null default 'info',
  is_read boolean not null default false,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.alerts enable row level security;

drop policy if exists "Users can read own alerts" on public.alerts;
drop policy if exists "Users can update own alerts" on public.alerts;
drop policy if exists "Users can delete own alerts" on public.alerts;

create policy "Users can read own alerts"
on public.alerts for select
using (auth.uid() = user_id);

create policy "Users can update own alerts"
on public.alerts for update
using (auth.uid() = user_id);

create policy "Users can delete own alerts"
on public.alerts for delete
using (auth.uid() = user_id);

create index if not exists alerts_user_created_idx
on public.alerts (user_id, created_at desc);

create index if not exists alerts_user_read_idx
on public.alerts (user_id, is_read);


create table if not exists public.error_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  type text,
  route text,
  message text,
  stack text,
  severity text not null default 'warning',
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists error_logs_created_idx
on public.error_logs (created_at desc);

create table if not exists public.ai_cost_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  model text,
  feature text,
  prompt_tokens integer default 0,
  completion_tokens integer default 0,
  total_tokens integer default 0,
  estimated_cost numeric default 0,
  created_at timestamptz not null default now()
);

create index if not exists ai_cost_logs_created_idx
on public.ai_cost_logs (created_at desc);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  provider text default 'yookassa',
  customer_id text,
  subscription_id text,
  plan text,
  status text,
  current_period_end timestamptz,
  created_at timestamptz not null default now()
);



create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete cascade,
  name text not null,
  slug text unique,
  plan text default 'team',
  created_at timestamptz not null default now()
);

create table if not exists public.workspace_members (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid references public.workspaces(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  role text not null default 'viewer',
  created_at timestamptz not null default now()
);

create table if not exists public.workspace_invites (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid references public.workspaces(id) on delete cascade,
  email text not null,
  role text not null default 'viewer',
  invite_token text,
  accepted boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.workspace_activity (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid references public.workspaces(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  action text,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.workspace_comments (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid references public.workspaces(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  entity_type text,
  entity_id text,
  content text,
  created_at timestamptz not null default now()
);

create index if not exists workspace_members_workspace_idx
on public.workspace_members (workspace_id);

create index if not exists workspace_activity_workspace_idx
on public.workspace_activity (workspace_id, created_at desc);

create index if not exists workspace_comments_workspace_idx
on public.workspace_comments (workspace_id, created_at desc);
