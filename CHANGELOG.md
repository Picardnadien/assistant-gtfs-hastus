# Notes de version

## v16.1 — mise à jour du 9 décembre 2026

- Nouveau client : résolution des stop codes en double lors du remplacement des stop_id. Affichage des coordonnées et voyages concernés, identifiants modifiables à confirmer avant les zéros et le préfixe, choix conservés dans le workspace et annulables. Codes sources préservés ; aucune fusion ni suppression automatique.

- Barre latérale : nom de l’agence issu de agency.txt, actualisé au chargement du GTFS et à la restauration du workspace ; aucun ancien nom de projet utilisé.

- Remplacement optionnel des stop_id par les stop_code, avec aperçu, zéros et préfixe. Références GTFS mises à jour ; codes manquants ou dupliqués détectés. Remplacement et zéros désactivés par défaut.
- Points horaires : critère des secondes :00, prise en compte des timepoint vides et infobulles explicatives. Écriture de timepoint dans les exports facultative, désactivée par défaut.
- Horaires et pamphlets alignés sur les critères de points horaires sélectionnés, même sans réécriture du GTFS.
- Stations parentes conservées dans stops.txt ; aucun marqueur TEST ajouté aux descriptions. Sources préservées et choix enregistrés dans le workspace.

Régénérez les rapports HTML pour bénéficier des corrections. La v16.0 est archivée à son dernier état publié.

## v16.0 — mise à jour du 1er décembre 2026

- Correctif des rapports Trapeze : « conserver l’affectation actuelle » ne remplace plus les codes HASTUS par une valeur vide. Suppression des faux conflits « Invalid place code » correspondants ; les correspondances manuelles restent conservées. Régénérer les rapports existants.

- Espace de travail en tête du parcours ; retrait du panneau « projet de préparation ».
- Outil Trapeze Deadhead replié par défaut : catalogue, garages modifiables, Time period et Deadhead links réunis. Filtre des liaisons entre extrémités de voyages GTFS et garages.
- Codes de garages issus des imports ou du projet, sans correspondances client imposées. Codes HASTUS acceptant espaces, tirets et underscores.
- Validation groupée des périodes en un clic, explication facultative, motifs explicites et journal. Dépassements de 23:59 acceptés automatiquement lorsqu’ils constituent le seul écart.
- Lat/long validation dans les conflits : aperçu des hypothèses sur carte, application aux coordonnées similaires sélectionnées, journal avant/après et annulation. Recalculer les regroupements pour actualiser les cartes.
- Package de matrice HASTUS ZIP contenant les données TXT et le script deadhead.oir fourni. Le rapport Trapeze embarque désormais les sources GTFS chargées.

- Espace de travail en première étape ; imports ZIP et dossier côte à côte et entrée Trapeze plus visible.
- Filtres Excel et recherche dans les listes Trapeze ; confirmation des correspondances directement dans les conflits, y compris dans le rapport HTML. Bouton vert après validation.
- Export de la matrice deadhead seule : les contrôles propres au GTFS ne bloquent plus le TXT. Confirmation explicite des exclusions de TP uniquement intermédiaires, avec journal des lignes concernées.
- Détection des virgules décalées dans les coordonnées, y compris par comparaison avec la zone du réseau ; propositions sans correction automatique.
- Rapports : présentation et fiches de places alignées sur les mêmes marges. Régénérez les rapports HTML existants.

- Identité sobre commune : gris neutres, blanc, vert discret, thèmes clair/sombre et contrôles arrondis.
- Thème embarqué dans les rapports HTML autonomes et les vues imprimables ; portail, accueil et explorateur harmonisés.
- Navigation Studio et identité de projet conservée dans les sauvegardes.
- Import Trapeze optionnel : correspondances, sélection des garages, usages début/fin/intermédiaire, filtres par colonne à cases à cocher et recherche rapide.
- Trois variations deadhead renommables avec plages multiples ; décisions tracées, contrôles regroupés par cause et export TXT bloqué tant que nécessaire.
- Validation des places indépendante des blocages deadhead.
- Archive de la v14.4.1 et notes précédentes repliées sur l’accueil.

