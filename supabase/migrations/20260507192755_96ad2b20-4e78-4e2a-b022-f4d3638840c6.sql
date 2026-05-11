-- Extensions
create extension if not exists pgcrypto;

-- Roles enum (kept separate from profiles/users)
create type public.app_role as enum ('admin', 'moderator', 'user');

-- Timestamp trigger helper
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Roles table (separate, security requirement)
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null default 'user',
  created_at timestamp with time zone not null default now(),
  unique (user_id, role)
);

alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = _user_id
      and role = _role
  );
$$;

-- Multi-tenant core
create table public.workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  owner_id uuid not null references auth.users(id) on delete cascade,
  plan_tier text not null default 'starter',
  trial_ends_at timestamp with time zone not null default (now() + interval '14 days'),
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  avatar_url text,
  company_name text,
  default_workspace_id uuid,
  plan_tier text not null default 'starter',
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);

alter table public.profiles
  add constraint profiles_default_workspace_id_fkey
  foreign key (default_workspace_id)
  references public.workspaces(id)
  on delete set null;

create table public.workspace_members (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null default 'user',
  created_at timestamp with time zone not null default now(),
  unique (workspace_id, user_id)
);

create table public.data_uploads (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  uploaded_by uuid not null references auth.users(id) on delete cascade,
  file_name text not null,
  file_type text not null,
  file_size_bytes bigint,
  storage_path text,
  status text not null default 'processing',
  detected_schema jsonb not null default '{}'::jsonb,
  preview_rows jsonb not null default '[]'::jsonb,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  constraint data_uploads_file_type_check check (file_type in ('xlsx', 'xls', 'csv'))
);

create table public.dashboards (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  upload_id uuid references public.data_uploads(id) on delete set null,
  created_by uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text,
  layout jsonb not null default '{}'::jsonb,
  kpis jsonb not null default '[]'::jsonb,
  charts jsonb not null default '[]'::jsonb,
  insights jsonb not null default '[]'::jsonb,
  is_shared boolean not null default false,
  share_token text unique,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);

create table public.ai_chat_sessions (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  dashboard_id uuid references public.dashboards(id) on delete cascade,
  created_by uuid not null references auth.users(id) on delete cascade,
  title text not null default 'Nova conversa',
  created_at timestamp with time zone not null default now()
);

create table public.ai_chat_messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.ai_chat_sessions(id) on delete cascade,
  role text not null,
  content text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamp with time zone not null default now(),
  constraint ai_chat_messages_role_check check (role in ('user', 'assistant', 'system'))
);

create table public.analytics_events (
  id bigint generated always as identity primary key,
  workspace_id uuid references public.workspaces(id) on delete set null,
  user_id uuid references auth.users(id) on delete set null,
  event_name text not null,
  event_payload jsonb not null default '{}'::jsonb,
  occurred_at timestamp with time zone not null default now()
);

-- Indexes
create index idx_workspace_members_workspace_id on public.workspace_members(workspace_id);
create index idx_workspace_members_user_id on public.workspace_members(user_id);
create index idx_data_uploads_workspace_id on public.data_uploads(workspace_id);
create index idx_dashboards_workspace_id on public.dashboards(workspace_id);
create index idx_ai_chat_sessions_workspace_id on public.ai_chat_sessions(workspace_id);
create index idx_ai_chat_messages_session_id on public.ai_chat_messages(session_id);
create index idx_analytics_events_workspace_id on public.analytics_events(workspace_id);
create index idx_analytics_events_occurred_at on public.analytics_events(occurred_at desc);

-- Auto-updated timestamps
create trigger trg_workspaces_updated_at
before update on public.workspaces
for each row execute function public.set_updated_at();

create trigger trg_profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

create trigger trg_data_uploads_updated_at
before update on public.data_uploads
for each row execute function public.set_updated_at();

create trigger trg_dashboards_updated_at
before update on public.dashboards
for each row execute function public.set_updated_at();

-- New user bootstrap
create or replace function public.handle_new_user_bootstrap()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_workspace_id uuid;
  v_workspace_name text;
  v_workspace_slug text;
begin
  v_workspace_name := coalesce(new.raw_user_meta_data ->> 'company_name', 'Meu workspace');
  v_workspace_slug := lower(replace(v_workspace_name, ' ', '-')) || '-' || substr(new.id::text, 1, 8);

  insert into public.workspaces (name, slug, owner_id)
  values (v_workspace_name, v_workspace_slug, new.id)
  returning id into v_workspace_id;

  insert into public.profiles (id, email, full_name, company_name, default_workspace_id)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    new.raw_user_meta_data ->> 'company_name',
    v_workspace_id
  );

  insert into public.workspace_members (workspace_id, user_id, role)
  values (v_workspace_id, new.id, 'admin');

  insert into public.user_roles (user_id, role)
  values (new.id, 'user')
  on conflict (user_id, role) do nothing;

  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user_bootstrap();

-- RLS
alter table public.workspaces enable row level security;
alter table public.profiles enable row level security;
alter table public.workspace_members enable row level security;
alter table public.data_uploads enable row level security;
alter table public.dashboards enable row level security;
alter table public.ai_chat_sessions enable row level security;
alter table public.ai_chat_messages enable row level security;
alter table public.analytics_events enable row level security;

-- user_roles policies
create policy "Users can view own roles"
on public.user_roles
for select
to authenticated
using (auth.uid() = user_id or public.has_role(auth.uid(), 'admin'));

-- profiles policies
create policy "Users can view own profile"
on public.profiles
for select
to authenticated
using (id = auth.uid() or public.has_role(auth.uid(), 'admin'));

