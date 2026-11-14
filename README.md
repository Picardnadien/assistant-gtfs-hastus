# The GTFS Missing Link

**Version 14.4.1** — voir les [notes de version](CHANGELOG.md).

## Explorateur réseau · Prototype

Accessible depuis les outils complémentaires, dans un onglet séparé. Prototype
français en lecture seule, sans sauvegarde ni modification des fichiers source.
Avec un GTFS chargé, le lien ouvre directement le réseau courant : stops, places,
routes et tracés shapes.txt. Les affectations préparées sont reprises lorsque
l’analyse est à jour ; sinon, les sources GTFS sont utilisées. Sans GTFS chargé,
charger les exports Excel de stops, places et variantes, puis éventuellement la
matrice `linkdt` et un ZIP shapefile de polylignes WGS84 (SHP, DBF, PRJ).
Les colonnes attendues sont indiquées sur la page. Tous les stops sont listés ;
ceux sans coordonnées restent consultables sans marqueur. Les centres sans
coordonnées de place sont estimés à partir de leurs stops, et les surfaces sont
indicatives. Les liens deadhead directs sont distingués des liens de référence.
La carte OSM et la bibliothèque cartographique nécessitent Internet. Aucune
donnée client n'est incluse dans le code distribué.

Les nouveaux rapports HTML GTFS contiennent un onglet Explorateur réseau séparé.
Il reprend les codes, descriptions et affectations modifiés à chaque ouverture.
Le module reste en consultation seule ; modifier les affectations dans les fiches
de validation. Ses données et son interface sont intégrées au rapport ; le fond
OSM et D3 nécessitent Internet, même si les cartes des fiches sont hors ligne.
Les tracés ne sont pas inventés en l’absence de shapes.txt.


## Client existant : association et descriptions

Changer la clé d'association GTFS → HASTUS réaffiche le bouton de regroupement
et marque l'analyse comme à recalculer avant export. La clé choisie est conservée
dans la sauvegarde, y compris lorsque le regroupement reste à relancer.

Un contrôle compare `stop_name` aux descriptions HASTUS selon `stop_id` ou
`stop_code`, pour tous les arrêts physiques (TP ou non). Il distingue les écarts,
les descriptions manquantes, les correspondances absentes et les clés ambiguës.
La casse et les espaces sont ignorés ; les accents, ponctuations et abréviations
restent significatifs. Les données sources ne sont pas modifiées.

Le module de création de matrice deadhead est mis en pause : ses accès sont
masqués, son travail préparatoire est conservé pour une version ultérieure.
L'import d'une matrice existante pour le diagnostic reste disponible.

## Timetables compacts

Le module Cartes des routes et timetables, ses exports PDF et les pamphlets
utilisent une grille compacte commune. La largeur est adaptée au nombre de TP :
une direction seule utilise toute la page ; les deux directions restent côte
à côte lorsqu'elles tiennent. Les codes des TP sont toujours verticaux. Lorsqu'une
seule direction est affichée, les informations de voyage se trouvent à gauche.
La hauteur des lignes et la pagination s'adaptent également au volume de voyages.
Les horaires trop volumineux sont paginés sans supprimer de passage ; les codes
et descriptions complets restent disponibles dans la légende.

Les codes de place, le headway et le choix AM/PM ou 24 h sont conservés, sans
colonne bloc. Les pamphlets regroupent les deux directions par route et service,
avec des aperçus chargés à l'ouverture. Le filtre de route s'applique au PDF.
Les services restent séparés et ne remplacent pas le filtre de date du module
timetable. La section suit le thème clair ou sombre ; les feuilles imprimées
restent blanches. Régénérer les rapports HTML pour recevoir les modifications.

## Gestion des stops et noms de place

La préparation GTFS permet de préfixer tous les Stop ID du fichier source avec
une lettre (A–Z ou a–z), après la renumérotation technique et les zéros en tête.
Exemple : 12 → 0012 → A0012. Les ID alphanumériques reçoivent aussi le préfixe ;
les stop_code restent inchangés. Les références dans les fichiers du GTFS complet
sont adaptées et les stations source conservent leurs rattachements. Le préfixe
et son activation sont conservés dans les sauvegardes. Relancer l’analyse après
un changement ; elle repart des sources, sans cumuler les préfixes.

Pour un nouveau projet, le complément des codes de place avec des zéros est
désactivé et les abréviations de Postes Canada sont activées. Les choix des
sauvegardes existantes sont conservés. « Av » est exclu comme mot entier ; un
type de voie commun ne suffit plus à former une description de place. Refaire
l’analyse pour générer les nouvelles propositions, ou corriger manuellement
une place déjà nommée : les noms existants ne sont pas remplacés en silence.

## Export GTFS prêt à importer

Le bouton **Télécharger GTFS prêt à importer** remplace l’export isolé des horaires.
Le ZIP contient le GTFS complet corrigé et le dossier `hastus_import/` :
`sched_unit_to_import.txt` et son script `scheduling units.oir`, ainsi que
`places/places.csv` et `places/place - GTFS DESC.oir`. Les scheduling units
utilisent les routes du GTFS courant et les choix du module dédié (route_id par
défaut). Les tables annexes conservent les références cohérentes après renumérotation.

Une place proposée sans stop associé n’est pas créée. Dans les nouveaux rapports
HTML, une place générée devenue vide après réaffectation est aussi exclue des
exports, sauf si une autre table la référence encore. Les stations du GTFS source
ne sont pas supprimées. Les Stop ID restent sur une ligne dans les tableaux
des stops associés et hors périmètre ; régénérer le rapport pour recevoir ces correctifs.

## Revue des conflits et format des identifiants

Dans la préparation GTFS, les conflits de rayon liés aux mêmes places sont réunis
dans une fiche avec une seule carte et les affectations individuelles. **Valider ce
cas** le déplace vers **Validés** ; il peut être remis à valider. Les validations sont
conservées dans la sauvegarde de travail. Changer un rayon, une affectation ou les
données du groupe annule sa validation.

L’option de zéros en tête concerne uniquement les Stop ID numériques : la longueur
automatique est celle du plus long ID numérique après renumérotation éventuelle.
Le maximum de tous les ID et le maximum numérique sont affichés. Une longueur
manuelle trop courte ou une collision (12 et 0012, par exemple) bloque l’analyse.
Relancer l’analyse après changement de ces paramètres avant d’exporter. Les
références sont adaptées dans stops.txt, stop_times.txt et dans les tables annexes
du ZIP GTFS complet. Les identifiants alphanumériques sont conservés.

Pour les codes de place, décocher **Compléter les codes courts avec des zéros**
conserve les codes courts, dans la limite de 6 ou 8 caractères. Cette option
s’applique aux prochaines propositions ; elle ne renomme pas les places existantes.

Le sommaire du rapport HTML indique **Validé** avec une bordure vert clair dès
qu’une place est approuvée. Retirer la validation ou modifier la place rétablit
son statut initial. Régénérer les rapports pour recevoir cet affichage.

## Nouveaux parcours — 27 octobre 2026

Deux modules : **01 Préparation GTFS** (nouveau client ou client existant avec
mapping HASTUS) et **02 Diagnostic du réseau** (GTFS + HASTUS ou exports HASTUS).
Les cartes de routes, horaires, scheduling units et rapports sont dans **Outils
complémentaires**. Le thème Épuré possède un interrupteur **Clair / Foncé**.

La préparation conserve les affectations existantes et propose un TP sans place
à une place dont le centre est dans le rayon avant de créer une nouvelle place.
La proximité reste à confirmer selon les contraintes de circulation.

Le panneau **Corrections HASTUS** du diagnostic et de son rapport HTML complet
permet d'éditer rattachements stop–place, références, descriptions et coordonnées.
Dans le rapport, il est masqué au démarrage : le bouton **Corrections HASTUS**
près des exports permet de l’afficher ou de le masquer sans perdre les corrections.
La validation se fait fiche par fiche ; la commande de validation par lot a été retirée.
Les originaux et le GTFS ne sont jamais modifiés. Le projet, le brouillon du rapport
et sa copie HTML sauvegardée conservent les corrections. Une correction dans le
rapport remet les validations en attente. Les cartes et alertes restent l'état
source avant correction : réanalyser les données finalisées après revue.

Sorties proposées :

- `hastus_corrections_format_a_confirmer.csv` : UTF-8 avec BOM, séparateur `;`,
  champs entre guillemets. Colonnes `stop_id`, `stop_description`, `stop_latitude`,
  `stop_longitude`, `place_code`, `place_description`, `place_latitude`,
  `place_longitude`, `place_coordinate_source`, `is_reference_place`
  (**Est une place de référence**, 1/0), `reference_place_code`.
  Les places sans stops ont une ligne avec Stop ID vide. Les valeurs absentes
  restent vides. Les coordonnées de place calculées sont marquées explicitement.
- `hastus_modifications_avant_apres.csv` : changements nets par objet et champ.
- `hastus_note_impact.html` : avant/après, stops rattachés, historique et conséquences
  à vérifier (références, HLP, débuts/fins et horaires). Aucun temps ni voyage n'est
  recalculé. Les effets opérationnels ne sont pas déterminés automatiquement.

**Format d'import HASTUS à confirmer** : vérifier les colonnes, conventions de
coordonnées et script OIR avant réimport, puis tester sur une copie. Les références
inconnues, auto-références, chaînes de références et coordonnées invalides bloquent
l'export. L'extrait client partiel n'inclut pas l'éditeur ni le référentiel complet
de corrections pour éviter d'exposer des données non sélectionnées.

La commande **Stops aux alentours**, placée hors de la surface de chaque carte
y compris en plein écran, montre les stops localisés des fichiers
chargés, dans la fenêtre cartographique, sans changer le cadrage. Cliquer un stop
affiche ID, description, latitude/longitude, routes connues et statut TP (inconnu
si la source manque). Fond et marqueurs partagent le même repère au redimensionnement.
Le mode en ligne nécessite Internet ; le fond vectoriel hors ligne reste limité
à son emprise enregistrée. Régénérer les anciens rapports HTML.

Le bouton **⛶** ouvre la carte seule en plein écran, y compris avec le mode plein
écran du navigateur indisponible sur mobile. Les commandes +/−, recentrage et
flèches, le glissement et le pincement agrandissent le fond et les stops ensemble
(jusqu’à 400 %), sans modifier la vue normale. Aucun fond hors ligne supplémentaire
n’est téléchargé. Recliquez sur le même stop pour fermer son infobulle.
Les imports successifs restent sur la zone de sélection des fichiers.

Recette : `node scripts/test.cjs`, puis
`node scripts/test-map-context-browser.cjs CHEMIN_VERS_PLAYWRIGHT`.

Prototype local proposant un contexte unifié de regroupement géographique des
points horaires. Dans ce contexte, l'utilisateur choisit soit un nouveau client
sans données préalables, soit un client existant avec un export HASTUS.