Régénérer les rapports HTML pour bénéficier de cette version. Les fichiers de correspondance restent intermédiaires lorsqu’un schéma natif HASTUS n’est pas confirmé. Le calcul de matrice par service en ligne reste hors de cette version.


## 14.4.1 — 2026-11-14

- Diagnostic HTML : menu latéral, filtres, revue, sauvegarde et exports. Sommaire replié et guide unifié.
- Titres bilingues en DM Sans embarquée, présentation du rapport et autosave vert lumineux. Enregistrement simplifié.
- Stops aux alentours compacts même en plein écran ; identifiants sans chevauchement et détails au survol ou au clic.
- Régénérer les rapports HTML. v14.3 archivée à son dernier état publié.

## 14.3 — 2026-11-13

- Correctif du 14 novembre : bouton « Full screen map » des rapports HTML réparé pour les cartes SVG, au clic et au clavier. Régénérer les rapports téléchargés pour intégrer ce correctif.

- Explorateur réseau : ouverture directe du GTFS chargé, affectations préparées, routes et tracés shapes.txt. Onglet distinct dans les nouveaux rapports HTML GTFS, reprenant les modifications du client à chaque ouverture. Consultation seule ; fond OSM et bibliothèque cartographique nécessitent Internet.
- Cartes plein écran : résolution du fond adaptée à l’écran ; stops aux alentours avec étiquettes violettes détaillées. Retour automatique aux petits marqueurs et identifiants compacts en mode normal.
- Fiche au survol ou au toucher des stops : description, routes, statut TP, coordonnées et place associée. Clic pour maintenir la fiche, second clic pour fermer. Régénérer les anciens rapports pour intégrer ces améliorations.

- Exports simplifiés : rapport HTML interactif mis en avant en vert lumineux ; téléchargement du GTFS prêt à importer placé à côté en bleu clair. Rapports et exports complémentaires repliés par défaut.
- Identité des rapports : retrait des logos et mentions OC Transpo imposés dans les anciens PDF. Logo personnalisé prioritaire, puis identité de agency.txt ; monogramme automatique du nom de l’agence en dernier recours.

- Rapports HTML GTFS : correction du fond OSM masqué par une couche opaque en plein écran. Ordre des couches conservé et chargement immédiat du fond agrandi. Régénérer les rapports existants pour intégrer le correctif.

- Places dont le code commence par `_` : contrôle dédié après les descriptions, propositions selon les règles de nommage, puis une fiche par place avec carte, stops associés, code et description modifiables. Validation individuelle mettant à jour les références, les validations et les exports ; historique des codes validés conservé dans la sauvegarde.
- Fiches de regroupement : réaffectation des stops non TP également disponible avec la clé d’association choisie. Le menu propose les places présentes dans la fiche ; les correspondances ambiguës sont signalées.

- Préparation GTFS client existant : option « Autoriser les réaffectations manuelles ». Recherche par code ou description parmi les places HASTUS, y compris hors rayon, puis bouton Affecter sur la fiche du stop. Affectation d’origine conservée, cas remis à vérifier et choix repris dans les exports et sauvegardes.
- Réaffectation également disponible depuis les fiches « Regroupements à valider » : section des stops analysés, recherche de place et bouton Affecter. Les fiches ouvertes restent ouvertes après modification.
- Explorateur réseau ajouté aux outils complémentaires avec la mention Prototype. Page séparée en français, lecture seule : imports locaux Excel stops/places/variantes, matrice deadhead et shapefile ZIP WGS84 ; recherche, carte OSM, références et tracés de routes.
- Prototype : coordonnées de place estimées si absentes, emprises indicatives, stops sans coordonnées consultables dans la liste. Connexion Internet requise pour le fond ; pas de sauvegarde automatique. Aucune donnée client embarquée.
- v14.2 archivée à son dernier état publié ; anciennes notes repliées sur l’accueil. Création de matrice deadhead toujours reportée.

## 14.2 — 2026-11-09

