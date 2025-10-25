-- Elimina tabla y tipo si existen
drop table if exists cursos cascade;
drop type if exists estado_curso;

-- Crea tipo ENUM
create type estado_curso as enum ('activo', 'inactivo', 'en revisión');

-- Crea tabla principal
create table cursos (
  id bigint primary key generated always as identity not null,
  created_at timestamp default now() not null,
  titulo text not null,
  descripcion text not null,
  estado estado_curso default 'activo' not null,
  duracion integer not null,
  categoria text not null
);