Les cartes de places proposées proposent **Annuler / Rétablir** (Undo / Redo)
pour les modifications manuelles du code et de la description, à la place du
menu des codes et descriptions suggérés. Chaque place dispose de son historique
pendant la session (100 étapes maximum), sans modifier son rayon ni ses stops.
L’historique n’est pas conservé après rechargement ; les noms restent sauvegardés
par le mécanisme de sauvegarde habituel.

## Démarrage

### Espace privé Supabase (activation serveur requise)

Le portail `portal.html` propose une connexion FR/EN, une bibliothèque privée
et une administration des adresses autorisées. La clé publiée est uniquement
une clé **publishable**, jamais une clé secrète. Les fichiers restent hors de Git.
Voir `supabase/INSTALLATION.txt` et appliquer `supabase/001_private_portal.sql`
avant toute utilisation. Le SQL, la vérification des e-mails et les accès réels
doivent être validés sur le projet avant de charger les données client.
Une inscription seule n'autorise aucun téléchargement. Tous les lecteurs
autorisés partagent la même bibliothèque ; les jetons restent en mémoire.
Révoquer un accès n'efface pas les copies déjà téléchargées.

### Accueil en ligne v14 et scénarios iPad

GitHub Pages ouvre un menu FR/EN : application actuelle, démonstration fictive
de revue, ouverture locale d’un rapport HTML privé et archives v13.12/v13.02/v12/v11/v10.
L'archive v13.12 inclut le dernier correctif publié de tri secondaire. Le lien
ATP Data Cleanup ouvre son dépôt GitHub externe, sans transfert de fichiers.
Les archives ont leur propre base navigateur ; utiliser une copie des dossiers
de travail avec une ancienne version. Le lancement local reste `index.html`.
Le paquet public est construit par `node scripts/build-pages.cjs` à partir d’une
liste explicite de ressources et des tags Git. Aucun dossier `output` ou `tmp`
ni classeur client n’est publié. La démonstration est entièrement fictive :
ses noms, identifiants et coordonnées ne proviennent pas des données OC Transpo.

Pour la revue privée, transférer le rapport HTML sur l’iPad, ouvrir le menu,
choisir « Revue privée · données réelles », sélectionner le fichier puis
« Ouvrir le rapport sélectionné ». Aucun téléversement du rapport n’a lieu.
Les cartes en ligne sollicitent OpenStreetMap. Télécharger une copie HTML
à la fin pour conserver et transmettre les validations ; le brouillon navigateur
reste un mécanisme de reprise, pas une sauvegarde durable.

Recette facultative : `scripts/test-oc-transpo-browser.cjs` accepte le chemin du
module Playwright, l’export des stops et l’export des variantes XLSX. Il utilise
les fonctions de lecture de l’application, vérifie les originaux par SHA-256,
produit les rapports privés FR/EN et le résultat de recette sous
`output/oc-transpo-review/` (exclu de Git). Les contrôles tactiles et résolutions
iPad sont simulés dans Edge ; ils ne remplacent pas un essai Safari sur iPad réel.
`scripts/test-launcher-browser.cjs` vérifie le menu, les cinq versions,
la démonstration et la réouverture locale d’une copie HTML téléchargée.

### Workflows

Le choix du parcours est placé avant les données sources : **01 Préparation GTFS**
et **02 Diagnostic du réseau**. Les cartes de routes et timetables, la comparaison
des horaires, les scheduling units et les rapports sont accessibles dans
**Outils complémentaires**. Les décisions sont conservées pendant la navigation
avec les mêmes données sources ; les rapports utilisent la dernière analyse et
ses réglages de langue, de cartes et de logos.

Le diagnostic HTML HASTUS précise la place de référence de chaque place et le
badge reprend les Stop IDs associés sous une forme compacte (six identifiants,
puis « +N » ; liste complète dans les détails). Le filtre TP s’applique aussi
aux étiquettes sur la carte. Les étiquettes liées n’impliquent aucune réaffectation.
Le rapport précise également le
statut TP des stops selon la source d’analyse. Bleu : TP ; orange : non TP ; gris :
statut inconnu. Les centres de place sont carrés, les propositions portent un
contour violet. Les titres des rapprochements nomment toutes les places proposées.
Les étiquettes compactes distinguent le code principal et la mention « Réf. »
suivie d’une pastille violette pour une place rattachée. Une place de référence
utilise une étiquette violette avec le rôle « Référence » et une seconde ligne
« Rattachées : PLACE1 · PLACE2 ». Sans référence, seul le code est affiché.
Cette présentation est traduite en anglais et reprise dans les cartes et le PDF.
Si une référence est elle-même rattachée dans les données sources, ce lien reste
visible avec la mention « Référence à vérifier », sans valider cette hiérarchie
ni modifier les données.
Les pointillés relient uniquement les rattachements existants dans les données,
pas les regroupements suggérés. Les cartes ajoutent les centres directement liés
lorsque leurs coordonnées sont connues ; une référence absente n’est pas localisée
artificiellement. Ces liens restent visibles avec le filtre TP.
Le guide, l’export CSV et l’aperçu d’impression PDF sont accessibles dans le rapport.
CSV et impression couvrent tous les résultats filtrés, pas seulement la page courante.
L’impression ouvre un aperçu avec un bouton Imprimer / PDF : choisir ensuite
« Enregistrer au format PDF » dans le navigateur. Les fonds en ligne nécessitent
Internet. Le CSV distingue affectations actuelles et propositions non appliquées ;
il s’agit d’un diagnostic, pas d’un fichier d’import HASTUS.

### Revue client du diagnostic HTML

Depuis la v13.12, la liste **Validations principales** est affichée par défaut.
Les stops sans coordonnées exploitables ont une fiche dédiée dans **Liste à part**.
Ils ne figurent pas dans les tableaux de validation géographique ; les données
originales et le détail contextuel des places restent conservés.
Seules les fiches dont le seul motif est **Stops non TP à vérifier**
(**Non-timing-point stops to review**) passent aussi dans cette liste secondaire.
Un regroupement, une référence suspecte ou toute autre alerte reste dans la liste
principale, même si la fiche mentionne également des stops non TP. L'absence de
lien deadhead ou de coordonnées de place n'est plus un motif de mise à part.
Les filtres deadhead et début/fin restent disponibles, indépendamment de ce tri.
Les deux listes restent consultables ensemble, et leurs compteurs sont distincts.

**Validation par lot** regroupe les fiches visibles selon le type, les motifs
de mise à part et les catégories de validation. **Appliquer à tous · Valider**
demande confirmation du nombre concerné. Les filtres et le périmètre TP sont
respectés ; les cas masqués et les autres groupes ne sont pas validés. Le retour
en attente est également confirmé. Chaque fiche garde son événement dans le
journal, sa note et sa préconisation CSched ; aucune affectation n'est modifiée.
CSV et impression suivent la liste et les filtres actifs. L'export client garde
toutes les fiches cochées, même dans l'autre liste. La copie HTML et le brouillon
conservent les validations et le choix de liste. Régénérer les rapports existants.

Seuls **Épuré compact** et **Épuré sombre** sont proposés dans l'application.
Les sauvegardes utilisant Classique ou Gen Z s'ouvrent en Épuré compact.
Les anciennes versions archivées gardent leur présentation d'origine.

L’import facultatif **Matrice deadhead / HLP** se trouve à côté des exports de
stops et de versions de routes. Il accepte le format texte HASTUS fourni :
`linkdt;ORIGINE;DESTINATION;…`, séparé par des points-virgules, sans en-tête.
Les colonnes suivantes ne sont pas interprétées : la présence d’un lien ne
prouve pas sa disponibilité à une date ou dans une plage horaire donnée.
Les codes sont comparés sans distinction de casse et sans supprimer les zéros
initiaux. Les doublons origine/destination sont comptés une seule fois ; un
lien inverse est distinct. Les liens vers soi-même présents dans l’export sont
conservés. Les lignes mal formées sont refusées avec leur numéro.

Chaque fiche indique si ses places ont des liens directs, avec les nombres
**sortants / entrants**, repris dans le CSV et le PDF. Le filtre **Places avec
un lien deadhead direct uniquement**, dans l’application et le rapport, se combine
avec le filtre début/fin. Pour une comparaison, toutes les places doivent avoir
un lien direct ; un cas mixte est exclu entièrement. Les liens d’une place de
référence ne sont pas hérités par les places rattachées.

Sans matrice, le statut est **non renseigné**, pas « aucun lien » ; le filtre
est désactivé. Avec une matrice, l’absence concerne uniquement l’export fourni.
Charger, remplacer ou retirer la matrice ne régénère pas les places et n’efface
pas les décisions. Un fichier invalide conserve l’index précédent. La sauvegarde
de travail contient le nom du fichier et un index compact des liens par place,
pas les temps ni le fichier d’import complet. Régénérer le rapport après mise à
jour de la matrice. Aucun fichier client n’est ajouté au dépôt public.

Le **seuil d’alerte stop–place** se règle dans l’analyse de l’application par
curseur ou saisie numérique, de **0 à 1 000 m** (500 m par défaut).
Il est indépendant du seuil des références et conservé dans la sauvegarde.
Les stops dépassant strictement ce seuil sont signalés sous
**Stops éloignés de leur place** ; leur distance figure dans les tableaux,
les étiquettes cartographiques et le CSV.
La distance est à vol d’oiseau vers le centre de place utilisé par l’analyse.
Ce centre peut être calculé à partir des stops associés : ce n’est ni un trajet
routier ni une garantie de position officielle HASTUS. Les coordonnées absentes
restent « Non disponible », jamais une distance nulle.

Le filtre **Places utilisées en début/fin de voyage uniquement** est disponible
dans l’application et dans le rapport. Les extrémités GTFS sont déterminées par
les plus petites/grandes `stop_sequence` de chaque voyage, indépendamment du
statut TP ; en mode versions de routes, les extrémités proviennent des versions.
Il couvre les voyages du jeu de données, sans restriction à un jour calendaire.
Une fiche comparative reste visible uniquement si chacune de ses places est
utilisée comme début ou fin de voyage. Avec les deux filtres actifs, chaque place
doit satisfaire les deux critères. Les filtres masquent les cas non admissibles,
sans modifier les associations ni les propositions enregistrées.
Sans extrémités identifiées, le rapport désactive le filtre et le signale.

Le sommaire HTML présente une seule ligne par place, triée par code, avec ses
différents types de validation réunis et cliquables. Si un motif concerne
plusieurs fiches, les liens numérotés donnent accès à chacune. Les validations,
notes et préconisations restent propres à chaque cas, sans fusion des décisions.
Toutes les fiches filtrées sont sur la même page, sans pagination. Les corps de
fiche et les cartes ne sont chargés qu’à l’ouverture pour limiter le poids du DOM.
Les références présentes dans les données restent des informations de contexte,
pas de nouvelles propositions d’association.

Le sommaire se replie par clic sur son titre. Décocher **Regrouper par place**
permet de retrouver une ligne par cas. Les filtres sont alignés sur une rangée ;
sur les petits écrans, cette barre défile horizontalement.

