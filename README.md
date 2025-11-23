# UFood

Application web Vue.js pour la gestion et la recherche de restaurants.

## Configuration

### 1. Créer le fichier de configuration

Créez un fichier `.env.local` à la racine du projet avec les variables d'environnement suivantes :

```env
VITE_APP_API_URL=https://ufoodapi.herokuapp.com/unsecure
VITE_APP_GOOGLE_MAP_ID=baf3c92119af830de202c89a
VITE_APP_GOOGLE_MAPS_API_KEY=AIzaSyDdlIVybLLXe71u7TmvI5POtFsqa9J5lpc
```

**Variables d'environnement :**

- `VITE_APP_API_URL` : URL de l'API UFood
- `VITE_APP_GOOGLE_MAP_ID` : Identifiant de la carte Google Maps personnalisée
- `VITE_APP_GOOGLE_MAPS_API_KEY` : Token d'authentification pour l'API de google maps (Directions et localisation)

## Prérequis

- [Node.js](https://nodejs.org/en/) (version LTS recommandée)

## Installation et lancement

1. Installer les dépendances :

```bash
npm install
```

2. Lancer l'application en mode développement :

```bash
npm run dev
```

L'application sera disponible à l'adresse http://localhost:5173/

## Pour tester la gestion de l'absence de visite:

1. Aller à l'url suivant (autre user avec aucune visite) :

http://localhost:5173/user/68ba30f917e9de250c9193a8

## Carte dynamique de la page d'accueil

La carte de la page d'accueil permet de soit centrer sur la position de l'utilisateur, soit d'afficher tous
restaurants a l'interieur de la carte grace a un bouton "Toggle" en bas a gauche
