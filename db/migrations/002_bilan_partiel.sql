-- Bilans partiels : le parent choisit au moins 4 notions d'une période.
insert into app.types_activite (code, libelle) values ('bilan_partiel', 'Bilan partiel (notions choisies)')
on conflict (code) do nothing;
update app.types_activite set libelle = 'Bilan final de période' where code = 'bilan';