Cocher **Proposer au client** sur les fiches à présenter, puis **Exporter la
sélection client · HTML**. Cette sélection est indépendante de la validation et
des filtres : une fiche cochée reste incluse même si un filtre la masque ensuite.
Le fichier autonome n’embarque que les cas sélectionnés, leurs cartes, leurs
données de CSV et leurs événements de revue. Les places de contexte nécessaires
aux comparaisons choisies restent incluses. Les notes et préconisations des cas
retenus sont aussi transmises : les relire avant l’envoi.

**Éléments de la carte** propose des cases par couche (TP, autres stops,
propositions, liens de référence, distances) et par place avec ses stops.
Ces choix allègent uniquement la carte, y compris en revue et en impression :
les données, tableaux et validations restent intacts et ne sont pas anonymisés.
La sélection client, les éléments masqués et les réglages du sommaire sont
conservés dans le brouillon navigateur et le HTML sauvegardé. L’export client
possède son propre identifiant de brouillon, distinct du rapport complet.

Chaque fiche dispose d’une **Préconisation CSched** éditable, séparée de la
**Note de décision**, également accessible dans les détails du mode plein écran.
Les champs sont enregistrés à la sortie de la saisie. Leur modification remet
la fiche à valider. La préconisation est conservée dans le journal avant/après,
le brouillon navigateur, le fichier HTML sauvegardé, les CSV et l’impression PDF.
Les données sources et les affectations ne sont pas modifiées. Régénérer les
anciens rapports pour disposer de ces nouveautés FR/EN.

Recette automatisée spécifique : `node tests/assessment-stop-distance.test.cjs`,
puis `node scripts/test-assessment-stop-distance-browser.cjs CHEMIN_VERS_PLAYWRIGHT`.
Les fixtures sont fictives et les sorties restent dans `tmp/`.

Dans l’application, **Décisions d’affectation** présente aussi un diagnostic
détaillé : références éloignées ou introuvables en premier, places proches sans
référence commune et stops à rattacher. Tous les cas figurent sur une même page,
sans boutons Précédent/Suivant. Filtres et recherche (y compris descriptions et
Stop IDs) permettent de réduire la liste. Les détails et cartes sont préparés
à l’ouverture des fiches pour limiter le chargement initial. Chaque fiche
compare les références actuelles, la distance et le seuil, fournit une carte OSM,
une recommandation et les stops associés avec statut TP et coordonnées.
Les stops sans coordonnées restent dans les listes. Les débuts/fins identifiés
sont signalés sans déduire que les autres stops ne servent jamais d’extrémité.
Les cartes se chargent à l’ouverture des fiches ; aucune fusion ou modification
des références n’est appliquée par ce diagnostic. FR/EN et les thèmes épuré clair et sombre
sont pris en charge.

Dans le rapport HTML, les étiquettes de place sur la carte sont cliquables (également au clavier ou
au toucher) : une fenêtre liste tous les stops associés avec description et
statut TP, même sans coordonnées. Une référence inclut aussi les stops des
places directement rattachées, avec une colonne indiquant leur place réelle.
Le filtre TP est respecté à l'ouverture ; une case permet de consulter tous
les stops dans cette fenêtre sans changer le filtre global ni les affectations.
Les réglages **Étiquettes : Petites / Moyennes / Grandes** et **Contenu :
Compact / Détaillé** s'appliquent aux cartes normales et aux trois vues de revue.
Le mode compact conserve le code et le rôle/référence, sans les lignes de
stops et de places rattachées. Les préférences sont conservées dans le navigateur
et dans le HTML sauvegardé. Régénérer les anciens rapports pour en bénéficier.
Dans toutes les étiquettes de place de la page principale, la description figure
en petit sous le code. Le sommaire regroupe codes, références et descriptions dans
une seule colonne, à côté du type de validation, avec retour à la ligne automatique.

Le rapport propose désormais **Revue plein écran**, avec une grande carte,
un panneau de détails défilant, des flèches de navigation et un bouton
**Valider** également disponible sur les fiches normales. La disposition
**Carte** privilégie la présentation ; **Comparaison** élargit les tableaux.
**Carte maximale**, choisie par défaut sans préférence antérieure, replie le
panneau droit et utilise toute la largeur disponible, avec des bandeaux réduits.
Des pastilles contrastées y affichent les deux codes de place et leur distance
en mètres, pour les références existantes et les rapprochements proposés.
Ces distances sont calculées à vol d’oiseau entre les centres des places,
pas par le réseau routier ; aucune distance n’est inventée si un centre manque.
Le réglage **Distances : Masquées / Petites / Grandes** est commun au mode normal
et aux vues **Carte maximale, Carte et Comparaison**. Il reste mémorisé lors de
la navigation, du rechargement et dans le HTML enregistré ; les grandes pastilles
sont le réglage initial. Régénérer le HTML pour mettre à jour un ancien rapport.
Valider et naviguer restent possibles dans la barre du bas. **Afficher les
détails** rétablit le panneau ; **Agrandir la carte** le replie. Ce choix est
conservé avec les autres préférences, sans recadrer ni couper la carte.
Le panneau droit réserve davantage de largeur aux stops et références : environ
600 px minimum sur un écran de bureau, avec adaptation aux petits écrans.
Les liens vers les places permettent de consulter une fiche liée puis de
revenir avec **↩ Retour**. Échap quitte la revue. Sans autorisation de plein
écran natif, la revue occupe simplement la zone disponible du navigateur.
La carte se redimensionne selon l’espace réellement laissé par le titre,
les commandes et la légende, en conservant ses proportions et l’alignement
des repères OSM. Le cadrage complet reste visible dans les deux dispositions,
y compris après redimensionnement ; une légende très longue défile séparément.

Les cas validés sortent de la file plein écran ; **Tous les cas** permet de
les retrouver et d’annuler leur validation. Les filtres du rapport définissent
la sélection à parcourir. Une validation ne s’étend pas aux fiches liées ni
au périmètre « Tous les stops » si elle a été faite en « TP uniquement ».
Les notes de décision sont facultatives ; modifier une note remet le cas à
valider. Un compte rendu horodaté conserve l’avant/après des validations,
annulations et notes, consultable dans le rapport, exportable en CSV et inclus
dans l’aperçu PDF. Il trace des décisions de revue, pas des corrections GTFS :
les affectations et références sources restent inchangées.

Un tutoriel en sept étapes apparaît à la première ouverture et reste accessible
par **Tutoriel guidé**. Le thème optionnel **Confort visuel** utilise des tons
moins saturés, des fonds doux et aucune animation. Les symboles, légendes et
libellés TP restent présents ; les préférences de réduction des mouvements du
système sont également respectées. Les styles existants restent disponibles.

Les décisions sont sauvegardées automatiquement comme brouillon dans le même
navigateur, si son stockage local est autorisé. Ce brouillon ne remplace pas
le fichier HTML et n’est pas transmis au client avec le fichier d’origine.
**Activer l’auto save** permet, dans un navigateur compatible, de choisir une
copie HTML de travail : les modifications suivantes remplacent ce fichier,
sans téléchargement répété. À chaque réouverture, sélectionner à nouveau le
fichier pour autoriser l’écriture. Les écritures sont sérialisées ; une erreur
ou une modification externe suspend l’auto save et affiche un avertissement.
**Télécharger une copie HTML** reste disponible sans accès direct aux fichiers.
Le HTML enregistré contient le journal et les validations ; le stockage local
reste un confort de reprise, pas une sauvegarde durable garantie.

Tests : `node tests/assessment-review.test.cjs` et
`node scripts/test-assessment-review-browser.cjs CHEMIN_VERS_PLAYWRIGHT`
(Edge installé, profils temporaires et données synthétiques uniquement).

Dans le rapport, le filtre « Stops à afficher » propose tous les stops ou les
timing points uniquement. Le second choix exclut les stops non TP ou de statut
inconnu des fiches, des cartes et des exports CSV/PDF. Les places et références
restent visibles comme contexte ; les catégories et compteurs de l’analyse
initiale ne sont pas recalculés. Le filtre est désactivé si le statut TP est
indisponible. Revenir à « Tous les stops » restaure le contenu complet.

### Version en ligne

