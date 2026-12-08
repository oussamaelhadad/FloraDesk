# 🌿 FloraDesk – Application de gestion de pépinière

## 📌 Présentation du projet

**FloraDesk** est une application web de gestion de pépinière développée dans le cadre de ma formation à **YouCode**.

Elle permet de gérer facilement un inventaire de plantes, de suivre les quantités disponibles, de calculer la valeur totale du stock et de consulter les conditions météorologiques d'une ville afin d'adapter l'arrosage des plantes.

L'objectif est de remplacer la gestion traditionnelle sur papier par une interface simple, moderne et intuitive.

## ✨ Fonctionnalités

### 📊 Tableau de bord (KPIs)
- Nombre total de références de plantes.
- Quantité totale des plantes en stock.
- Valeur totale du stock calculée en DH.
- Mise à jour automatique des indicateurs après chaque opération CRUD.

### 🪴 Gestion des plantes (CRUD)
- **Afficher :** chargement des plantes depuis le fichier `plants.json`.
- **Ajouter :** ajout d'une nouvelle plante via un formulaire.
- **Modifier :** modification des informations d'une plante avec un formulaire prérempli.
- **Supprimer :** suppression d'une plante après confirmation.

### ✅ Validation du formulaire
- Validation du nom avec Regex.
- Validation du nom scientifique.
- Vérification de la catégorie et de l'exposition.
- Vérification de la quantité (nombre entier positif ou nul).
- Vérification du prix (nombre positif).
- Vérification de l'URL de l'image (champ facultatif).
- Affichage des messages d'erreur sous les champs concernés.

### 🚦 Gestion du stock
- Badge « Rupture de stock » lorsque la quantité est égale à 0.
- Badge « Stock critique » lorsque la quantité est inférieure ou égale à 5.
- Badge « Disponible » lorsque le stock est supérieur à 5.

### 🔎 Recherche, filtrage et tri
- Recherche des plantes par nom.
- Filtrage par catégorie.
- Tri alphabétique (A-Z / Z-A).
- Tri par prix croissant et décroissant.
- Tri par quantité croissante et décroissante.
- Affichage d'un message lorsqu'aucun résultat ne correspond à la recherche.

### 🌦️ Widget météo
Intégration de l'API gratuite **Open-Meteo**.

- Recherche d'une ville marocaine.
- Récupération des coordonnées géographiques avec l'API Geocoding.
- Affichage de la température actuelle.
- Affichage des précipitations.
- Affichage de la vitesse du vent.
- Affichage du taux d'humidité.
- Conseils d'arrosage adaptés aux conditions météorologiques.
- Indicateur de chargement (Loader).
- Gestion des erreurs avec `try/catch`.

## 🛠️ Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure de l'application |
| Tailwind CSS | Mise en forme et responsive design |
| JavaScript ES6+ | Logique et fonctionnalités dynamiques |
| Vite | Environnement de développement |
| Fetch API | Récupération des données |
| Open-Meteo API | Données météorologiques |
| Geocoding API | Recherche des coordonnées des villes |
| Git & GitHub | Gestion de versions et hébergement du code |

## 📁 Structure du projet

```text
FloraDesk/
│
├── index.html
├── plants.json
├── package.json
├── vite.config.js
├── README.md
│
└── src/
    ├── main.js
    ├── plants.js
    ├── affichage.js
    ├── validation.js
    ├── metio.js
    │
    └── css/
        └── style.css
```

## ⚙️ Installation et lancement

### 1. Cloner le dépôt

```bash
git clone https://github.com/oussamaelhadad/FloraDesk.git
```

### 2. Accéder au dossier

```bash
cd FloraDesk
```

### 3. Installer les dépendances

```bash
npm install
```

### 4. Lancer le serveur de développement

```bash
npm run dev
```

### 5. Ouvrir l'application

Vite fournit une adresse locale dans le terminal, généralement :

```text
http://localhost:5173/
```

Ouvre cette adresse dans ton navigateur.

## 🌐 API utilisées

### Open-Meteo – Geocoding API

Permet de rechercher une ville et de récupérer sa latitude et sa longitude.

Documentation : https://open-meteo.com/en/docs/geocoding-api

### Open-Meteo – Weather Forecast API

Permet de récupérer les conditions météorologiques actuelles sans clé API.

Documentation : https://open-meteo.com/en/docs

## 🎯 Objectifs pédagogiques

Ce projet m'a permis de mettre en pratique plusieurs compétences en développement Front-End :

- Manipulation du DOM avec JavaScript.
- Utilisation des événements et des formulaires.
- Manipulation des tableaux et des objets.
- Utilisation des méthodes `map()`, `filter()`, `reduce()`, `find()` et `sort()`.
- Utilisation de `async/await`, `fetch()` et `try/catch`.
- Consommation d'API externes.
- Organisation du code avec les modules JavaScript (`import` / `export`).
- Validation des formulaires avec Regex.
- Gestion des opérations CRUD.
- Utilisation de Tailwind CSS.
- Gestion de versions avec Git et GitHub.

## 👨‍💻 Auteur

**Oussama Elhadad**

Étudiant en développement Web à **YouCode**.

GitHub : https://github.com/oussamaelhadad

---

*FloraDesk – Simplifier la gestion de votre pépinière, une plante à la fois 🌱.*