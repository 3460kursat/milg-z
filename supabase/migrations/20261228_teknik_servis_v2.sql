-- MILGOZ Teknik Servis V2
-- Idempotent / additive migration. Existing rows and tables are preserved.
begin;

-- 1) Existing BIGINT primary keys currently have no defaults.
create sequence if not exists public.firmalar_id_seq;
create sequence if not exists public.cihazlar_id_seq;
create sequence if not exists public.ziyaretler_id_seq;
create sequence if not exists public.teklifler_id_seq;

alter table public.firmalar alter column id set default nextval('public.firmalar_id_seq');
alter table public.cihazlar alter column id set default nextval('public.cihazlar_id_seq');
alter table public.ziyaretler alter column id set default nextval('public.ziyaretler_id_seq');
alter table public.teklifler alter column id set default nextval('public.teklifler_id_seq');

select setval('public.firmalar_id_seq', greatest(coalesce((select max(id) from public.firmalar),0)+1,1), false);
select setval('public.cihazlar_id_seq', greatest(coalesce((select max(id) from public.cihazlar),0)+1,1), false);
select setval('public.ziyaretler_id_seq', greatest(coalesce((select max(id) from public.ziyaretler),0)+1,1), false);
select setval('public.teklifler_id_seq', greatest(coalesce((select max(id) from public.teklifler),0)+1,1), false);

alter sequence public.firmalar_id_seq owned by public.firmalar.id;
alter sequence public.cihazlar_id_seq owned by public.cihazlar.id;
alter sequence public.ziyaretler_id_seq owned by public.ziyaretler.id;
alter sequence public.teklifler_id_seq owned by public.teklifler.id;

-- 2) Additive service-management fields. Legacy rows remain valid.
alter table public.firmalar
  add column if not exists created_at timestamptz not null default now(),
  add column if not exists updated_at timestamptz not null default now(),
  add column if not exists notlar text;

alter table public.cihazlar
  add column if not exists durum text not null default 'aktif',
  add column if not exists aciklama text,
  add column if not exists created_at timestamptz not null default now(),
  add column if not exists updated_at timestamptz not null default now();

alter table public.ziyaretler
  add column if not exists cihaz_id bigint references public.cihazlar(id) on delete set null,
  add column if not exists ariza text,
  add column if not exists cozum text,
  add column if not exists kontrol_listesi jsonb not null default '[]'::jsonb,
  add column if not exists fotograflar jsonb not null default '[]'::jsonb,
  add column if not exists teknisyen_imza text,
  add column if not exists durum text not null default 'tamamlandi',
  add column if not exists created_by uuid references auth.users(id) on delete set null,
  add column if not exists created_at timestamptz not null default now(),
  add column if not exists updated_at timestamptz not null default now();

alter table public.teklifler
  add column if not exists updated_at timestamptz not null default now(),
  add column if not exists assigned_to uuid references auth.users(id) on delete set null;

do $$
begin
  if not exists (select 1 from pg_constraint where conname='cihazlar_durum_check' and conrelid='public.cihazlar'::regclass) then
    alter table public.cihazlar add constraint cihazlar_durum_check check (durum in ('aktif','pasif','arizali','serviste')) not valid;
  end if;
  if not exists (select 1 from pg_constraint where conname='ziyaretler_durum_check' and conrelid='public.ziyaretler'::regclass) then
    alter table public.ziyaretler add constraint ziyaretler_durum_check check (durum in ('taslak','planlandi','devam_ediyor','tamamlandi','iptal')) not valid;
  end if;
end $$;

create index if not exists idx_cihazlar_firma_id on public.cihazlar(firma_id);
create index if not exists idx_ziyaretler_firma_tarih on public.ziyaretler(firma_id, tarih desc);
create index if not exists idx_ziyaretler_cihaz_tarih on public.ziyaretler(cihaz_id, tarih desc);
create index if not exists idx_teklifler_created_at on public.teklifler(created_at desc);

-- 3) Roles. Existing admins are promoted automatically; no user is removed.
create table if not exists public.admin_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('yonetici','servis_yoneticisi','teknisyen','goruntuleyici')),
  assigned_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

insert into public.admin_roles(user_id, role)
select user_id, 'yonetici' from public.admins
on conflict (user_id) do update set role='yonetici';

create or replace function public.has_role(allowed_roles text[])
returns boolean
language sql
stable
security definer
set search_path = public, auth, pg_temp
as $$
  select public.is_admin()
    or exists (
      select 1 from public.admin_roles ar
      where ar.user_id = auth.uid()
        and ar.role = any(allowed_roles)
    );
