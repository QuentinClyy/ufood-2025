# UFood - Équipe 09

Application web Vue.js pour la gestion et la recherche de restaurants.

Pour accéder à l'application -> [UFood - Déploiement](https://ufood-2025.vercel.app/)

## Configuration

### 1. Créer le fichier de configuration

Créez un fichier `.env.local` à la racine du projet.

> **Note importante :** Les variables d'environnement nécessaires ont été partagées avec l'enseignant via Google Drive.

**Variables d'environnement :**

- `VITE_APP_API_URL` : URL de l'API UFood
- `VITE_APP_GOOGLE_MAP_ID` : Identifiant de la carte Google Maps personnalisée
- `VITE_APP_GOOGLE_MAPS_API_KEY` : Token d'authentification pour l'API de google maps (Directions et localisation)

---

## Lancer l'application et les tests

### Prérequis

- [Node.js](https://nodejs.org/en/) (version LTS recommandée)

### Installation

Installez les dépendances du projet :

```bash
npm install
```

### Lancer l'application

Pour démarrer le serveur de développement :

```bash
npm run dev
```

L'application sera accessible à l'adresse : `http://localhost:5173/`

### Lancer les tests

Pour exécuter la suite de tests unitaires (Vitest) :

```bash
npm run test
```

---

## Navigation et Pages

Voici comment accéder aux différentes pages et fonctionnalités pour la correction.

### 1. Page d'accueil (Home)

- **URL** : `/`
- **Accès** : Page par défaut au lancement.
- **Fonctionnalités à tester** :
  - **Recherche** : Tapez dans la barre de recherche pour filtrer les restaurants (avec autocomplétion).
  - **Filtres** : Cliquez sur l'icône de filtre (à gauche de la barre de recherche) pour ouvrir le panneau latéral. Vous pouvez filtrer par prix, note, favoris, etc.
  - **Vue Carte/Grille** : Utilisez le bouton "toggle" (icône carte/grille) à droite de la barre de recherche.
  - **Connexion** : Cliquez sur l'icône utilisateur en haut à droite pour vous connecter ou vous inscrire.

### 2. Page de Détails d'un Restaurant

- **URL** : `/restaurant/:id`
- **Accès** : Cliquez sur n'importe quelle carte de restaurant depuis la page d'accueil.
- **Fonctionnalités à tester** :
  - Voir les informations détaillées (horaires, photos, adresse).
  - Voir la liste des visites/commentaires.
  - **Ajouter une visite** : Si vous êtes connecté, un bouton permet d'ajouter une visite (note, date, commentaire).

### 3. Page de Profil Utilisateur

- **URL** : `/user/:id` et `/user/me` pour son propre profile ou on peut editer ses favoris
- **Accès** :
  - Cliquez sur votre avatar en haut à droite (si connecté).
  - Cliquez sur le nom d'un utilisateur dans une liste de visites.
- **Fonctionnalités à tester** :
  - Voir les statistiques de l'utilisateur (score, nombre de visites).
  - Voir la liste des dernières visites.
  - **Follow/Unfollow** : Bouton d'action pour suivre un autre utilisateur.

---

## Fonctionnalités Avancées

Voici les deux fonctionnalités avancées implémentées et comment les tester.

### 1. Auto-complétion de la barre de recherche

Cette fonctionnalité améliore l'expérience utilisateur en suggérant des noms de restaurants ou d'utilisateurs respectivement pendant la saisie.

**Comment la voir en action :**

1. Sur la page d'accueil ou dans la barre de navigation pour les utilistaeurs, cliquez dans la **barre de recherche**.
2. Commencez à taper le nom d'un restaurant (ex: "Mc") ou d'un utilisateur.
3. Une suggestion grisée apparaît à la suite de votre texte si une correspondance est trouvée. Les restaurants sont prioritaires et bien que la recherche support les adresses, ce n'est pas le cas pour l'autocomplétion
4. Appuyez sur la touche **TAB** (ou flèche droite) pour accepter la suggestion et compléter automatiquement le champ.

### 2. Gravatar (Profil Utilisateur)

Cette fonctionnalité intègre le service Gravatar pour afficher automatiquement l'avatar des utilisateurs basé sur leur adresse courriel.

**Comment la voir en action :**

1. **Connectez-vous** ou inscrivez-vous avec une adresse courriel associée à un compte [Gravatar](https://gravatar.com/).
2. Accédez à votre **profil utilisateur** (cliquez sur l'icône en haut à droite).
3. Votre image de profil Gravatar s'affiche automatiquement.
4. Si vous visitez le profil d'autres utilisateurs, leurs avatars Gravatar seront également affichés s'ils en possèdent un.
