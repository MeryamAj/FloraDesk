# FloraDesk

Description

FloraDesk est une application web développée en Vanilla JavaScript pour faciliter la gestion de l'inventaire d'une pépinière.

Elle permet de gérer les plantes, suivre les quantités en stock, consulter les indicateurs clés et afficher les conditions météorologiques selon la ville sélectionnée.

.Fonctionnalités

Tableau de bord

Affichage du nombre total de références.
Calcul de la quantité totale des plantes.
Calcul de la valeur financière totale du stock en DH.

Gestion des plantes (CRUD)
Afficher les plantes depuis un fichier JSON.
Ajouter une nouvelle plante.
Modifier les informations d'une plante.
Supprimer une plante.
Détecter les stocks critiques (quantité ≤ 5).

Recherche, filtrage et tri

Rechercher une plante par son nom.
Filtrer les plantes par catégorie.
Trier par nom, prix et quantité.

Météo

Rechercher une ville.
Consulter la température actuelle.
Afficher la vitesse du vent et les précipitations.
Utiliser l'API Open-Meteo.

Technologies utilisées

HTML5
Tailwind CSS
JavaScript Vanilla
Fetch API
JSON
Open-Meteo API
Git & GitHub


Structure du projet

FloraDesk/
│
├── index.html
├── style.css
├── script.js
├── plants.json
└── README.md