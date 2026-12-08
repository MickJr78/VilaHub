-- Add updated_at trigger for profiles table
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.handle_updated_at();

-- Also add for municipalities
create trigger municipalities_updated_at
  before update on public.municipalities
  for each row execute procedure public.handle_updated_at();