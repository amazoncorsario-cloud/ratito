-- La plaza de Ratito. Pegar en Supabase > SQL Editor. Activar "Anonymous sign-ins" en Authentication.
create table mensajes (
  id uuid primary key default gen_random_uuid(),
  autor uuid not null default auth.uid() references auth.users(id) on delete cascade,
  pregunta int not null check (pregunta between 0 and 999),
  nombre text not null check (char_length(nombre) between 1 and 30),
  lugar text not null default '' check (char_length(lugar) <= 30),
  texto text not null check (char_length(texto) between 4 and 280
    and texto !~ '(\d[\s().-]*){7,}' and texto !~* 'https?:|www\.|\S+@\S+'),
  estado text not null default 'pendiente' check (estado in ('pendiente','aprobado','rechazado')),
  creado timestamptz not null default now()
);
create index on mensajes (pregunta, estado, creado desc);
create table abrazos (mensaje uuid references mensajes on delete cascade, quien uuid not null default auth.uid() references auth.users(id) on delete cascade, primary key (mensaje, quien));
create table denuncias (mensaje uuid references mensajes on delete cascade, quien uuid not null default auth.uid() references auth.users(id) on delete cascade, creado timestamptz default now(), primary key (mensaje, quien));
create table bloqueos (quien uuid not null default auth.uid() references auth.users(id) on delete cascade, bloqueado uuid not null, primary key (quien, bloqueado));

alter table mensajes enable row level security;
alter table abrazos enable row level security;
alter table denuncias enable row level security;
alter table bloqueos enable row level security;

-- Cada persona solo escribe a su nombre. Nadie puede aprobarse a sí mismo: las columnas estado y autor no se pueden enviar.
revoke all on mensajes, abrazos, denuncias, bloqueos from anon, authenticated;
grant insert (pregunta, nombre, lugar, texto) on mensajes to authenticated;
grant insert (mensaje) on abrazos to authenticated;
grant insert (mensaje) on denuncias to authenticated;
grant insert (bloqueado) on bloqueos to authenticated;
create policy escribe on mensajes for insert to authenticated with check (autor = auth.uid() and estado = 'pendiente');
create policy abraza on abrazos for insert to authenticated with check (quien = auth.uid());
create policy denuncia on denuncias for insert to authenticated with check (quien = auth.uid());
create policy bloquea on bloqueos for insert to authenticated with check (quien = auth.uid());

-- Lo único que se lee: aprobados, sin bloqueados.
create view plaza as
  select m.id, m.autor, m.pregunta, m.nombre, m.lugar, m.texto, m.creado, (select count(*) from abrazos a where a.mensaje = m.id) as abrazos
  from mensajes m where m.estado = 'aprobado' and not exists (select 1 from bloqueos b where b.quien = auth.uid() and b.bloqueado = m.autor);
revoke all on plaza from anon, authenticated;
grant select on plaza to authenticated;

-- Máximo 5 respuestas por persona cada 24 horas
create function limite_diario() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from mensajes where autor = new.autor and creado > now() - interval '1 day') >= 5 then raise exception 'limite_diario'; end if;
  return new;
end $$;
create trigger limite before insert on mensajes for each row execute function limite_diario();

-- Con 3 denuncias, la respuesta se oculta sola hasta que alguien la revise
create function ocultar_denunciado() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from denuncias where mensaje = new.mensaje) >= 3 then update mensajes set estado = 'pendiente' where id = new.mensaje; end if;
  return new;
end $$;
create trigger ocultar after insert on denuncias for each row execute function ocultar_denunciado();

create function borrar_mi_cuenta() returns void language sql security definer set search_path = public as $$ delete from auth.users where id = auth.uid(); $$;
revoke all on function borrar_mi_cuenta() from public, anon;
grant execute on function borrar_mi_cuenta() to authenticated;
