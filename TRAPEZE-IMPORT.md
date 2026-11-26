# Import Trapeze optionnel

Le mode s’active dans **Sources de données → Options avancées d’import**. Il est désactivé par défaut et ne remplace pas les parcours GTFS habituels.

## Parcours

1. Charger le GTFS, puis activer Trapeze et charger le classeur Excel Garage / Interline.
2. Vérifier les feuilles et leurs colonnes détectées. Les valeurs sources et numéros de lignes sont conservés dans le journal.
3. Sélectionner explicitement les garages parmi les origines et destinations de la feuille Garage. Confirmer leurs codes ; les propositions ne constituent pas une validation.
4. Résoudre les correspondances et conflits. Les Stop ID restent inchangés ; les stop_code distincts deviennent des places, sans troncature et avec un maximum de huit caractères.
5. Vérifier les trois périodes et résoudre les écarts avec une justification. Recalculer les groupes après une modification.
6. Consulter le rapport de validation ou exporter le GTFS prêt à importer lorsque tous les contrôles bloquants sont résolus.

La configuration et les décisions font partie de la sauvegarde de l’espace de travail. Un changement des lignes sources ou des périodes invalide les résolutions concernées.

## Format HASTUS

La version proposée est **2701_B**, modifiable. Le dernier fichier de référence fourni porte 2701_B dans son nom mais contient 2701_D : son contenu n’est pas imposé à l’utilisateur.

Chaque liaison directionnelle produit une ligne `linkdt` de 22 champs : quatre blocs temps/distance (base, matin, après-midi, soir), avec la constante 2 observée dans le fichier de référence. Les périodes exportées restent entre **00:00 et 23:59**. Les heures sources prolongées, notamment 36:00, sont conservées pour contrôle et exigent une résolution explicite lorsque leur couverture est modifiée.

Les fichiers sont ajoutés sous `hastus_import/trapeze/` : deadhead.txt, place_mapping.csv, places.csv, validation.csv et audit.json. Le CSV de places est une liste de contrôle/propositions, et ne constitue pas à lui seul un format OIR certifié. Les garages ne deviennent pas des stops GTFS fictifs.

## Limites explicites

- Les distances conservent l’unité source, sans conversion implicite. Cette première version utilise une distance par liaison dans les quatre blocs HASTUS. Des distances sources différentes bloquent l’export jusqu’à une résolution manuelle tracée.
- Les correspondances, garages et périodes se corrigent dans l’application. Leur section dans le rapport HTML est consultable et exportable ; il faut régénérer le rapport après ces corrections.
- Un lien potentiellement manquant n’est pas déclaré opérationnellement nécessaire sans preuve par la succession de voyages d’un même bloc/service. Les horaires à fréquences ne permettent pas cette inférence automatique.
- Les garages sans coordonnées ne reçoivent pas de coordonnées inventées.
- La recette couvre un GTFS synthétique et la lecture du classeur fourni (450 lignes Garage, 1 198 Interline). L’import final dans HASTUS doit encore être vérifié sur une version de test.

## Vérification

`node tests/trapeze-import.test.cjs` vérifie notamment l’activation optionnelle, la conservation des identifiants, les alias, les garages, les extrémités de voyages, les périodes prolongées, les collisions, les confirmations persistées et les 22 champs TXT.

Les essais navigateur locaux sont exécutés hors ligne, sans requêtes externes. Les données client ne sont pas intégrées au dépôt.