$$;

alter table public.admin_roles enable row level security;
drop policy if exists admin_roles_read_self on public.admin_roles;
create policy admin_roles_read_self on public.admin_roles
for select to authenticated
using (user_id = auth.uid() or public.is_admin());
drop policy if exists admin_roles_admin_manage on public.admin_roles;
create policy admin_roles_admin_manage on public.admin_roles
for all to authenticated
using (public.is_admin())
with check (public.is_admin());

-- admins is intentionally private; a user can see only their own membership.
drop policy if exists admins_read_self on public.admins;
create policy admins_read_self on public.admins
for select to authenticated
using (user_id = auth.uid() or public.is_admin());

-- 4) Role-based access is additive to the existing admin_all policies.
drop policy if exists firmalar_service_read on public.firmalar;
create policy firmalar_service_read on public.firmalar
for select to authenticated
using (public.has_role(array['servis_yoneticisi','teknisyen','goruntuleyici']));
drop policy if exists firmalar_service_write on public.firmalar;
create policy firmalar_service_write on public.firmalar
for insert to authenticated
with check (public.has_role(array['servis_yoneticisi']));
drop policy if exists firmalar_service_update on public.firmalar;
create policy firmalar_service_update on public.firmalar
for update to authenticated
using (public.has_role(array['servis_yoneticisi']))
with check (public.has_role(array['servis_yoneticisi']));

drop policy if exists cihazlar_service_read on public.cihazlar;
create policy cihazlar_service_read on public.cihazlar
for select to authenticated
using (public.has_role(array['servis_yoneticisi','teknisyen','goruntuleyici']));
drop policy if exists cihazlar_service_write on public.cihazlar;
create policy cihazlar_service_write on public.cihazlar
for insert to authenticated
with check (public.has_role(array['servis_yoneticisi']));
drop policy if exists cihazlar_service_update on public.cihazlar;
create policy cihazlar_service_update on public.cihazlar
for update to authenticated
using (public.has_role(array['servis_yoneticisi']))
with check (public.has_role(array['servis_yoneticisi']));

drop policy if exists ziyaretler_service_read on public.ziyaretler;
create policy ziyaretler_service_read on public.ziyaretler
for select to authenticated
using (public.has_role(array['servis_yoneticisi','teknisyen','goruntuleyici']));
drop policy if exists ziyaretler_service_insert on public.ziyaretler;
create policy ziyaretler_service_insert on public.ziyaretler
for insert to authenticated
with check (public.has_role(array['servis_yoneticisi','teknisyen']));
drop policy if exists ziyaretler_service_update on public.ziyaretler;
create policy ziyaretler_service_update on public.ziyaretler
for update to authenticated
using (public.has_role(array['servis_yoneticisi','teknisyen']))
with check (public.has_role(array['servis_yoneticisi','teknisyen']));
drop policy if exists ziyaretler_service_delete on public.ziyaretler;
create policy ziyaretler_service_delete on public.ziyaretler
for delete to authenticated
using (public.has_role(array['servis_yoneticisi']));

drop policy if exists teklifler_service_read on public.teklifler;
create policy teklifler_service_read on public.teklifler
for select to authenticated
using (public.has_role(array['servis_yoneticisi']));
drop policy if exists teklifler_service_update on public.teklifler;
create policy teklifler_service_update on public.teklifler
for update to authenticated
using (public.has_role(array['servis_yoneticisi']))
with check (public.has_role(array['servis_yoneticisi']));

-- 5) Immutable signed service reports: a signed visit cannot be edited or deleted.
create or replace function public.guard_signed_visit()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if tg_op = 'UPDATE' and coalesce(old.imza,'') <> '' then
    raise exception 'İmzalanmış servis formu kilitlidir. Yeni bir düzeltme ziyareti oluşturun.';
  end if;
  if tg_op = 'DELETE' and coalesce(old.imza,'') <> '' then
    raise exception 'İmzalanmış servis formu silinemez.';
  end if;
  if tg_op <> 'DELETE' and new.cihaz_id is not null and not exists (
    select 1 from public.cihazlar c where c.id = new.cihaz_id and c.firma_id = new.firma_id
  ) then
    raise exception 'Seçilen cihaz bu firmaya ait değil.';
  end if;
  if tg_op = 'INSERT' and new.durum = 'tamamlandi'
     and (coalesce(new.imza,'') = '' or coalesce(new.teknisyen_imza,'') = '') then
    raise exception 'Tamamlanan servis formunda müşteri ve teknisyen imzaları zorunludur.';
  end if;
  if tg_op = 'UPDATE' and new.durum = 'tamamlandi'
     and (coalesce(new.imza,'') = '' or coalesce(new.teknisyen_imza,'') = '') then
    raise exception 'Tamamlanan servis formunda müşteri ve teknisyen imzaları zorunludur.';
  end if;
  if tg_op = 'DELETE' then return old; end if;
  return new;