create policy "Users can create own profile"
on public.profiles
for insert
to authenticated
with check (id = auth.uid());

create policy "Users can update own profile"
on public.profiles
for update
to authenticated
using (id = auth.uid())
with check (id = auth.uid());

-- workspaces policies
create policy "Members can view workspaces"
on public.workspaces
for select
to authenticated
using (
  owner_id = auth.uid()
  or exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = workspaces.id
      and wm.user_id = auth.uid()
  )
);

create policy "Users can create owned workspace"
on public.workspaces
for insert
to authenticated
with check (owner_id = auth.uid());

create policy "Workspace owners can update workspace"
on public.workspaces
for update
to authenticated
using (owner_id = auth.uid())
with check (owner_id = auth.uid());

create policy "Workspace owners can delete workspace"
on public.workspaces
for delete
to authenticated
using (owner_id = auth.uid());

-- workspace_members policies
create policy "Members can view workspace members"
on public.workspace_members
for select
to authenticated
using (
  exists (
    select 1
    from public.workspace_members me
    where me.workspace_id = workspace_members.workspace_id
      and me.user_id = auth.uid()
  )
);

create policy "Owners can manage workspace members"
on public.workspace_members
for insert
to authenticated
with check (
  exists (
    select 1
    from public.workspaces w
    where w.id = workspace_members.workspace_id
      and w.owner_id = auth.uid()
  )
);

create policy "Owners can update workspace members"
on public.workspace_members
for update
to authenticated
using (
  exists (
    select 1
    from public.workspaces w
    where w.id = workspace_members.workspace_id
      and w.owner_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.workspaces w
    where w.id = workspace_members.workspace_id
      and w.owner_id = auth.uid()
  )
);

create policy "Owners can delete workspace members"
on public.workspace_members
for delete
to authenticated
using (
  exists (
    select 1
    from public.workspaces w
    where w.id = workspace_members.workspace_id
      and w.owner_id = auth.uid()
  )
);

-- data_uploads policies
create policy "Members can view uploads"
on public.data_uploads
for select
to authenticated
using (
  exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = data_uploads.workspace_id
      and wm.user_id = auth.uid()
  )
);

create policy "Members can create uploads"
on public.data_uploads
for insert
to authenticated
with check (
  uploaded_by = auth.uid()
  and exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = data_uploads.workspace_id
      and wm.user_id = auth.uid()
  )
);

create policy "Members can update uploads"
on public.data_uploads
for update
to authenticated
using (
  exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = data_uploads.workspace_id
      and wm.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = data_uploads.workspace_id
      and wm.user_id = auth.uid()
  )
);

-- dashboards policies
create policy "Members can view dashboards"
on public.dashboards
for select
to authenticated
using (
  exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = dashboards.workspace_id
      and wm.user_id = auth.uid()
  )
  or (is_shared = true and share_token is not null)
);

create policy "Members can create dashboards"
on public.dashboards
for insert
to authenticated
with check (
  created_by = auth.uid()
  and exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = dashboards.workspace_id
      and wm.user_id = auth.uid()
  )
);

create policy "Members can update dashboards"
on public.dashboards
for update
to authenticated
using (
  exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = dashboards.workspace_id
      and wm.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = dashboards.workspace_id
      and wm.user_id = auth.uid()
  )
);

-- ai_chat_sessions policies
create policy "Members can view chat sessions"
on public.ai_chat_sessions
for select
to authenticated
using (
  exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = ai_chat_sessions.workspace_id
      and wm.user_id = auth.uid()
  )
);

create policy "Members can create chat sessions"
on public.ai_chat_sessions
for insert
to authenticated
with check (
  created_by = auth.uid()
  and exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = ai_chat_sessions.workspace_id
      and wm.user_id = auth.uid()
  )
);

-- ai_chat_messages policies
create policy "Members can view chat messages"
on public.ai_chat_messages
for select
to authenticated
using (
  exists (
    select 1
    from public.ai_chat_sessions s
    join public.workspace_members wm on wm.workspace_id = s.workspace_id
    where s.id = ai_chat_messages.session_id
      and wm.user_id = auth.uid()
  )
);

create policy "Members can create chat messages"
on public.ai_chat_messages
for insert
to authenticated
with check (
  exists (
    select 1
    from public.ai_chat_sessions s
    join public.workspace_members wm on wm.workspace_id = s.workspace_id
    where s.id = ai_chat_messages.session_id
      and wm.user_id = auth.uid()
  )
);

-- analytics_events policies
create policy "Workspace admins can view analytics"
on public.analytics_events
for select
to authenticated
using (
  exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = analytics_events.workspace_id
      and wm.user_id = auth.uid()
      and wm.role in ('admin', 'moderator')
  )
  or public.has_role(auth.uid(), 'admin')
);

create policy "Authenticated can create analytics events"
on public.analytics_events
for insert
to authenticated
with check (user_id = auth.uid());

-- Storage for excel uploads
insert into storage.buckets (id, name, public)
values ('excel-uploads', 'excel-uploads', false)
on conflict (id) do nothing;

create policy "Users can upload own excel files"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'excel-uploads'
  and auth.uid()::text = (storage.foldername(name))[1]
);

create policy "Users can view own excel files"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'excel-uploads'
  and auth.uid()::text = (storage.foldername(name))[1]
);

create policy "Users can update own excel files"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'excel-uploads'
  and auth.uid()::text = (storage.foldername(name))[1]
);

create policy "Users can delete own excel files"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'excel-uploads'
  and auth.uid()::text = (storage.foldername(name))[1]
);