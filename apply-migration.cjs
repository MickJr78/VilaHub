const { Client } = require('pg');

const client = new Client('postgresql://postgres:562514@db.rijlhglzzupvyzcejeye.supabase.co:5432/postgres');

async function apply() {
  try {
    await client.connect();
    console.log('Connected!');

    await client.query(`
      create type public.municipality_status as enum ('directory', 'preparation', 'active');

      create table public.municipalities (
        id uuid primary key default gen_random_uuid(),
        ibge_code text unique,
        name text not null,
        state_code char(2) not null,
        region text not null,
        status public.municipality_status not null default 'directory',
        created_at timestamptz not null default now(),
        updated_at timestamptz not null default now(),
        constraint municipalities_ibge_code_format check (ibge_code is null or ibge_code ~ '^[0-9]{7}$'),
        constraint municipalities_state_code_format check (state_code ~ '^[A-Z]{2}$'),
        constraint municipalities_name_not_blank check (length(trim(name)) > 0)
      );

      create index municipalities_name_idx on public.municipalities (lower(name));
      create index municipalities_status_idx on public.municipalities (status);

      create table public.profiles (
        user_id uuid primary key references auth.users (id) on delete cascade,
        virtual_id uuid not null unique default gen_random_uuid(),
        display_name text,
        created_at timestamptz not null default now(),
        updated_at timestamptz not null default now(),
        constraint profiles_display_name_length check (display_name is null or char_length(display_name) between 2 and 40)
      );

      create table public.municipality_interests (
        id uuid primary key default gen_random_uuid(),
        user_id uuid not null references auth.users (id) on delete cascade,
        municipality_id uuid not null references public.municipalities (id) on delete cascade,
        created_at timestamptz not null default now(),
        unique (user_id, municipality_id)
      );

      create index municipality_interests_municipality_idx on public.municipality_interests (municipality_id);

      create or replace function public.handle_new_user()
      returns trigger
      language plpgsql
      security definer
      set search_path = ''
      as $$
      begin
        insert into public.profiles (user_id)
        values (new.id)
        on conflict (user_id) do nothing;
        return new;
      end;
      $$;

      create trigger on_auth_user_created
        after insert on auth.users
        for each row execute procedure public.handle_new_user();

      alter table public.municipalities enable row level security;
      alter table public.profiles enable row level security;
      alter table public.municipality_interests enable row level security;

      create policy "Municipalities are readable by everyone"
        on public.municipalities for select
        to anon, authenticated
        using (true);

      create policy "Members can read their own profile"
        on public.profiles for select
        to authenticated
        using ((select auth.uid()) = user_id);

      revoke insert, update, delete on public.profiles from anon, authenticated;
      grant select on public.profiles to authenticated;
      grant update (display_name) on public.profiles to authenticated;
      create policy "Members can update their own display name"
        on public.profiles for update
        to authenticated
        using ((select auth.uid()) = user_id)
        with check ((select auth.uid()) = user_id);

      create policy "Members can read their own municipality interests"
        on public.municipality_interests for select
        to authenticated
        using ((select auth.uid()) = user_id);

      create policy "Members can register interest in inactive municipalities"
        on public.municipality_interests for insert
        to authenticated
        with check (
          (select auth.uid()) = user_id
          and exists (
            select 1
            from public.municipalities m
            where m.id = municipality_id
              and m.status in ('directory', 'preparation')
          )
        );

      revoke update, delete on public.municipality_interests from anon, authenticated;
      grant select, insert on public.municipality_interests to authenticated;

      revoke insert, update, delete on public.municipalities from anon, authenticated;
      grant select on public.municipalities to anon, authenticated;
    `);

    console.log('Migration applied successfully!');
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.end();
  }
}

apply();