- Préparation GTFS client existant : détection de la clé stop_id / stop_code selon les correspondances uniques HASTUS, bilan des correspondances, case réglée automatiquement au chargement du GTFS ou de la liste HASTUS, puis choix manuel conservé. Bouton de détection supprimé.
- Changer de clé réactive le regroupement. Bouton de recalcul toujours visible, désactivé lorsque les résultats sont à jour.
- Contrôle des descriptions GTFS/HASTUS replié par défaut : écarts de libellé, descriptions ou clés manquantes, correspondances absentes et doublons. Filtres par type et exports CSV / Excel XLSX de la sélection filtrée ; zéros en tête conservés dans Excel.
- Mise à jour du 10 novembre : correspondance des colonnes déplacée dans Sources et toujours repliée par défaut.
- Sources simplifiées : GTFS ZIP/dossier empilés, export HASTUS au centre et espace de travail à droite. Imports facultatifs intégrés au panneau Sources et repliés ; indication explicite des données obligatoires complètes.
- Script GTFS_Tool_Stops.id téléchargeable depuis l’import HASTUS, conservé à l’identique.
- Paramètres regroupés : trois distances côte à côte, suppression du sélecteur de client en doublon, section Grouping settings ouverte par défaut. Gestion des stops, création des codes et correspondance des colonnes repliées.
- Valeurs initiales client existant : rayon intelligent et réévaluation des places activés, codes jusqu’à 8 caractères en majuscules ; renumérotation, préfixes, zéros de complément et abréviations Postes Canada désactivés. Choix manuels et sauvegardes existantes préservés. trips.txt requis pour le rayon intelligent.
- Textes FR/EN et disposition responsive ; icône de téléchargement avec libellé accessible.
- v14.1 archivée à son dernier état publié. Calcul de matrice deadhead reporté à une autre version ; import d’une matrice existante conservé. Règle de longueur des zéros en tête inchangée.

## 14.1 — 2026-11-05

- Gestion des stops : préfixe facultatif d’une lettre pour les Stop ID, après renumérotation et zéros en tête. Références GTFS et sauvegardes mises à jour ; pas de cumul des préfixes lors d’une nouvelle analyse.
- Nommage : « Av » exclu des mots servant à former les codes. Un type de voie seul ne suffit plus à nommer une place. Pour les nouveaux projets, abréviations Postes Canada activées et complément par des zéros désactivé par défaut.
- Timetables et PDF : grille compacte commune, en-têtes des TP toujours verticaux, codes de place complets, headway et choix AM/PM–24 h. Largeur et pagination adaptées au nombre de points et de voyages ; une direction seule occupe toute la largeur avec ses informations de voyage à gauche.
- Pamphlets : deux directions réunies par route et service, aperçu chargé à l’ouverture, filtre de route repris dans le PDF et services conservés séparément. Boucles et variantes conservent leurs points horaires ; plages de fréquence distinguées des départs fixes.
- Lisibilité : section des pamphlets adaptée aux thèmes clair et sombre, commandes et champs mieux alignés. Retrait des mentions du modèle de référence dans l’interface.

- Conflits de rayon : une fiche et une carte communes pour les cas liés aux mêmes places. Validez le cas pour le déplacer dans la section Validés ; une modification du rayon ou de l’affectation le remet à examiner.
- Stop ID numériques : option de zéros en tête, longueur automatique selon le plus long ID numérique, contrôle des collisions et des longueurs trop courtes. Le complément par des zéros ne modifie pas les ID alphanumériques ; le préfixe facultatif s’applique à tous les ID source.
- Codes de place : possibilité de conserver les codes courts sans ajouter de zéros à la fin, dans la limite choisie de 6 ou 8 caractères.
- GTFS prêt à importer : un ZIP complet remplace le téléchargement isolé des horaires enrichis. Il inclut les scheduling units, la liste des places et leurs scripts d’import OIR dans hastus_import/.
- Places proposées devenues vides : exclues des exports GTFS et de la liste d’import des places lorsqu’aucun stop ni autre fichier ne les référence. Les stations du GTFS source sont préservées.
- Rapport HTML GTFS : les places approuvées passent au statut Validé avec une bordure vert clair dans le sommaire. Les Stop ID des tableaux, dont les stops hors périmètre, restent sur une ligne.
- Accueil : v14 disponible dans les archives, anciennes notes repliées et accès direct à ATP Data Cleanup sous les notes de version.