end;
$$;

drop trigger if exists trg_guard_signed_visit on public.ziyaretler;
create trigger trg_guard_signed_visit
before insert or update or delete on public.ziyaretler
for each row execute function public.guard_signed_visit();

-- 6) Audit trail.
create table if not exists public.audit_log (
  id bigint generated by default as identity primary key,
  actor_id uuid,
  table_name text not null,
  record_id text,
  action text not null,
  old_data jsonb,
  new_data jsonb,
  created_at timestamptz not null default now()
);
alter table public.audit_log enable row level security;
drop policy if exists audit_log_admin_read on public.audit_log;
create policy audit_log_admin_read on public.audit_log
for select to authenticated
using (public.has_role(array['servis_yoneticisi']));

create or replace function public.write_audit_log()
returns trigger
language plpgsql
security definer
set search_path = public, auth, pg_temp
as $$
declare
  old_json jsonb;
  new_json jsonb;
  row_id text;
begin
  if tg_op <> 'INSERT' then old_json := to_jsonb(old); end if;
  if tg_op <> 'DELETE' then new_json := to_jsonb(new); end if;
  row_id := coalesce(new_json->>'id', old_json->>'id', new_json->>'user_id', old_json->>'user_id');
  insert into public.audit_log(actor_id,table_name,record_id,action,old_data,new_data)
  values(auth.uid(),tg_table_name,row_id,tg_op,old_json,new_json);
  if tg_op = 'DELETE' then return old; end if;
  return new;
end;
$;

do $
declare t text;
begin
  foreach t in array array['firmalar','cihazlar','ziyaretler','teklifler','products'] loop
    execute format('drop trigger if exists trg_audit_%I on public.%I',t,t);
    execute format('create trigger trg_audit_%I after insert or update or delete on public.%I for each row execute function public.write_audit_log()',t,t);
  end loop;
end $$;

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end;
$$;
drop trigger if exists trg_firmalar_updated on public.firmalar;
create trigger trg_firmalar_updated before update on public.firmalar for each row execute function public.touch_updated_at();
drop trigger if exists trg_cihazlar_updated on public.cihazlar;
create trigger trg_cihazlar_updated before update on public.cihazlar for each row execute function public.touch_updated_at();
drop trigger if exists trg_ziyaretler_updated on public.ziyaretler;
create trigger trg_ziyaretler_updated before update on public.ziyaretler for each row execute function public.touch_updated_at();
drop trigger if exists trg_teklifler_updated on public.teklifler;
create trigger trg_teklifler_updated before update on public.teklifler for each row execute function public.touch_updated_at();

-- 7) Private storage bucket for service photos.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('servis-fotograflari','servis-fotograflari',false,5242880,array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public=false, file_size_limit=5242880,
  allowed_mime_types=array['image/jpeg','image/png','image/webp'];

drop policy if exists servis_fotolari_read on storage.objects;
create policy servis_fotolari_read on storage.objects
for select to authenticated
using (bucket_id='servis-fotograflari' and public.has_role(array['servis_yoneticisi','teknisyen','goruntuleyici']));
drop policy if exists servis_fotolari_upload on storage.objects;
create policy servis_fotolari_upload on storage.objects
for insert to authenticated
with check (bucket_id='servis-fotograflari' and public.has_role(array['servis_yoneticisi','teknisyen']));
drop policy if exists servis_fotolari_update on storage.objects;
create policy servis_fotolari_update on storage.objects
for update to authenticated
using (bucket_id='servis-fotograflari' and public.has_role(array['servis_yoneticisi','teknisyen']))
with check (bucket_id='servis-fotograflari' and public.has_role(array['servis_yoneticisi','teknisyen']));
drop policy if exists servis_fotolari_delete on storage.objects;
create policy servis_fotolari_delete on storage.objects
for delete to authenticated
using (bucket_id='servis-fotograflari' and public.has_role(array['servis_yoneticisi']));

commit;
