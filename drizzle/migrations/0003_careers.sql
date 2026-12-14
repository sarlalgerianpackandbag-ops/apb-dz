create table public.job_offers (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  titre text not null,
  departement text not null,
  lieu text not null,
  type_contrat text not null,
  extrait text not null default '',
  description text not null default '',
  missions text not null default '',
  profil text not null default '',
  competences text not null default '',
  avantages text not null default '',
  date_limite date,
  statut text not null default 'brouillon' check (statut in ('brouillon','publiee','cloturee','archivee')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index job_offers_statut_idx on public.job_offers (statut, published_at desc);
alter table public.job_offers enable row level security;
create policy "public read published offers" on public.job_offers for select to anon using (statut = 'publiee');
create policy "read offers" on public.job_offers for select to authenticated using (statut = 'publiee' or (select public.has_role((select auth.uid()), 'admin')));
create policy "admins insert offers" on public.job_offers for insert to authenticated with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "admins update offers" on public.job_offers for update to authenticated using ((select public.has_role((select auth.uid()), 'admin'))) with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "admins delete offers" on public.job_offers for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
grant select on public.job_offers to anon;
grant select, insert, update, delete on public.job_offers to authenticated;

create or replace function public.job_offers_touch() returns trigger language plpgsql set search_path = public as $$
begin
  new.updated_at := now();
  if new.statut = 'publiee' and new.published_at is null then new.published_at := now(); end if;
  return new;
end $$;
create trigger job_offers_touch before insert or update on public.job_offers for each row execute function public.job_offers_touch();

alter table public.job_applications
  add column offer_id uuid references public.job_offers(id) on delete set null,
  add column prenom text,
  add column wilaya text,
  add column lettre text,
  add column linkedin text,
  add column statut text not null default 'nouvelle' check (statut in ('nouvelle','en_revue','entretien','refusee','embauchee')),
  add column notes_internes text;
create index job_applications_offer_idx on public.job_applications (offer_id, created_at desc);
create policy "admins read applications" on public.job_applications for select to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "admins update applications" on public.job_applications for update to authenticated using ((select public.has_role((select auth.uid()), 'admin'))) with check ((select public.has_role((select auth.uid()), 'admin')));
grant select, update on public.job_applications to authenticated;

create policy "admins read cvs" on storage.objects for select to authenticated using (bucket_id = 'candidatures' and (select public.has_role((select auth.uid()), 'admin')));

insert into public.job_offers (slug, titre, departement, lieu, type_contrat, extrait, description, missions, profil, competences, avantages) values
('operateur-de-production', 'Opérateur de production', 'Production', 'Tipaza (usine)', 'CDI',
 'Rejoignez notre unité de production de Tipaza pour assurer la conduite des lignes de fabrication de sacs tissés en polypropylène.',
 'Au sein de l''unité de production de Zaouia Bou-Haroun, vous participez à la fabrication de nos sacs tissés en polypropylène.',
 E'- Conduire et surveiller les machines de production\n- Contrôler la qualité des produits en cours de fabrication\n- Respecter les consignes de sécurité et d''hygiène',
 E'- Première expérience en milieu industriel appréciée\n- Rigueur et sens des responsabilités',
 E'- Lecture de consignes de production\n- Travail en équipe',
 E'- À compléter par APB'),
('commercial-b2b', 'Commercial B2B', 'Commercial', 'Alger (siège)', 'CDI',
 'Développez notre portefeuille de clients professionnels et accompagnez-les dans le choix de leurs solutions d''emballage.',
 'Rattaché au siège d''Alger, vous développez les ventes de nos sacs tissés auprès des entreprises.',
 E'- Prospecter de nouveaux clients professionnels\n- Établir et suivre les devis\n- Fidéliser le portefeuille existant',
 E'- Expérience en vente B2B\n- Permis de conduire',
 E'- Négociation commerciale\n- Maîtrise des outils bureautiques',
 E'- À compléter par APB'),
('responsable-qualite', 'Responsable qualité', 'Qualité', 'Tipaza (usine)', 'CDI',
 'Pilotez le contrôle qualité de nos productions et veillez à la conformité de nos emballages.',
 'Vous garantissez la qualité des sacs et toiles produits par notre unité de Tipaza.',
 E'- Définir et suivre les contrôles qualité\n- Analyser les non-conformités et proposer des actions correctives\n- Accompagner les équipes de production',
 E'- Formation supérieure en qualité ou en génie industriel\n- Expérience en milieu industriel',
 E'- Méthodes de contrôle qualité\n- Esprit d''analyse',
 E'- À compléter par APB');