Ouvrir [The GTFS Missing Link](https://picardnadien.github.io/assistant-gtfs-hastus/).
Le workflow **Deploy GitHub Pages** teste puis déploie automatiquement chaque
publication sur `main`. Il peut aussi être relancé depuis l’onglet Actions.
La source GitHub Pages doit être **GitHub Actions** dans Settings → Pages.
Seuls les fichiers de l’application et ses ressources sont publiés : ni données
client, ni tests, ni sorties locales. Le tag de version ne déclenche pas à lui
seul un déploiement ; le site suit `main`.

La version en ligne reste une application locale au navigateur. Les fonds OSM
nécessitent Internet ; le relais cartographique de `serve.py` n’est disponible
que via le lancement local. Les autorisations d’accès aux fichiers dépendent
du navigateur. Sauvegarder le travail avant de recharger avec **Ctrl + F5**.

### macOS

Double-cliquer sur `launch.command`. Si macOS bloque le premier lancement,
faire un clic droit sur le fichier, choisir **Ouvrir**, puis confirmer.

Le Terminal doit rester ouvert pendant l'utilisation. `Ctrl+C` arrête le
serveur. Si une ancienne copie utilise déjà le port 8765, le lanceur choisit
automatiquement le prochain port disponible afin d'ouvrir la bonne version.

### Windows

Double-cliquer sur `launch_windows.bat`. Le lanceur utilise automatiquement
`py`, `python` ou `python3`, puis ouvre l'application sur une adresse locale
comme `http://127.0.0.1:8765/`. La fenêtre de commande doit rester ouverte.

Ne pas ouvrir `index.html` directement : l'adresse commencerait par `file:///`
et les serveurs de tuiles OpenStreetMap pourraient refuser les cartes avec une
erreur HTTP 403, faute de référent web valide. Si Python n'est pas installé, le
lanceur ouvre la page officielle de téléchargement de Python pour Windows.

### Ligne de commande

```bash
python3 serve.py
```

Puis ouvrir <http://127.0.0.1:8765>.

L'application fonctionne entièrement dans le navigateur : les fichiers chargés
ne sont envoyés à aucun serveur.

## Espace de travail et sauvegarde rapide

Avant de charger le GTFS, l'utilisateur peut choisir l'un des modes suivants :

- créer un espace local : après sélection d'un dossier parent, l'application
  crée automatiquement un sous-dossier `GTFS_HASTUS_AAAAMMJJ_HHMMSS` ;
- ouvrir un dossier de travail existant ;
- conserver une sauvegarde uniquement dans le navigateur.

Un espace local contient `original/` avec une copie intacte des fichiers du
GTFS, `working/` avec les fichiers courants et `.hastus-workspace.json` qui
pointe vers le fichier d’état `GTFS_HASTUS_Agence_AAAAMMJJ_HHMMSS.json`.
Le nom de l’agence vient de `agency.txt` (sinon « Client ») ; la date et l’heure
sont celles de la sauvegarde, dans le fuseau de l’ordinateur. Ce nom est aussi
affiché dans les espaces récents et dans le statut de sauvegarde. En mode
navigateur, le même libellé identifie l’état conservé, sans fichier téléchargé.
Après une affectation ou un renommage,
`working/stops.txt` et `working/stop_times.txt` sont réécrits automatiquement
dès que les données sont valides. Les espaces récemment ouverts apparaissent
dans la liste de reprise.

Au rechargement, la dernière sauvegarde connue dans ce navigateur est reprise
automatiquement, en comparant les dates de sauvegarde (pas celles d’ouverture).
Les nouveaux espaces encore vides sont ignorés. Pour un dossier local, si
l’autorisation n’est plus accordée, l’espace est présélectionné et un message
invite à cliquer sur **Ouvrir** ; aucune autre sauvegarde n’est chargée à sa place.
Une action commencée pendant cette reprise empêche le remplacement des données.
La reprise nécessite la même adresse de l’application et le même profil de
navigateur. Les récents ne survivent pas à l’effacement des données du navigateur.

Les nouvelles sauvegardes locales écrivent et relisent l’état par blocs pour
éviter la limite « Invalid string length » sur les gros GTFS. Le fichier
`.hastus-workspace.json` reste dans le même dossier ; les anciennes sauvegardes
sont toujours lisibles. Utiliser cette version de l’Assistant (ou une version
ultérieure) pour rouvrir le nouveau format. Une écriture interrompue avant sa
validation conserve le précédent fichier d’état. Après une sauvegarde réussie,
le fichier daté précédent est remplacé, sans accumuler une copie à chaque édition.
Conserver le dossier complet pour pouvoir le rouvrir. Les fichiers `original/`
ne sont pas modifiés par cette évolution.

Tests de sauvegarde : `node tests/workspace-storage.test.cjs`,
`node tests/workspace-save.test.cjs`, `node tests/workspace-restore.test.cjs` et
`node tests/workspace-named-storage.test.cjs`. Pour vérifier un GTFS extrait sans modifier
ses fichiers : `node --expose-gc tests/workspace-real-gtfs.test.cjs "CHEMIN_DU_GTFS"`.

L'accès direct au dossier repose sur le sélecteur sécurisé du navigateur : le
navigateur demande à l'utilisateur de choisir ou d'autoriser le dossier lors
du premier accès ; la reprise réutilise l’autorisation si elle est conservée.
Si cette fonction n'est pas disponible, la sauvegarde dans le
navigateur reste utilisable.

## Navigation et recherche

### Revue client en présentation

Le rapport HTML éditable propose **Revue plein écran** dans son menu de gauche.
Le mode fenêtre reste le rapport normal, sans mode de revue supplémentaire.
Un bouton **Valider cette place** sur chaque fiche normale
partage exactement la même validation et permet aussi de l’annuler. La mise en
page se compacte selon la largeur et la hauteur disponibles : carte et tableaux
côte à côte sur les écrans larges, empilés sur les petites fenêtres, avec un
défilement local pour les longues listes de stops. La hauteur disponible est
recalculée selon la fenêtre, le bandeau et les titres réels de la fiche, sans
réduire artificiellement tout le rapport. Consulter une autre place depuis le
rapport normal reste dans ce rapport, avec un bouton de retour à la fiche initiale.
La revue présente une place
à la fois, sa carte et ses stops, en commençant
par les cas nécessitant une décision. La coche **Choix validé** retire la place
de la file « À traiter » ; le filtre « Toutes » permet de revenir sur ce choix.
Les validations sont indépendantes des catégories initiales du diagnostic.

**Voir une autre place** affiche les alternatives triées par distance avec leur
nombre de stops. La consultation ne réaffecte rien ; le bouton de retour ramène
à la place de départ. Le menu d’affectation habituel reste disponible pour les
corrections. Les flèches précédent/suivant et Quitter restent dans un bandeau
discret. Sans autorisation de plein écran du navigateur, la revue occupe toute
la fenêtre.

Cliquer sur la carte d’une fiche ouvre **uniquement la carte** sur tout l’écran,
avec un cadrage rapproché des stops, leurs identifiants et descriptions dans des
étiquettes lisibles reliées aux points. Les champs, tableaux et commandes de revue
ne sont pas affichés. Recliquer sur la carte revient à la vue précédente, en
conservant la recherche, le défilement et les tableaux ouverts/fermés. Entrée/Espace,
Échap et une croix discrète sont également disponibles. Les cartes hors ligne
réutilisent le fond enregistré (la couverture n’est pas étendue par Internet).
Les affectations et validations restent inchangées ; le mode revue existant
reste accessible séparément depuis son bouton habituel.

Changer le code, la description ou la liste des stops d’une place validée annule
sa validation. Un transfert de stop peut donc remettre les deux places à revoir.
Enregistrer le HTML (ou activer sa sauvegarde automatique) ou exporter le ZIP
conserve les validations ; cocher seul n’écrit pas un fichier. Le compte rendu
et le JSON du ZIP incluent leur état. Le rapport enregistré se rouvre en mode
normal, avec la progression conservée.

Le compte rendu client liste aussi, pour chaque place, les stops actuellement
associés avec leur identifiant et leur description complète. Cette liste suit
les réaffectations du client et accompagne les validations dans le HTML sauvegardé.

Un petit guide français/anglais est proposé à la première ouverture et reste
accessible depuis le menu. La proposition est mémorisée pour ce rapport dans
le navigateur si possible, ainsi que dans le HTML enregistré. Sans stockage
navigateur et sans enregistrement, elle pourra réapparaître.

Le bouton **Tutoriel**, dans le bandeau supérieur, ouvre un guide local en sept
étapes : sources et sauvegarde, regroupement, client existant, cartes et horaires,
journées à importer, validation client et exports. Sa langue suit l’interface.
Le sommaire et les boutons Précédent / Suivant permettent de naviguer ; Fermer
ou la touche Échap ramènent au projet sans le modifier. Le guide ne nécessite
ni GTFS chargé ni connexion Internet.

L’en-tête utilise le logo CSched des rapports et ne contient plus la barre
numérotée « Sources / Analyse / Décisions / Export ». Le choix français/anglais
s’applique aux commandes d’accueil, aux options d’analyse, d’import et de
rapport. Les libellés des données client ne sont pas traduits et la langue
des rapports suit par défaut celle de l’interface. L’option « Langue de
l’interface » reste automatique ; sélectionner Français ou English dans les
options d’un rapport permet de forcer une langue différente.

Les nouveaux projets démarrent avec un rayon de recherche de **200 m**, des
codes de place de **8 caractères**, une disposition de rapport **paysage** et
des cartes HTML **en ligne**. Les réglages explicites des espaces sauvegardés
restent prioritaires. Les anciennes sauvegardes sans réglage de longueur de
code conservent leur ancienne limite de 6 caractères.

Dans « Apparence », **Épuré sombre** conserve l’organisation du thème compact
avec une palette foncée. Le choix est mémorisé dans le navigateur et dans
l’espace de travail. Il ne modifie pas le thème des rapports exportés ni les
couleurs des fonds cartographiques OSM.

L’application s’appelle **The GTFS Missing Link** dans les deux langues. Les
thèmes épuré clair et sombre partagent une typographie Arial/Helvetica sans
empattement, une hiérarchie de titres et des boutons, champs et cartes aux
mêmes arrondis. Les codes techniques gardent leur présentation dédiée.

## Import des scheduling units

Le panneau **Scheduling units**, situé en bas de page après les résultats et
leurs exports, utilise le GTFS chargé ou un `routes.txt`
séparé. Choisir la clé HASTUS : `route_id` (par défaut) ou `route_short_name`.
Cette clé alimente à la fois `scu_identifier` et `scu_route_ids`, sans supprimer
les zéros initiaux. Une unité de type timetable `1100` est créée par route.
La description est `Route <identifiant>`, ou `route_long_name` si cette option
est choisie (avec repli sur `Route <identifiant>` si le nom est vide).

- **Enregistrer dans un dossier GTFS…** : choisir le dossier contenant le
  `routes.txt` correspondant. Les deux fichiers sont écrits dans `hastus_import/`.
  Une confirmation est demandée si ces fichiers existent déjà.
- **Télécharger le ZIP avec les imports** : copie les fichiers GTFS sources et
  ajoute `hastus_import/sched_unit_to_import.txt` et
  `hastus_import/scheduling units.oir`. Cette copie ne reprend pas les corrections
  de places. Avec un `routes.txt` séparé, l’archive contient seulement ce tableau
  et les imports ; ce n’est pas un GTFS complet.

Le script fourni est conservé dans `assets/scheduling units.oir`. L’en-tête du
fichier généré comprend les cinq colonnes attendues, dont `scu_route_ids`, absente
de l’en-tête de l’exemple fourni. Les identifiants vides ou dupliqués bloquent
l’export. Les virgules, guillemets et sauts de ligne dans les champs exportés
sont refusés, car le script ne définit pas de convention d’échappement.
Le format est testé localement ; l’exécution dans HASTUS reste à valider.

Tests : `node tests/scheduling-units.test.cjs` et `node tests/radius-controls.test.cjs`.

## Accès rapide

- une barre fixe permet d'accéder directement au haut et au bas de la page,
  aux sources, aux contextes, à l'analyse, aux conflits, aux places/stops et à
  l'export ; les destinations indisponibles sont désactivées automatiquement ;
- la recherche instantanée accepte un stop, une place, une route, un code ou
  une description et peut être limitée aux stops, places, conflits ou routes ;
- le compteur indique le nombre de résultats visibles, `Effacer` réinitialise
  le filtre, la touche `/` ouvre la recherche et `Échap` la ferme.

## Fichiers attendus

Pour le regroupement géographique, l'écran d'accueil propose maintenant deux
parcours explicites :

- **Utiliser un GTFS** : charger le ZIP ou le dossier GTFS habituel ;
- **Versions de routes + liste de stops HASTUS** : charger uniquement les deux
  exports Excel ou CSV HASTUS. Aucun `stops.txt` ni `stop_times.txt` n'est alors
  requis; les coordonnées viennent de la liste de stops et les timing points de
  la colonne `TP` des versions de routes.

- `stops.txt` du GTFS ;
- `stop_times.txt` du GTFS ;
- pour un client existant, un export CSV ou Excel `.xlsx` HASTUS contenant au minimum
  l'identifiant, la description, la latitude et la longitude du stop. Les
  colonnes de place sont facultatives. Pour un classeur Excel, la première
  feuille est lue automatiquement.
- facultativement, un export CSV ou Excel des versions de routes HASTUS. Les
  colonnes `Stop` et `TP` permettent alors de remplacer `stop_times.txt` comme
  source des timing points; `Position`, la route, la variante et la direction
  servent aussi à repérer les débuts et fins de voyages.

Après chargement, l'écran permet d'associer les colonnes de l'export HASTUS aux
champs attendus. Le séparateur CSV (virgule, point-virgule ou tabulation) est
détecté automatiquement.

La clé d'association utilisée par l'import HASTUS peut être réglée sur
`stop_id` ou `stop_code`.

Dans le contexte de regroupement géographique, une option permet de remplacer
uniquement les `stop_id` techniques au format UUID ou `remix_UUID` par une
séquence numérique configurable, limitée à six chiffres. Les identifiants déjà
lisibles sont conservés. Cette option est désactivée par défaut afin de ne
modifier aucun `stop_id`. Le remplacement est appliqué à `stops.txt`, à
`stop_times.txt` et aux `parent_station`, puis ajouté au rapport de
correspondance des identifiants.

Le mode cartographique demande également `routes.txt`, `trips.txt` et
`shapes.txt`. Le fichier `trips.txt` est indispensable pour relier chaque
`trip_id` de `stop_times.txt` à son `route_id` et à son `shape_id`.

Le GTFS complet peut être chargé une seule fois sous forme de ZIP ou de dossier
extrait. Chaque contexte détecte ensuite automatiquement les fichiers utiles.

## Règles appliquées

### Regroupement géographique

Le choix « Nouveau client » et le choix « Client existant dans HASTUS » sont
réunis dans ce même contexte. L'export HASTUS n'apparaît que lorsque l'option
« Client existant » est sélectionnée. Tant que le fichier n'est pas chargé, un
bouton permet de revenir directement à « Nouveau client ». Après avoir cliqué sur « Regrouper les
points horaires », les places et les stops proposés restent affichés et le
bouton de regroupement est masqué. Ce résultat est conservé lorsque
l'utilisateur consulte les cartes ou la comparaison des horaires, puis revient
au regroupement géographique. Il est également inclus dans la sauvegarde rapide
pour permettre sa reprise après la fermeture du navigateur.

Un interrupteur `Rayon intelligent` calcule un rayon propre à chaque timing
point à partir de la densité géographique, du nombre de voyages, des routes de
`trips.txt` et de la succession des stops dans `stop_times.txt`. Le rayon
général reste le plafond et les arrêts consécutifs d'un voyage ne sont pas
fusionnés au-delà de 45 m. Les rayons calculés, leur moyenne et les données de
trafic utilisées restent visibles et chaque rayon peut encore être ajusté.

Lorsqu'un rayon individuel est réduit, un stop situé hors du nouveau périmètre
est signalé comme orphelin si aucune autre place ne peut l'inclure avec son
propre rayon. Un bouton permet alors de créer uniquement la place de ce stop,
avec les mêmes règles de code et de description que le regroupement initial.
La nouvelle fiche est insérée immédiatement sous la place source sans
recalculer les autres regroupements.

### Client existant dans HASTUS

- lorsque `timepoint` est présent, seuls les `stop_id` ayant au moins une ligne
  `timepoint=1` sont traités ;
- lorsque `timepoint` est absent, les lignes dont `arrival_time` ou
  `departure_time` se termine par `:00` sont considérées comme points horaires ;
- les identifiants de stops HASTUS sont comparés à la clé d'association choisie
  (`stop_id` ou `stop_code`) ; le préfixe technique `:` des identifiants HASTUS
  est ignoré pendant la comparaison ;
- un identifiant retrouvé dans HASTUS est considéré comme le même stop et reste
  inchangé ; seule l'option explicite de renumérotation des UUID peut modifier
  un `stop_id` ;
- les correspondances entre anciens et nouveaux identifiants peuvent être
  téléchargées dans un rapport dédié ;
- un stop HASTUS déjà rattaché conserve sa place par défaut ;
- l'option `Réévaluer les places déjà affectées` conserve cette place comme
  choix initial et propose les autres centres de places situés dans le rayon
  choisi ; les propositions sont classées selon la similarité des descriptions,
  puis selon la distance ; la sélection finale est tracée comme
  `PLACE_REAFFECTEE` dans le rapport lorsqu'elle diffère de la place d'origine ;
- chaque stop à réévaluer possède par défaut une carte OpenStreetMap montrant le
  stop, le rayon de recherche, la place actuelle, les autres places candidates
  et le choix sélectionné ; les cartes visibles sont chargées progressivement pour éviter
  des centaines de requêtes de tuiles simultanées ;
- l'export des versions de routes peut être choisi comme source des timing
  points; l'outil signale alors les stops encore associés à une place mais qui
  ne sont plus TP, en distinguant ceux absents des versions de routes;
- la colonne de place de référence (`Refer.` ou équivalent) est conservée dans
  les recommandations et les rapports;
- les paires de places situées dans le rayon de recherche mais ne partageant
  aucune référence sont proposées pour une référence commune; les stops sans
  place dont une place voisine existe sont proposés pour rattachement;
- les regroupements suggérés sont présentés sous forme de fiches cartographiques
  OpenStreetMap : les stops et centres de places sont différenciés, la relation
  proposée est tracée, et des filtres par type ou distance ainsi qu'une
  pagination de 20 cas facilitent la validation; seules les cartes visibles
  sont chargées afin de préserver les performances;
- un seuil d'alerte distinct, réglable de 0 à 1 000 m, signale les places
  partageant une référence mais trop éloignées, ainsi que les identifiants de
  référence absents de la liste des places;
- les deux diagnostics sont visibles avec un lien OpenStreetMap et peuvent être
  exportés dans `regroupements_suggeres.csv` et `references_eloignees.csv`;
- un rapport PDF graphique « Références suspectes » produit une page paysage
  par anomalie avec les tuiles OpenStreetMap, les centres de places, tous les
  stops associés, leurs coordonnées et une recommandation de correction;
- dans les rapports PDF par stop, la recommandation indique explicitement si
  la place sélectionnée est la place HASTUS actuelle conservée ou une nouvelle
  affectation proposée;
- un stop inconnu reçoit les places voisines triées par distance dans le rayon
  choisi (0 à 1 000 mètres) ;
- une nouvelle place reçoit un code de exactement 6 ou 8 caractères selon le
  réglage « Longueur des codes générés » (8 par défaut). La génération commence
  par trois ou quatre lettres de chacun des deux premiers mots significatifs,
  puis utilise leurs lettres restantes et les mots suivants si nécessaire.
  Si le nom reste trop court, des zéros complètent le code, jamais des `X` :
  `Bay Harbour` produit `BAYHAR` ou `BAYHARBO`, `Main Rd` produit `MAIN00` ou
  `MAIN0000`. Les codes déjà saisis ne changent pas automatiquement et les
  modifications manuelles peuvent rester plus courtes ;
- un réglage initial applique soit les majuscules, soit les minuscules aux codes
  proposés et aux modifications manuelles ;
- une option facultative applique les abréviations officielles de types de rue
  et de points cardinaux de Postes Canada avant de générer le code ;
- les mots de liaison français et anglais (`de`, `du`, `la`, `the`, `of`,
  `and`, `after`, `before`, etc.) ainsi que les abréviations routières `Ave`,
  `Dr`, `Rd`, `St` et `Ad`
  sont ignorés (sauf `St` en préfixe de nom, pour Saint), y compris
  dans la recherche d'une description commune à plusieurs stops : `Marché du
  Canal` produit `MARCAN` et deux noms dont le seul mot commun est `Rd` ne
  créent plus une place nommée `Rd` ;
- en cas de doublon, le dernier caractère est remplacé par `A`, `B`, etc.
  Pour un lieu reconnu ci-dessous, la distinction est insérée avant le suffixe ;
- le `parent_station` exporté contient l'identifiant de la place, conformément
  à GTFS, et une ligne `location_type=1` est créée si nécessaire.

#### Saint et types de lieux

`St`, `St.` et `St-` sont conservés comme Saint au début d’un nom, après un
séparateur d’intersection (`/`, `&`, `@`) ou après un repère tel que `at`,
`before` ou `after`. Un `St` final continue à être ignoré comme Street.
Le préfixe Saint reste attaché au mot suivant pour construire le code.
Exemple : `St Clair Station` reste `St Clair Station` et produit `STCSTN`
en six caractères, `STCLASTN` en huit caractères, ou leurs minuscules.

Les mots de type de lieu sont reconnus avant l’application éventuelle du
catalogue Postes Canada. Conventions des **nouveaux codes générés** :

| Libellés reconnus (français et anglais) | Suffixe |
| --- | --- |
| Station, Stn, gare, gare routière, train/bus/railway/metro station | STN |
| Terminal, terminus, bus terminal | TER |
| Hub, pôle, pôle d’échanges ou de correspondance | HUB |
| Exchange, interchange, échange, échangeur | ECH |
| Transit centre/center, centre de transit ou de correspondance | CTR |

Le type reste dans la description même si un seul stop du groupe le mentionne.
Si plusieurs types sont détectés, la description les conserve et le suffixe
suit l’ordre de priorité du tableau. Les trois caractères du suffixe sont
réservés dans la limite de 6/8 caractères, y compris pour les variantes de code
et les doublons (lettre ou numéro avant le suffixe). La même règle s’applique
à une nouvelle place créée pour un stop orphelin.

Cette reconnaissance est une heuristique textuelle, pas une classification
géographique : `Station Road`, `Terminal Avenue`, `rue de la Gare` et les
stations de police, de pompiers ou de service ne déclenchent pas ces suffixes.
Les cas ambigus restent à valider. Aucun code existant ou nom modifié à la main
n’est recalculé automatiquement ; la saisie manuelle reste libre.

Tests : `node tests/place-naming.test.cjs`.

### Nouveau client — partir de zéro

- aucun fichier HASTUS n'est demandé ;
- tous les stops utilisés comme points horaires sont regroupés selon le rayon
  choisi, entre 0 et 1 000 mètres ;
- tous les stops d'un groupe doivent être situés dans le rayon de chacun des
  autres stops du groupe, ce qui évite les regroupements en chaîne trop larges ;
- une seule place est créée par groupe, notamment pour réunir le stop d'arrivée
  d'un trajet aller et le stop de départ du trajet retour ;
- la description et le code de chaque place proposée restent modifiables avant
  l'export ;
- une liste déroulante rappelle tous les codes et descriptions proposés ; les
  doublons sont signalés dans les champs et bloqués à l'export ;
- un récapitulatif en tête des résultats liste les places comportant une
  description vide ou en double, un code invalide, dupliqué ou déjà utilisé
  comme `stop_id` dans le GTFS ;
- pour chaque description dupliquée, ce récapitulatif détaille les stops
  associés et fournit une nouvelle description suggérée, modifiable puis
  applicable directement ;
- les mentions directionnelles `NORTHBOUND`, `SOUTHBOUND`/`SOUTHBOUD`,
  `WESTBOUND` et `EASTBOUND` sont retirées des descriptions de places générées ;
- un bouton permet d'appliquer en une fois toutes les descriptions suggérées
  visibles dans le récapitulatif des erreurs ;
- après l'application individuelle ou globale d'une nouvelle description, le
  code HASTUS, limité à 6 ou 8 caractères selon le réglage, est régénéré à partir de cette
  description en garantissant son unicité ;
- lorsqu'un code est invalide ou déjà utilisé, plusieurs codes alternatifs sont
  proposés à partir des mots significatifs de la place et de ses stops ; un
  clic applique le code retenu ;
- chaque place proposée affiche une mini-carte OpenStreetMap avec ses stops,
  son centre calculé et le cercle correspondant au rayon de recherche ;
- seuls les autres stops définis comme timing points et visibles à l'extérieur
  du rayon sont affichés en bleu afin de repérer les points proches oubliés ;
  leur description est inscrite directement sur la carte ;
- un curseur et un champ numérique propres à chaque place permettent d'ajuster ce rayon entre 0 et 1 000 m
  sans modifier celui des autres places ; le rayon général reste utilisé pour
  le regroupement initial ;
- après un premier regroupement, toute modification du rayon général fait
  réapparaître le bouton de regroupement ; le résultat actuel reste visible
  jusqu'au lancement volontaire du nouveau calcul ;
- lorsqu'un rayon individuel est agrandi, les timing points d'autres places qui
  entrent dans ce rayon apparaissent en rose et sont signalés comme conflits
  potentiels ; l'utilisateur peut les réaffecter à la place courante ;
- une liste consolidée des stops en conflit apparaît en tête des résultats ; un
  clic sur un stop fait défiler la page jusqu'à sa place d'affectation actuelle
  et la met temporairement en évidence ;
- chaque conflit possède une carte OpenStreetMap montrant les places possibles
  et leurs rayons avec un remplissage coloré à 50 % ; la ligne reprend la
  couleur de la place d'affectation et se recolore après une réaffectation ;
- un bouton permet aussi d'afficher tous les stops en conflit, toutes les
  places possibles et leurs différents rayons sur une seule carte ; les cas
  reliés par une place commune sont organisés en groupes de conflit connexes ;
- chaque groupe de conflit peut être sélectionné pour recentrer la carte sur
  ses rayons et ses stops ; des listes déroulantes sous la carte permettent
  alors de modifier directement la place de chaque stop du groupe ;
- après une réaffectation, le groupe initial reste ouvert avec les mêmes stops
  et places afin de poursuivre l'analyse ou de revenir au choix précédent,
  même lorsque le conflit courant vient d'être résolu ;
- les cartes de conflits se déplacent par glisser-déposer et se zooment avec
  la roulette ou le pavé tactile ; des boutons de zoom, de déplacement et de
  recentrage sont également disponibles, et la vue est conservée pendant les
  réaffectations du groupe ;
- le mode `Résolution plein écran 4K` transforme la page en poste de travail
  dédié : grande carte à gauche, groupes, menus d'affectation et validation à
  droite ; toutes les décisions sont conservées en quittant le plein écran ;
- dans ce mode, les boutons `Groupe précédent` et `Groupe suivant` ainsi qu'un
  compteur permettent d'enchaîner les groupes sans revenir à la vue globale ;
  le premier et le dernier arrêtent naturellement la navigation ;
- un petit bouton `Valider` marque individuellement un groupe comme analysé ;
  il est disponible sur la tuile du groupe et directement à côté de sa carte ;
  un second clic annule cet état, qui est conservé par la sauvegarde rapide ;
- une liste déroulante propre à chaque stop en conflit permet de choisir
  directement une autre place possible ; la sélection déplace le stop et
  recalcule immédiatement tous les conflits ;
- une réaffectation retire toujours le stop de son ancien groupe avant de
  l'ajouter au nouveau, afin qu'il conserve un seul `parent_station` ;
- chaque stop dispose d'une liste des autres places proposées dont le centre se
  trouve dans le rayon choisi ; il peut être réaffecté en cas de chevauchement,
  avec recalcul immédiat des groupes et de leurs coordonnées.
- dès que toutes les places sont valides et que la sauvegarde rapide est à
  jour, une section propose des pamphlets horaires par route, direction et
  `service_id` ;
- ces horaires affichent uniquement les heures de passage aux timing points,
  avec les codes place (6 ou 8 caractères maximum), un schéma monochrome sommaire, un
  filtre par route et une mise en page imprimable.

### Cartes des points horaires par route

- à l'ouverture du contexte Cartes, l'affichage par défaut est la carte unique
  de toutes les routes avec les libellés `stop_code` ;
- les passages définis comme points horaires sont reliés à leur route par
  `trips.txt` ;
- tous les shapes utilisés par une route sont superposés sur un fond
  OpenStreetMap ;
- chaque point horaire peut afficher au choix sa description (`stop_name`), son
  `stop_code`, son `stop_id`, ou aucun libellé pour alléger la carte ;
- le choix général peut être remplacé indépendamment sur chaque route ;
- chaque carte se déplace directement par glisser-déplacer et se zoome à la
  roulette ou par pincement sur un pavé tactile Apple ; le défilement à deux
  doigts parcourt la carte et les boutons restent disponibles ;
- le déplacement est limité pour qu'une partie de la route reste toujours
  visible ;
- les cartes peuvent être exportées en SVG ou imprimées/enregistrées en PDF ;
- la couleur GTFS `route_color` est utilisée lorsqu'elle est disponible ;
- un fond OpenStreetMap, une flèche du nord et une échelle métrique sont
  intégrés à la carte ;
- chaque carte de route peut être téléchargée au format SVG.
- l'utilisateur peut choisir des cartes séparées, une carte unique de toutes les
  routes avec légende, ou les deux affichages.
- dans la carte unique, chaque route possède un sélecteur à trois états pour
  l'afficher en trait plein, à 50 % de transparence ou la masquer ; la liste
  latérale affiche le `route_id` et propose aussi les actions Tout masquer,
  Tout à 50 % et Tout afficher ;
- chaque carte peut être ouverte en plein écran et refermée avec son bouton ou
  la touche Échap.

### Comparaison des horaires

Le contexte 03 propose désormais un **plan de dates à importer dans HASTUS** :
une date représentative par horaire distinct du réseau, avec les jours de la
semaine concernés, toutes les dates de circulation et les services actifs à
la date suggérée. Par exemple, si le mercredi comporte d’autres heures que
le lundi/mardi/jeudi/vendredi, une date de mercredi est proposée en plus de
la date du service courant, même si le nombre de voyages est identique.

Les ajouts et suppressions de `calendar_dates.txt` sont appliqués avant la
comparaison. Les services sans `calendar.txt` sont également pris en charge.
Les jours sans voyage sont signalés mais ne proposent pas d’import.
L’horaire le plus fréquent sert de référence ; les autres profils indiquent
les routes différentes et les définitions de voyages ajoutées/retirées.
Un voyage modifié compte comme une suppression et un ajout, pas comme un
départ supplémentaire. Les variations ponctuelles et récurrentes sont séparées.

La comparaison porte sur toutes les routes, tous les arrêts (pas seulement
les TP), leurs heures, l’ordre de passage, les attributs des voyages et les
plages de fréquence. Les identifiants de voyage/service seuls sont ignorés,
mais les blocs et shapes distincts sont conservés par prudence. Les autres
tables GTFS (transferts, tarifs, etc.) ne sont pas comparées. Les services par
intervalle sans départs fixes et les heures manquantes demandent une revue.

La date suggérée privilégie un jour sans exception explicite, puis le jour
de semaine le plus fréquent du profil et sa première occurrence. Le bouton
**Voir cette journée** ouvre son aperçu ; l’étoile du calendrier repère les
dates proposées. Le **plan d’import CSV** conserve toutes les dates exactes :
la première et la dernière date ne constituent pas une période continue de
circulation. La section et le CSV suivent la langue de l’interface.

Il s’agit d’une aide à la décision sur l’ensemble de la période du GTFS, pas
d’un import automatique. Dans HASTUS, choisir les dates proposées puis vérifier
l’affectation des horaires au calendrier selon les règles de l’installation.
Aucun GTFS ni horaire source n’est modifié.

Après un clic sur **Voir cette journée** (ou sur une date du calendrier), une
**synthèse par route** affiche les voyages à départ fixe, leur répartition par
direction 0/1/non renseignée et les plages de service par fréquence sans départs
fixes. Les départs `exact_times=1` sont développés ; les services par intervalle
restent séparés. Seules les routes actives ce jour figurent dans le tableau.

Le petit bouton **PDF** sur chaque ligne ouvre un aperçu imprimable de cette
route et de cette date, dans un style **horaire de travail épuré**, inspiré
du modèle de la route 333 : deux directions côte à côte, séparation centrale,
codes des places à l’horizontale et colonnes voyage/route aux
extrémités. Les variantes compatibles partagent une grille de points ordonnée ;
les points non desservis apparaissent en pointillés. Les boucles conservent les
passages répétés. HW reste calculé au premier point de chaque parcours.
Cliquer ensuite sur **Imprimer / Enregistrer en PDF**.
Le format Letter est portrait pour les petites grilles et paysage pour les
routes avec davantage de points ; les grandes grilles sont paginées. Les codes
proviennent des affectations courantes du regroupement, puis de working/stops.txt
si disponible, puis du GTFS chargé (code de la station parente, sinon parent_station).
Un stop sans place affiche « — » : son stop_id reste dans la légende, jamais
présenté comme un code de place. La légende donne les descriptions complètes.
Le sélecteur **AM/PM / Military (24 h)** dans l’aperçu commute entre 615a/125p
et 06:15/13:25, y compris les plages de fréquence. Le PDF conserve le mode choisi ;
un suffixe +1 signale le lendemain sans changer le jour de service GTFS.
Le numéro de voyage affiché utilise trip_short_name s’il existe, sinon trip_id ;
la colonne bloc n’est pas affichée. Les métadonnées HASTUS absentes (booking, scénario,
crew schedule) ne sont pas inventées. Le tri est indépendant par direction :
des voyages placés sur une même ligne ne constituent pas un enchaînement garanti.
Les longues grilles sont réparties sur plusieurs pages sans supprimer de voyages.
La direction non renseignée reste séparée et les plages par fréquence ont leur
propre tableau. Les voyages sans timing point sont signalés comme absents du PDF ;
le bouton est désactivé si aucun voyage de la route n’en possède. La synthèse et
l’aperçu PDF suivent la langue de l’interface, sans charger de cartes réseau.

Tests : `node tests/service-import-plan.test.cjs` et
`node tests/day-route-summary.test.cjs`.

- `calendar.txt` définit les services hebdomadaires et leurs périodes ;
- `calendar_dates.txt`, lorsqu'il est présent, ajoute ou supprime les services
  exceptionnels ;
- le nombre de voyages est calculé pour chaque date et chaque `route_type` ;
- les variations sont affichées dans un calendrier mensuel interactif ; le
  choix d'une date affiche le timetable applicable à cette journée ;
- les services par fréquence utilisent `frequencies.txt` lorsqu'il est présent ;
- un CSV quotidien détaillé et un timetable de préparation HASTUS sont générés ;
- le timetable ne contient que les identifiants, descriptions et heures de
  passage des stops définis comme timing points. Les arrêts intermédiaires sont
  exclus.

Le format d'interface HASTUS exact dépend du fichier de contrôle configuré chez
le client. Le timetable généré contient les champs nécessaires à son adaptation,
mais ne prétend pas être directement importable sans cette définition.

### Timetables du dossier working

Ce contexte devient disponible sur la page principale dès que `working/stops.txt`
contient au moins un `parent_station`. Il utilise directement ces codes de place
et n'affiche que les heures de passage aux timing points. `routes.txt`,
`trips.txt` et `stop_times.txt` doivent être présents dans le GTFS chargé pour
produire les grilles par route.

### Apparence et langue de l'accueil

Le menu permanent **Apparence** propose quatre styles : **Classique**, **Gen Z**,
**Épuré compact** et **Épuré sombre**. Le style épuré réduit l'en-tête, utilise une palette olive/lime
et des boutons à coins arrondis en diagonale, avec les sources et l'espace de
travail côte à côte lorsque la largeur le permet. Les fonctions sont conservées.

Le sélecteur **Langue de l'accueil** traduit l'en-tête, la navigation, les choix
de sources et de contexte en français ou en anglais. Les écrans d'analyse
existants ne sont pas entièrement traduits. La langue des rapports suit celle de
l’interface par défaut, avec un choix explicite FR/EN possible. L'apparence et la langue sont conservées localement et
dans les sauvegardes de travail ; les anciennes sauvegardes restent compatibles.

## Résultats

- `stops_enrichi.txt` : fichier GTFS modifié ;
- `stop_times_enrichi.txt` : horaires utilisant les nouveaux identifiants ;
- `correspondance_stop_id_hastus_gtfs.csv` : traçabilité des identifiants
  régénérés ;
- `rapport_affectations.csv` : décision et distance par point horaire ;
- `rapport_stops_par_place.csv` : vue inverse regroupant tous les stops par
  place, avec compte des timing points et place de référence ;
- `stops_avec_place_sans_timing_point.csv` : stops toujours associés à une
  place, mais non utilisés comme timing points ;
- `places_a_creer.csv` : nouvelles places à créer dans HASTUS, avec les
  identifiants et les descriptions de tous les stops regroupés par place.

Le bouton **Rapport client PDF** ouvre une version imprimable avec l'identité
CSched et OC Transpo. Chaque stop commence sur une nouvelle page afin de
faciliter la validation et l'annotation par le client. Chaque page comprend sa
carte OpenStreetMap. Un sélecteur permet de produire séparément le rapport de
tous les stops, celui des stops ne nécessitant aucune intervention ou celui des
stops à évaluer.

Dans le module de regroupement géographique, le bloc **Rapport de validation**
produit également un document centré sur les places :

- une place par page, en disposition portrait ou paysage ;
- un sélecteur de langue permet de produire le même rapport complet en
  français ou en anglais; le choix est conservé dans la sauvegarde de travail ;
- le logo CSched et l'identité du client détectée dans `agency.txt` ;
- la possibilité de remplacer cette identité par un logo local PNG, JPEG ou
  WebP, sans envoyer l'image sur Internet ;
- le code, le nom, le centre et le rayon de chaque place ;
- une première page de synthèse qui affiche d'abord les places nécessitant une
  décision, puis celles sans décision, avec le code et la description de la
  place ainsi que le `stop_id` et la description complète de chaque stop
  associé; les textes longs reviennent automatiquement à la ligne ;
- le tableau des places sans décision reste sur la première page seulement si
  les deux tableaux y tiennent; sinon il commence automatiquement sur la page
  suivante, avec une typographie de synthèse agrandie ;
- les fiches détaillées des places nécessitant une décision avant les autres,
  avec un classement alphabétique par code à l'intérieur de chaque catégorie ;
- tous les stops associés avec leur description, leur distance et leurs
  coordonnées ;
- les stops d'autres places situés dans le rayon et, facultativement, ceux qui
  se trouvent jusqu'à 100, 150, 250 ou 500 mètres au-delà du rayon, avec le
  code et le nom de leur place actuelle dans le tableau détaillé ;
- une carte OpenStreetMap affichant directement les `stop_id`.

Le rapport s'ouvre dans la fenêtre d'impression du navigateur. Choisissez
**Enregistrer au format PDF** pour créer le fichier final. Le nom proposé pour
la sauvegarde contient le nom du client lu dans `agency.txt`.

Le même panneau permet aussi de télécharger un rapport HTML interactif en
français ou en anglais. Ce fichier s'ouvre directement dans un navigateur sans
relancer l'Assistant. Il contient une table des matières cliquable, une
recherche par place, code ou stop, des filtres selon le besoin de décision et
un lien de retour au sommaire sur chaque fiche. Les styles et le logo CSched
sont intégrés au fichier. En mode hors ligne, l'Assistant télécharge à la génération
les seules données vectorielles OpenStreetMap nécessaires, dessine des cartes
fixes avec les stops, les rayons et les détails, puis les intègre au fichier :
le rapport peut ensuite être consulté sans connexion Internet. L'attribution
OpenStreetMap et la licence ODbL restent visibles. Par défaut, les cartes sont
chargées en ligne, avec un cadrage fixe : le zoom et le
déplacement sont désactivés à la souris, au toucher et au clavier pour conserver
l'alignement du fond OSM avec les stops et les rayons. La navigation du rapport
et les corrections de places restent disponibles. Lancez l'outil avec
`launch_windows.bat` : le serveur local relaie les requêtes de données OSM et
essaie automatiquement un second fournisseur si le premier est indisponible.

### Rapport HTML — diagnostic des clients existants

Après l’analyse d’un client existant (GTFS + export HASTUS, ou versions de routes
+ liste de stops HASTUS), le panneau **Rapport de validation** propose aussi
**Rapport HTML · Diagnostic HASTUS**. Ce rapport autonome en consultation seule
reprend les options FR/EN, de thème et de cartes fixes en ligne ou hors ligne.
Il ne remplace pas le rapport modifiable de validation des places.

Les références trop éloignées ou introuvables apparaissent en premier, avec
les places concernées, les stops physiques, la distance, le seuil et une
recommandation. Toutes les places sont ensuite classées par priorité : références
suspectes, données incomplètes, regroupements, affectations, créations, stops non TP
à vérifier et absence d’intervention détectée. Une place n’est comptée qu’une
fois, mais conserve tous ses types d’alerte et apparaît dans chaque filtre pertinent.
Les codes sont triés dans chaque catégorie. Les places sans coordonnées sont
conservées avec un avertissement plutôt qu’exclues du rapport.

Les affectations HASTUS actuelles et les propositions de l’Assistant sont
présentées séparément : aucune modification n’est appliquée par ce diagnostic.
Le sommaire cliquable, la recherche et les filtres facilitent la revue ; les
fiches sont paginées par 12 et les cartes chargées à l’ouverture des fiches.
Les horaires GTFS ne sont pas dupliqués dans ce rapport. Les cas sans alerte ne
constituent pas une validation automatique des choix opérationnels du client.

Test : `node tests/report-existing.test.cjs`.

### Module indépendant : cartes des routes et timetables

Le panneau **Cartes des routes et timetables**, sous le choix du contexte,
ouvre un module autonome en pleine largeur ou télécharge son propre rapport HTML.
Il utilise le GTFS chargé, sans nécessiter d’analyse géographique ni de génération
de places. Ses options de langue (FR/EN), thème et cartes sont indépendantes.
Le rapport HTML client propose également deux sections via des boutons en haut :
**Places à valider** et **Routes et timetables**. Les listes, compteurs et filtres
de validation concernent uniquement les places. Le réseau est chargé seulement
à l’ouverture de sa section ; la première route est sélectionnée pour éviter
d’afficher d’un coup tous les horaires d’un grand réseau. Le filtre permet ensuite
de choisir une autre route ou toutes les routes.
Les rapports HTML déjà téléchargés doivent être régénérés pour cette séparation.

Pour les gros GTFS, les horaires et fichiers annexes sont intégrés en CSV gzip,
sans perte, au lieu de millions d’objets JSON. Ils sont décompressés seulement
pour consulter le réseau ou exporter. Les exports GTFS sont préparés dans un
worker, hors du traitement de l’interface ; aucune connexion n’est nécessaire.
Les menus d’affectation chargent leurs alternatives triées par distance à leur
ouverture, et les fiches hors écran ne sont pas peintes immédiatement.
Utiliser une version récente de Chrome ou Edge permettant les flux gzip et les
workers locaux. La génération des fonds OSM nécessite toujours Internet.

Le module réseau comprend :

- filtre par **date de service**, route et direction, boutons veille/lendemain ;
- timetables utilisant le **même moteur que le module 03**, à l’écran et dans
  l’export PDF : grille condensée, deux directions côte à côte, codes de place
  horizontaux, headways et sélecteur AM/PM / Military (24 h), sans colonne bloc.
  Les variantes partagent la grille ordonnée ; une direction non renseignée
  reste distincte. En vue toutes routes, ouvrir la section Timetable d’une
  route pour la charger. Chaque route reste indépendante dans le PDF global ;
- prise en compte de `calendar.txt` et des ajouts/suppressions de
  `calendar_dates.txt`, y compris un GTFS avec uniquement ce dernier fichier ;
- grilles regroupant les variantes d’une direction, avec un voyage par ligne
  et un timing point par colonne ; codes de place en en-tête et descriptions
  complètes dans la légende ;
- colonne **Headway** à gauche : intervalle avec le voyage précédent au premier
  stop affiché du même parcours, en minutes et secondes si nécessaire. Le
  premier voyage ou une heure manquante affiche `—`. Le calcul respecte les
  filtres et les heures GTFS au-delà de 24 h ;
- affichage des seuls timing points par défaut, avec une case pour afficher
  tous les stops. Les TP viennent de la source choisie dans l'Assistant ;
  sans indicateur `timepoint`, l'estimation par secondes `:00` est signalée ;
- conservation des heures après minuit, par exemple `25:02:00`, dans leur jour
  de service GTFS, sans les déplacer au lendemain ;
- départs fixes de `frequencies.txt` développés lorsque `exact_times=1` ; sinon
  affichage des plages et intervalles sans inventer des départs à heure fixe ;
- une carte fixe par route avec tous ses shapes et les coordonnées physiques
  de ses stops. Cette carte représente toute la route et ne change pas avec la
  date. Sans `shapes.txt`, seuls les stops sont affichés.

En mode hors ligne, les fonds OSM des routes sont préparés à la génération,
comme ceux des places. La génération nécessite Internet et peut prendre plus
de temps pour un grand réseau. Les cartes SVG et les données horaires sont
ensuite intégrées au HTML sans scripts externes ; les filtres fonctionnent
hors ligne. En mode connecté, les fonds OSM restent fixes et non manipulables.

Les noms et associations proviennent du GTFS chargé, y compris les places déjà
présentes dans ce fichier. Pour consulter des corrections retournées par le client,
chargez son GTFS finalisé dans l’Assistant. Le module est en consultation seule :
il ne modifie ni les places ni le GTFS. **Enregistrer le rapport HTML** conserve
la date et les filtres sélectionnés dans une nouvelle copie du rapport réseau.
Sans calendrier exploitable, les horaires par date sont indisponibles et un
message l'indique ; les cartes restent accessibles. Les seuls exports de
versions de routes HASTUS ne fournissent pas les horaires datés d'un GTFS.

Les boutons **Exporter Excel** et **Exporter PDF** utilisent la date, la route,
la direction et le choix « points horaires seulement » du rapport. Ils reprennent
les noms de places et affectations du GTFS chargé, sans changer les heures.

- **Excel** télécharge un vrai fichier `.xlsx`, utilisable hors ligne, avec une
  feuille par parcours/direction et une feuille pour les plages de fréquence.
  Les identifiants restent du texte, les heures des valeurs Excel au format
  `[h]:mm:ss` (donc sans retour à zéro après 24 h), les headways des minutes
  numériques. Les en-têtes et deux premières colonnes sont figés.
- **PDF** ouvre un aperçu épuré dans le rapport. Cliquer sur
  **Imprimer / Enregistrer en PDF**, puis choisir **Enregistrer au format PDF**
  dans le navigateur. La mise en page Lettre reprend celle du module 03 :
  deux directions côte à côte, codes de place horizontaux et grille compacte.
  Le format portrait ou paysage s’adapte au nombre de points ; un export de
  plusieurs routes utilise le paysage. Les voyages sont répartis sur autant de
  pages que nécessaire, en conservant chaque route séparée. Les directions non
  renseignées restent distinctes. Le sélecteur AM/PM / Military (24 h) règle les
  heures dans l’aperçu et à l’impression ; le suffixe `+1` indique le lendemain.
  Le headway reste calculé au premier point du parcours complet.
- Les services à fréquence sans départs fixes restent une liste de plages et
  d'intervalles dans les exports, sans inventer d'horaires précis.

Dans les options de génération, **Thème du rapport HTML** propose **Épuré compact**
(blanc, olive et lime, boutons à coins diagonaux) ou **Classique**. Ce choix est
indépendant du thème de l'application et de la langue. Il est conservé dans la
sauvegarde de travail, le HTML corrigé et le ZIP de retour. Les exports de timetables
utilisent toujours le style épuré. Les anciens rapports doivent être régénérés.

### Corrections du client dans le rapport HTML

Régénérez le rapport après une mise à jour de l'Assistant : les anciens fichiers
HTML ne changent pas automatiquement. Les filtres « Toutes », « Décision requise »
et « Sans décision » agissent sur le sommaire, les liens et les fiches. Les
catégories restent celles du diagnostic initial, et ne constituent pas une
validation automatique après modification.

La longueur maximale choisie est conservée dans la sauvegarde de travail et dans
le rapport HTML exporté. Les sauvegardes anciennes utilisent 6 caractères par
défaut. Changer ce réglage ne renomme ni ne tronque les places existantes : après
un retour de 8 à 6, les codes trop longs sont signalés et doivent être corrigés
avant l'export. Le réglage de casse reste indépendant.

Les champs de code et la vue de regroupement sont élargis pour afficher huit
caractères sans les couper, dans les trois thèmes. Les cartouches et la navigation
des nouveaux rapports HTML disposent également de plus de largeur. Les codes
et leur casse ne sont pas modifiés ; régénérer les anciens rapports pour profiter
de cette présentation.

Dans chaque fiche, le client peut modifier le code (1 à 6 ou 1 à 8 lettres ou
chiffres selon le choix initial, casse conservée) et la description de la place. La liste « Place attribuée » de
chaque stop permet de choisir une autre place du rapport. Les listes de stops,
compteurs, distances et repères cartographiques sont actualisés, sans déplacer
les coordonnées physiques des arrêts. Le fond de carte et son cadrage restent
fixes : un message signale les arrêts réaffectés en dehors du cadrage.

Les menus « Place attribuée / Assigned place » proposent les places par distance
croissante, avec la distance à vol d'oiseau du stop au centre de la place en mètres.
Ces menus sont aussi disponibles dans le tableau des stops hors périmètre.
Le bouton « Annuler la dernière modification / Undo » de chaque fiche annule une
modification à la fois (code, description ou affectation effectuée depuis cette
fiche), sans réinitialiser les autres places. Une saisie continue dans un champ
compte comme une modification. Si le même stop a ensuite été modifié ailleurs,
il faut annuler cette dernière affectation d'abord. L'historique d'annulation est
conservé dans le HTML corrigé, y compris celui contenu dans le ZIP de retour.

Lors d’une recherche, la fiche en cours d’édition reste affichée même si le code
ou la description ne correspond plus au texte recherché. Changer la recherche
ou le filtre recalcule la sélection. Le compte rendu montre les modifications ;
la liste complète **Validation des places / Place approvals** est repliée par
défaut et dispose d’une commande Afficher/Masquer. Les stops y sont présentés
en ligne compacte, avec un statut de validation sans retour à la ligne.
Les codes et descriptions de cette liste ouvrent leur fiche, même si la recherche
la masquait. Un stop ouvre la fiche de sa place actuellement affectée, y compris
après réaffectation. Le bouton de statut est ambre en attente et vert après
validation ; il utilise la même validation que la fiche et le mode revue.
Recliquer sur un statut validé demande confirmation avant de le remettre en attente.

Le `GTFS_finalise.zip` contient aussi `hastus_import/places/places.csv` et
`hastus_import/places/place - GTFS DESC.oir`. Le CSV reprend toutes les places
du rapport, avec leurs codes et descriptions finaux, triées par code, selon
le modèle `Keyword;plc_identifier;plc_description` (UTF-8, lignes CRLF).
Le script OIR fourni est inclus à l’identique. Son modèle ne précisant pas
d’échappement, les points-virgules, guillemets et retours à la ligne dans les
champs sont signalés et bloquent le ZIP, sans altérer les données.
L’import effectif dans HASTUS reste à valider. Régénérer les anciens rapports
pour bénéficier de ces corrections ; les rapports déjà envoyés ne se mettent
pas à jour automatiquement.

Dans les options de génération, **Simplifier le retour client** est coché par
défaut : les téléchargements séparés de `stops.txt` et `stop_times.txt` sont
masqués. Décocher cette option pour les rendre disponibles. Ce choix est conservé
dans la sauvegarde de travail et le rapport exporté.

- **Télécharger le ZIP de retour client** regroupe le rapport HTML corrigé,
  `GTFS_finalise.zip` (le GTFS complet mis à jour), un journal des modifications
  JSON et un fichier d'instructions. Le client transmet cette archive au chargé
  de projet, qui révise les changements avant d'utiliser le GTFS dans sa procédure
  d'import HASTUS. Aucun fichier source n'est écrasé.
- **Activer la sauvegarde automatique** : dans un navigateur compatible (notamment
  Chrome/Edge), choisir un fichier HTML de travail et autoriser son écriture.
  Les modifications sont ensuite enregistrées dans ce même fichier après environ
  deux secondes d’inactivité, sans téléchargement de copies successives. Garder
  le rapport initial séparément. L’indicateur confirme l’écriture, signale les
  changements en attente ou une erreur ; **Suspendre / Reprendre** contrôle l’autosave.
- **Enregistrer maintenant** force l’écriture dans le fichier choisi. Sans fichier
  connecté, ce bouton ouvre le sélecteur et active la sauvegarde. Après fermeture
  ou rechargement, ouvrir la copie de travail puis la sélectionner à nouveau pour
  réautoriser l’écriture : aucun accès au disque n’est activé silencieusement.
- **Télécharger une copie HTML** reste disponible, y compris lorsque l’écriture
  directe est indisponible. Il n’y a pas de dépendance au stockage du navigateur.
  Un téléchargement n’actualise pas le fichier de travail connecté.

Les écritures sont sérialisées ; les changements effectués pendant une sauvegarde
restent en attente jusqu’à leur propre enregistrement. Une erreur suspend l’autosave
et conserve l’alerte avant fermeture. Si le fichier a changé ailleurs, l’écriture
est bloquée : télécharger une copie et comparer les versions avant de poursuivre.
Ne pas travailler sur le même fichier depuis plusieurs onglets. Les brouillons
HTML conservent aussi les saisies invalides pour éviter leur perte ; les contrôles
de validité continuent à bloquer les exports GTFS, indépendamment de la sauvegarde.
Le ZIP final reste une action explicite, non régénérée à chaque modification.
Régénérer les anciens rapports pour bénéficier de cette fonctionnalité.

Test : `node tests/report-autosave.test.cjs`.

- **Télécharger stops.txt** produit les places renommées et les nouvelles
  associations `parent_station`. Les identifiants des stops physiques sont conservés.
- **Télécharger stop_times.txt** conserve les horaires, séquences et colonnes du
  GTFS enrichi à la génération du rapport. Une réaffectation de place ne remplace
  pas les stops physiques des voyages par des places.

Le rapport corrigé commence par un compte rendu avant/après : codes et
descriptions des places modifiés, puis stops réaffectés avec leur ancienne et
leur nouvelle place. La comparaison reste basée sur le rapport initial après
plusieurs sauvegardes. Les modifications annulées ne sont pas comptées et un
renommage seul n'est pas présenté comme une réaffectation des stops.

Le ZIP nécessite le GTFS complet chargé à la génération (ZIP ou dossier),
notamment `agency.txt`, `routes.txt`, `trips.txt`, `stops.txt`, `stop_times.txt`
et `calendar.txt` ou `calendar_dates.txt`. Les fichiers GTFS TXT et GeoJSON sont
embarqués dans le rapport et conservés dans le GTFS finalisé. Les références aux
identifiants de stops/places sont adaptées dans les tables annexes concernées,
par exemple `transfers.txt`, `pathways.txt` et `translations.txt`. Les fichiers
non concernés sont recopiés sans modification. Le rapport peut donc être plus
volumineux. La préparation du ZIP ne nécessite ni Internet ni bibliothèque externe.

En cas de doublon, de code invalide, de collision ou de référence incohérente,
l'export est bloqué avec un message. Les exports séparés restent bloqués si un
renommage nécessite aussi de modifier une table annexe : utiliser alors le ZIP.
Pour les exports séparés, remplacer les deux fichiers dans une **copie** du GTFS
d'origine. Un rapport sans GTFS complet reste modifiable et sauvegardable en
HTML, mais l'export ZIP est indisponible. Ces contrôles ne remplacent pas une
validation GTFS complète ni la revue du format d'import HASTUS du client.

Les fonctions de l'éditeur et de préparation de l'archive sont dans
`report-editor.js` et `report-package.js`, intégrées au HTML exporté : aucun
script externe n'est nécessaire chez le client. Tests :
`node tests/report-editor.test.cjs`, `node tests/report-network.test.cjs`,
`node tests/report-timetable-export.test.cjs`,
`node tests/report-package.test.cjs`, puis
`python tests/verify-report-package.py` (vérification indépendante des ZIP).
Test optionnel sur Metrobus : ajouter le chemin
de `googleFall2026November.zip` en argument (Python requis ; variable `PYTHON`
possible pour indiquer son exécutable).

Les exports de timetables sont embarqués depuis `report-timetable-export.js`.
`python tests/verify-timetable-xlsx.py` vérifie indépendamment les fichiers XLSX
de test avec `openpyxl` (lecture seule), leurs valeurs, styles et relations XML.

Le prototype ne modifie jamais les fichiers sources.
#   a s s i s t a n t - g t f s - h a s t u s - w i n d o w s 
 
 
