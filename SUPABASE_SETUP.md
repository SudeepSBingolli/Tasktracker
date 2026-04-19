# Supabase Quick Setup

## 1) Run SQL schema

1. Open Supabase project -> SQL Editor.
2. Paste/run file [supabase.sql](supabase.sql).

## 2) Enable realtime on tasks table

Run this SQL in Supabase SQL Editor:

```sql
alter publication supabase_realtime add table public.tasks;
```

## 3) Get project values

From Supabase -> Project Settings -> API, copy:
- Project URL
- anon public key

## 4) Frontend env values

Use these in your frontend config (later when connecting app to Supabase):
- SUPABASE_URL=<project_url>
- SUPABASE_ANON_KEY=<anon_key>

## 5) Realtime behavior

When app subscribes to `public.tasks`, users will see changes instantly:
- insert task
- update completed (undo supported)
- delete task

## Notes

- Current policies allow all authenticated users to manage tasks.
- For production, tighten policies by team/role.
