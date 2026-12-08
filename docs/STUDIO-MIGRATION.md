# Transit Data Preparation Studio — audit et migration

## Périmètre de cette livraison

Phases 1 et 2 : architecture, navigation et identité projet. Aucun nouveau moteur de conversion, aucune publication. La version publique reste inchangée. Les modifications Trapeze déjà présentes dans le répertoire sont conservées.

## Architecture observée

- Frontend statique HTML/CSS/JavaScript natif, scripts classiques, sans framework ni gestionnaire de composants. `index.html` charge les modules ; `app.js` possède l’état principal, les événements et l’orchestration.
- Parsing CSV/TXT, Excel XLSX (ZIP/XML) et GTFS ZIP/dossier dans les fonctions existantes de l’application. Les originaux sont conservés dans les espaces de travail.
- Conversion locale dans le navigateur. Aucun backend requis pour GTFS et rapports. Le portail Supabase est distinct ; le calcul deadhead serveur et ses fichiers non suivis ne font pas partie de cette migration.
- Sauvegardes : IndexedDB et dossiers locaux via File System Access ; `workspace-storage.js` gère les snapshots et pointeurs. `workspaceSnapshot`/`restoreWorkspaceSnapshot` assurent la compatibilité des projets.
- Distribution statique via `scripts/build-pages.cjs`, avec liste de ressources autorisées et versions archivées. Tests Node dans `tests`, essais navigateur dans `scripts`.

## Inventaire des parcours et composants réutilisables

| Parcours | Fonctions et modules existants |
| --- | --- |
| Préparation GTFS nouveau client | Regroupement TP, rayons, codes, conflits, affectations, parent stations, GTFS prêt à importer dans app.js |
| Préparation client existant | Correspondance stop_id/stop_code, conservation des affectations, réaffectations manuelles, descriptions et places automatiques |
| Diagnostic HASTUS | Exports stops/variantes, références, distances, deadheads, filtres TP et extrémités ; assignment-diagnostics.js, hastus-corrections.js |
| Cartes et horaires | report-network*.js, working-timetable.js, day-route-summary.js, service-import-plan.js |
| Exploration réseau | network-explorer-data.js, network-explorer-bridge.js et page autonome |
| Scheduling units | scheduling-units.js et script OIR fourni |
| Rapports et retours client | report-editor.js, report-existing.js, report-package.js, report-payload.js ; HTML autonome, revue, autosave, journal, ZIP |
| Trapeze optionnel en travail | trapeze-import.js (moteur pur), trapeze-ui.js et trapeze-workflow.js (adaptateurs) |
| Identité et aide | clean-theme.css, app-shell.js, traductions, tutorial.js, map-tools.js |

Les TP et les associations stop–place sont deux dimensions indépendantes. Un TP sans place doit rester dans les statistiques TP et apparaître comme affectation manquante. Les chiffres 105 TP / 2 sans place cités par l’utilisateur ne sont pas des constantes du moteur.

## Formats d’export

Réutiliser `buildExports`, le paquet GTFS existant, les modèles de places et scheduling units accompagnés de leurs scripts, et le sérialiseur deadhead fondé sur les exemples fournis. Aucun nouveau schéma natif n’est défini dans cette phase. Les CSV de correspondance, diagnostics et propositions de places restent des fichiers intermédiaires tant que leur import n’est pas confirmé. Les classeurs HASTUS_Places_TP_Review.xlsx et GTFS_Jan2027_Timing_Points_Places_HASTUS.xlsx cités sans chemin ne sont pas considérés comme spécifications inspectées.

## Navigation cible et première adaptation

Barre persistante : Tableau de bord, Sources de données, Places et stops, Deadheads, Voyages et horaires, Centre de validation, Export HASTUS, Paramètres du projet. La première adaptation ouvre les sections existantes sans déplacer ni remplacer les formulaires. Elle conserve le contexte de navigation et ne réinitialise pas les sources. Un accès aux outils existants reste disponible. Les pages deadheads et validation sont des points d’accès aux fonctions actuelles, pas une promesse de nouveaux moteurs déjà disponibles.

L’identité du projet comprend nom, réseau, booking et dates. Elle est ajoutée facultativement au snapshot existant ; les anciennes sauvegardes restent lisibles. Le gestionnaire existant reste responsable de créer/rouvrir les dossiers et de sauvegarder les données. Le brouillon d’identité d’un projet sans sources peut être téléchargé et rouvert séparément.

## Modules à développer ensuite

3. Extraire progressivement des fonctions pures pour les correspondances et coordonnées ; ajouter règles explicites parent_station/location_type, corrections signées par empreinte des sources et migration des décisions.
4. Comparaison deadhead, distances par période, alias AM/PM confirmés, précédentes versions et contrôle des mouvements nécessaires. Les alias propres à un client appartiennent à la configuration projet, jamais aux règles universelles.
5. Validation voyages/calendriers et classification des activités spéciales ; un voyage à deux stops n’est pas invalide par principe.
6. Registre unifié des issues, exports indépendants et manifest avec SHA-256, provenance, règles et décisions ; distinguer contenu déterministe et horodatage du paquet.
7. Recette clavier, mobile, grands fichiers, rapports hors ligne et réouverture des anciennes sauvegardes.

## Stratégie et risques

Conserver les fonctions publiques et leurs signatures ; ajouter des adaptateurs UI puis extraire les moteurs sous tests. Ne pas convertir la totalité du monolithe d’un coup. Les nouveaux modules de moteur ne doivent dépendre ni du DOM ni de la persistance.

Risques : dépendance des sélecteurs DOM et des rapports sérialisés, caches par parcours, sauvegardes volumineuses, différences de support File System Access, distinction entre fichiers d’import opérationnels et propositions, réapplication d’anciens overrides. Toute nouvelle correction devra inclure sa provenance et être revalidée lors d’un changement de source. La phase 2 n’ajoute pas encore de migration inter-bookings ni de registre universel d’issues.

Les listes/détails existants conservent leurs propres filtres. La navigation du studio mémorise une position par destination ; la refonte des tableaux redimensionnables et de la sélection persistée par entité appartient aux phases dédiées. Tester les suites existantes avant de commencer ces phases.

## Résultats de recette des phases 1 et 2

- 46 suites existantes suivies par Git, plus les suites Trapeze et Studio : 48 réussites.
- Recette Edge hors ligne : huit destinations accessibles, identité dans le snapshot, restauration de l’identité, anglais, thème sombre, écran 390 px sans débordement de page et aucune erreur JavaScript.
- Les tests de données client réelles nécessitant des chemins locaux ne font pas partie de cette recette. Les fichiers expérimentaux non suivis du calcul deadhead ne sont pas inclus dans la suite de régression de cette livraison.
- Aucun changement aux moteurs GTFS, aux schémas d’import ou à l’autosave des rapports pendant cette phase. Aucun déploiement GitHub.