- Scheduling units : routes du GTFS courant, avec route_id par défaut ou route_short_name selon le choix du module dédié. Références aux Stop ID mises à jour dans les tables annexes.
- Archive v14.0 conservée à son dernier état publié, avec un espace de sauvegarde navigateur distinct.
- Régénérer les rapports HTML pour bénéficier des correctifs. Sources conservées, aucune écriture directe dans HASTUS.
- Validation : 38 suites de régression et tests navigateur des exports, conflits et rapports bilingues ; accueil testé sur formats mobile et tablette.

## 14.0 — 2026-10-27

Correctif du 5 novembre 2026 :

- Rapport diagnostic : panneau Corrections HASTUS masqué au démarrage, accessible avec un bouton près des exports. Masquer le panneau conserve les modifications.
- Commande Stops aux alentours déplacée hors de la surface cartographique, y compris en plein écran ; recalage du fond et des étiquettes quand la zone disponible change.
- Retrait de la validation par lot du rapport HTML ; validations individuelles, notes et historique conservés.

- Correctifs mobile : boutons d’espace de travail ramenés à une hauteur compacte avec cibles tactiles de 44 px, bandeau réorganisé et switch clair/foncé corrigé (suppression d’un double déplacement du curseur).
- Cartes agrandies : bouton plein écran, commandes discrètes +/−, recentrage et flèches ; glissement, pincement et molette dans cette vue. Fond et marqueurs sont agrandis ensemble, sans modifier le cadrage de la fiche normale. Le zoom agrandit le fond disponible ; il ne télécharge pas de cartes hors ligne supplémentaires.
- La sélection successive des fichiers ne déclenche plus de défilement vers les paramètres. Recliquez sur un même stop pour fermer son infobulle.
- Recette tactile simulée aux largeurs 320, 390 et 430 px ; validation Safari sur un iPhone réel restant à effectuer. Régénérer les rapports HTML pour recevoir ces commandes.
- Thème Épuré avec interrupteur clair/foncé ; parcours Préparation GTFS et Diagnostic du réseau, outils complémentaires repliables.
- Conservation du mapping HASTUS et priorité aux places existantes dans le rayon ; contrôle des coordonnées manquantes.
- Repère cartographique commun en fenêtre/plein écran, stops voisins facultatifs et infobulles détaillées.
- Corrections HASTUS séparées des sources : rattachements, références, descriptions et coordonnées. CSV proposé (format d'import à confirmer), journal avant/après et note d'impact HTML.
- Coordonnées calculées signalées ; références incohérentes et coordonnées invalides bloquent l'export. Les cartes restent le diagnostic source avant correction.
- Libellé « Est une place de référence », corrections conservées dans le projet et le rapport HTML ; toute correction dans le rapport remet les validations en attente.
- Accueil bilingue : notes v14, accès à la v13.12 archivée et lien externe vers ATP Data Cleanup.
- Régénérer les rapports HTML existants pour bénéficier de ces changements. Le CSV de corrections est un format proposé, à confirmer avant import HASTUS ; aucun script OIR de réaffectation n'est fourni.

## 13.12 — 2026-10-20

- Diagnostic HTML : deux listes, validations principales et liste secondaire. Stops sans coordonnées dans des fiches dédiées, sans position inventée ni validation géographique.
- Correctif du tri secondaire : uniquement les stops sans localisation et les fiches dont le seul motif est « Stops non TP à vérifier » / « Non-timing-point stops to review ». Les regroupements, références et autres alertes restent dans la liste principale. L'absence de lien deadhead ou de coordonnées de place ne suffit plus à mettre un cas à part ; les filtres dédiés restent disponibles.
- Validation par lot des cas visibles similaires (même type de fiche, mêmes motifs et catégories), avec confirmation, retour en attente et journal individuel. Les notes et préconisations CSched sont conservées. Aucune correction GTFS/HASTUS n'est appliquée.
- Listes intégrées à la recherche, la revue plein écran, l'autosauvegarde, la sélection client et aux exports CSV/PDF. Les sources restent intactes ; régénérer les anciens rapports.
- Retrait des thèmes Classique et Gen Z de la version courante. Les anciennes préférences migrent vers Épuré compact ; Épuré sombre reste disponible.
- Accueil : ajout de la v13.02 aux versions antérieures, isolée des sauvegardes navigateur de la version courante.

## 13.02 — 2026-10-20

- Sommaire HTML repliable, choix regroupé/non regroupé et filtres compacts sur une rangée.
- Sélection indépendante des fiches à proposer au client et export HTML réellement limité à ces fiches et leur contexte, avec journal limité et brouillon distinct.
- Cases d’affichage par couche et par place sur chaque carte ; réglages conservés dans le navigateur, les copies HTML, la revue plein écran et l’impression, sans modifier les données ni les validations.

- Filtres deadhead et début/fin devenus stricts : toutes les places d’un cas doivent satisfaire chaque filtre actif. Les rapprochements mixtes sont exclus, notamment les places sans lien HLP.
- Sommaire HTML regroupé par place, motifs de validation cliquables, tri par code et suppression de la pagination. Chargement différé du contenu des fiches et des cartes ; notes et validations restent distinctes par cas.

- Import facultatif de la matrice deadhead/HLP HASTUS (`linkdt`) à côté des stops et versions de routes. Liens directs entrants/sortants sur les fiches, filtre dédié combinable avec début/fin, CSV/PDF et sauvegarde de l’index. Distinction entre matrice absente et absence de lien dans l’export ; aucun héritage implicite par référence. Import et retrait sans effacer les décisions.

- Diagnostic des places et références : nouvelle alerte « Stops éloignés de leur place », distances affichées dans les fiches et sur les étiquettes des stops concernés. Seuil indépendant de 0 à 1 000 m, réglable par curseur ou saisie dans l’application (500 m par défaut), conservé dans les sauvegardes.
- Filtre début/fin de voyage dans l’application et le rapport HTML. Identification par la séquence complète des voyages GTFS ou par les extrémités des versions de routes HASTUS ; toutes les places du cas doivent satisfaire chaque filtre actif.
- Champ « Préconisation CSched » distinct de la note de décision, en mode normal et en revue plein écran. Conservé dans le brouillon, la sauvegarde HTML, le journal et les exports CSV/PDF. Modifier la préconisation remet la fiche à valider.
- Fonctionnalités bilingues FR/EN. Régénérer les rapports pour en bénéficier. Les distances sont à vol d’oiseau vers le centre de place utilisé par l’analyse, éventuellement calculé à partir des stops, et non des distances routières.
- Accueil public : présentation générique de la démonstration et de la revue privée, sans mention de client.

## 13.01 — 2026-10-15

- Carte des fiches HTML : clic pour afficher uniquement la carte sur tout l’écran, cadrée autour des stops avec identifiants et descriptions lisibles. Second clic pour revenir à la vue précédente. Recherche, défilement et tableaux ouverts/fermés conservés ; mode revue séparé. Accessible au clavier, cartes en ligne et hors ligne, FR/EN.
- Rapport HTML : une fiche trouvée par recherche reste visible pendant son renommage, jusqu’au changement de recherche ou de filtre.
- Compte rendu : validations complètes repliées par défaut, commande Afficher/Masquer, liste compacte et statut sur une ligne, en français et en anglais.
- Liste des validations : codes et descriptions cliquables vers la fiche de place ; chaque stop ouvre sa place actuellement affectée, même après réaffectation ou recherche.
- Statut interactif : bouton ambre « À valider » / vert « Validée », synchronisé avec la fiche et le mode revue. Le retour en attente demande confirmation. Les choix sont conservés dans le rapport sauvegardé.
- ZIP GTFS finalisé : sous-dossier `hastus_import/places` avec `places.csv` (codes/descriptions finaux) et copie du script `place - GTFS DESC.oir`. Contrôle des caractères incompatibles avec le modèle d’import. Import dans HASTUS à confirmer.
- Régénérer les rapports HTML existants pour utiliser ces corrections.

### Correctif v13.0 — distances en revue

- Réglage commun « Distances : Masquées / Petites / Grandes » dans le mode normal et les trois dispositions de revue, mémorisé dans le navigateur et le HTML sauvegardé.

- Mode « Maximum map » : distances à vol d’oiseau visibles entre les centres des places liées ou proposées au rapprochement, avec codes et mètres dans des pastilles contrastées. Disponible en français/anglais, cartes en ligne/hors ligne et filtre TP. Les rapports existants doivent être régénérés.

## 13.0 — 2026-10-07

- **Accueil en ligne avec choix de version** : v13 recommandée et accès aux v12, v11 et v10. Les archives utilisent des espaces navigateur distincts ; travailler sur une copie des dossiers avec une ancienne version.
- **Scénarios de revue** : démonstration publique fictive bilingue et ouverture d’un rapport HTML privé depuis l’appareil, sans téléversement. Les rapports OC Transpo non anonymisés restent exclusivement locaux.
- **Workflows simplifiés** : regroupement géographique, cartes et timetables unifiées, comparaison des horaires, scheduling units, rapports et exports.
- **Diagnostic HTML HASTUS** : références et places clairement identifiées, liens en pointillés sur les cartes, distinctions TP/non TP, filtre TP, sommaire compact et titres sans doublons.
- **Étiquettes de places** : Stop IDs rattachés affichés en compact, avec « +N » pour les longues listes et détail complet conservé dans les fiches.
- **Revue plein écran** : carte maximale, panneau de détails repliable, dispositions Carte et Comparaison, adaptation aux dimensions réelles de l’écran et navigation discrète. Valider reste aussi possible en mode normal.
- **Suivi des décisions** : validations et notes horodatées, annulation, compte rendu avant/après, journal CSV et reprise dans le HTML enregistré. Les validations du diagnostic ne modifient pas les affectations GTFS/HASTUS.
- **Auto save et accompagnement** : brouillon navigateur, écriture dans un même fichier après autorisation, tutoriel guidé bilingue, thème Confort visuel et commandes adaptées au tactile.
- **Rapport HTML de validation des places** : revue client, validations par place, consultation des alternatives et compte rendu enrichi avec les stops et descriptions.
- **Sauvegardes de l’application** : reprise automatique de la dernière sauvegarde, nom de l’agence et date/heure dans le fichier d’état ; compatibilité avec les anciennes sauvegardes.

### Mise à jour et iPad

Sauvegarder le travail avant la mise à jour. Régénérer les rapports HTML pour
obtenir les nouveaux contrôles ; les anciens rapports ne changent pas seuls.
Sur iPad, ouvrir le rapport dans un navigateur capable d’exécuter son JavaScript,
pas uniquement dans un aperçu de pièce jointe. L’écriture directe dépend du
navigateur ; télécharger une copie HTML pour transmettre ou conserver la revue.
Le brouillon navigateur seul ne constitue pas une sauvegarde durable.
Les essais couvrent des résolutions tablette simulées ; une vérification sur
l’iPad réel reste nécessaire. Aucun GTFS ni rapport client n’est publié.

## 12.0 — 2026-10-06

- Nouveau nom : **The GTFS Missing Link**, conservé en français et en anglais.
- Harmonisation des typographies, boutons, champs et cartes des thèmes **Épuré compact** et **Épuré sombre**.
- **Tutoriel bilingue** accessible depuis le bandeau supérieur : sept étapes, sommaire cliquable, navigation Précédent / Suivant et fermeture sans modifier le projet.
- **Annuler / Rétablir par place** pour les changements de code et de description, en remplacement du menu des suggestions. Une saisie complète constitue une étape ; les rayons et affectations ne sont pas modifiés. Historique limité à la session.
- **Cartes et timetables** : même présentation que le module 03, à l’écran et en PDF, avec deux directions côte à côte, variantes regroupées, codes de place, headways et choix AM/PM ou 24 h. Chargement des grilles à l’ouverture de chaque route et conservation des filtres et exports Excel.
- **Rapport HTML client** : logo CSched dans le menu latéral et enregistrement direct dans un fichier choisi, avec sauvegarde automatique facultative, pause/reprise, suivi des changements et protection en cas de modification externe du fichier. Le téléchargement d’une copie reste disponible.
- Tests supplémentaires pour l’historique des noms, le tutoriel bilingue, les timetables partagées et les scénarios d’enregistrement des rapports.

### Mise à jour et validation

Sauvegarder le travail avant la mise à jour, puis recharger avec **Ctrl + F5**.
Régénérer les rapports HTML pour bénéficier des nouvelles fonctions ; les rapports
déjà envoyés ne sont pas modifiés automatiquement. L’enregistrement direct exige
un navigateur compatible et l’autorisation explicite d’écrire le fichier ; cette
autorisation doit être redonnée après réouverture. Les écritures sont couvertes
par des tests automatisés, mais restent à confirmer avec le sélecteur natif sur
le poste client. Les données GTFS, rapports clients et sorties locales ne sont
pas publiés dans cette version.

## 11.0 — 2026-10-06

- **Comparaison des horaires** : identification des horaires distincts du réseau, détection des variations récurrentes ou ponctuelles et proposition de dates représentatives à importer dans HASTUS. Les exceptions de calendrier sont prises en compte ; un plan d’import CSV est disponible.
- **Voir cette journée** : synthèse des voyages par route et par direction, avec distinction entre départs fixes et services par intervalle.
- **Timetable PDF par route et par jour** : présentation de travail compacte, deux directions côte à côte, variantes regroupées, headways et pagination des grandes grilles, en français ou en anglais.
- En-têtes utilisant les **codes de place affectés**, y compris les modifications du regroupement et les données working. Les arrêts sans place sont signalés dans la légende ; la colonne bloc est retirée.
- Sélecteur **AM/PM / Military (24 h)** dans l’aperçu imprimable, heures du lendemain identifiées et style épuré avec lignes alternées.
- Corrections du placement des jours dans le calendrier, de la validation des dates GTFS et de l’affichage sombre des résultats horaires.
- Tests supplémentaires sur les calendriers, les exceptions, les affectations de places, les variantes, les fréquences et les formats horaires.

### Mise à jour et validation

Sauvegarder le travail, mettre à jour l’application puis la recharger. Régénérer
les aperçus et rapports concernés pour utiliser les nouvelles fonctions.
Les dates proposées restent à valider avant import dans HASTUS. Deux voyages
alignés dans les directions opposées ne constituent pas un enchaînement véhicule
garanti. Les GTFS et rapports clients locaux ne sont pas inclus dans cette version.

## 10.0 — 2026-10-05

- Nouveau thème **Épuré sombre**, logo CSched dans l’en-tête et commandes français/anglais améliorées.
- Réglages initiaux : rayon de **200 m**, codes de place de **8 caractères**, rapports **paysage**, cartes HTML **en ligne** et langue suivant celle de l’interface. Les choix explicites des sauvegardes restent prioritaires.
- Module **Scheduling units** en bas de page : génération depuis `routes.txt`, clé `route_id` par défaut ou `route_short_name`, export avec le script OIR dans `hastus_import/`.
- Champs de saisie des rayons de **0 à 1 000 m**, synchronisés avec les curseurs.
- Nommage des places : conservation de `St` lorsqu’il désigne Saint et reconnaissance des stations/gares, terminus, hubs et pôles d’échanges. Suffixes dédiés, dont **STN**, dans les limites de 6 ou 8 caractères.
- Champs et présentations élargis pour les codes de huit caractères.
- Tests de non-régression pour les préférences, le nommage, les rayons, les imports, les rapports et les sauvegardes.

### Mise à jour

Sauvegarder le travail avant de remplacer les fichiers et de relancer l’application.
Régénérer les rapports HTML pour bénéficier des changements ; les fichiers déjà
envoyés aux clients ne sont pas modifiés automatiquement.

### Points de vigilance

Le nommage des lieux reste une heuristique à valider. Le format scheduling units
est testé localement ; son exécution dans HASTUS reste à confirmer. Certains
libellés historiques des écrans d’analyse restent en français.
