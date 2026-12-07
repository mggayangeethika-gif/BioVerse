-- Optional Supabase starter schema. Apply only after creating your own Supabase project.
create table if not exists public.learning_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  completed_lessons text[] not null default '{}',
  bookmarks text[] not null default '{}',
  xp integer not null default 0 check (xp >= 0),
  updated_at timestamptz not null default now()
);
create table if not exists public.study_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(body) <= 20000),
  created_at timestamptz not null default now()
);
alter table public.learning_progress enable row level security;
alter table public.study_notes enable row level security;
drop policy if exists "Users manage own learning progress" on public.learning_progress;
create policy "Users manage own learning progress" on public.learning_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Users manage own notes" on public.study_notes;
create policy "Users manage own notes" on public.study_notes for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
