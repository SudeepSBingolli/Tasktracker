-- Supabase schema for realtime task dashboard
-- Run this in Supabase SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text unique,
  role text not null default 'member',
  created_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  owner_name text not null,
  objective text,
  expected_output text,
  completion_criteria text,
  completed boolean not null default false,
  status text generated always as (case when completed then 'completed' else 'pending' end) stored,
  created_by uuid references auth.users(id) on delete set null,
  assigned_member_id uuid references public.team_members(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.task_activity (
  id bigint generated always as identity primary key,
  task_id uuid references public.tasks(id) on delete set null,
  action text not null,
  actor_user_id uuid references auth.users(id) on delete set null,
  payload jsonb,
  created_at timestamptz not null default now()
);

-- Keep script rerunnable for already-created tables.
alter table public.task_activity
  alter column task_id drop not null;

do $$
begin
  if exists (
    select 1
    from information_schema.table_constraints
    where table_schema = 'public'
      and table_name = 'task_activity'
      and constraint_name = 'task_activity_task_id_fkey'
  ) then
    alter table public.task_activity
      drop constraint task_activity_task_id_fkey;
  end if;
end;
$$;

alter table public.task_activity
  add constraint task_activity_task_id_fkey
  foreign key (task_id) references public.tasks(id) on delete set null;

create index if not exists idx_tasks_completed on public.tasks(completed);
create index if not exists idx_tasks_created_at on public.tasks(created_at desc);
create index if not exists idx_task_activity_task_id on public.task_activity(task_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_tasks_set_updated_at on public.tasks;
create trigger trg_tasks_set_updated_at
before update on public.tasks
for each row
execute function public.set_updated_at();

create or replace function public.log_task_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    insert into public.task_activity(task_id, action, actor_user_id, payload)
    values (new.id, 'created', auth.uid(), jsonb_build_object('title', new.title, 'owner_name', new.owner_name));
    return new;
  elsif tg_op = 'UPDATE' then
    insert into public.task_activity(task_id, action, actor_user_id, payload)
    values (
      new.id,
      case when old.completed is distinct from new.completed and new.completed then 'completed'
           when old.completed is distinct from new.completed and not new.completed then 'reopened'
           else 'updated'
      end,
      auth.uid(),
      jsonb_build_object('old', to_jsonb(old), 'new', to_jsonb(new))
    );
    return new;
  elsif tg_op = 'DELETE' then
    insert into public.task_activity(task_id, action, actor_user_id, payload)
    values (null, 'deleted', auth.uid(), jsonb_build_object('deleted_task_id', old.id, 'old', to_jsonb(old)));
    return old;
  end if;
  return null;
end;
$$;

drop trigger if exists trg_log_task_change on public.tasks;
create trigger trg_log_task_change
after insert or update on public.tasks
for each row
execute function public.log_task_change();

drop trigger if exists trg_log_task_delete on public.tasks;
create trigger trg_log_task_delete
before delete on public.tasks
for each row
execute function public.log_task_change();

alter table public.tasks enable row level security;
alter table public.task_activity enable row level security;
alter table public.team_members enable row level security;

-- Authenticated users can read/write tasks.
drop policy if exists tasks_select_authenticated on public.tasks;
create policy tasks_select_authenticated on public.tasks
for select to anon, authenticated
using (true);

drop policy if exists tasks_insert_authenticated on public.tasks;
create policy tasks_insert_authenticated on public.tasks
for insert to anon, authenticated
with check (true);

drop policy if exists tasks_update_authenticated on public.tasks;
create policy tasks_update_authenticated on public.tasks
for update to anon, authenticated
using (true)
with check (true);

drop policy if exists tasks_delete_authenticated on public.tasks;
create policy tasks_delete_authenticated on public.tasks
for delete to anon, authenticated
using (true);

-- Activity is readable to authenticated users.
drop policy if exists task_activity_select_authenticated on public.task_activity;
create policy task_activity_select_authenticated on public.task_activity
for select to anon, authenticated
using (true);

drop policy if exists task_activity_insert_authenticated on public.task_activity;
create policy task_activity_insert_authenticated on public.task_activity
for insert to anon, authenticated
with check (true);

-- Team member profiles readable and editable by authenticated users.
drop policy if exists team_members_select_authenticated on public.team_members;
create policy team_members_select_authenticated on public.team_members
for select to anon, authenticated
using (true);

drop policy if exists team_members_insert_authenticated on public.team_members;
create policy team_members_insert_authenticated on public.team_members
for insert to anon, authenticated
with check (true);

drop policy if exists team_members_update_authenticated on public.team_members;
create policy team_members_update_authenticated on public.team_members
for update to anon, authenticated
using (true)
with check (true);

-- Optional: seed one admin-like team member record
insert into public.team_members(full_name, email, role)
values ('Admin', 'admin@example.com', 'admin')
on conflict (email) do nothing;
