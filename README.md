# 📚 API Bibliothèque - Express.js

Une API REST complète pour la gestion d'une bibliothèque, construite avec Express.js, Sequelize et MySQL.

## 🚀 Fonctionnalités

- ✅ **Authentification JWT** - Inscription, connexion, protection des routes
- ✅ **Gestion des auteurs** - CRUD complet avec validation
- ✅ **Gestion des livres** - CRUD complet avec relations
- ✅ **Système d'emprunts** - Emprunter et retourner des livres
- ✅ **Recherche et filtres** - Par titre, auteur, genre, disponibilité
- ✅ **Pagination** - Pour toutes les listes
- ✅ **Validation** - Validation complète des données
- ✅ **Gestion d'erreurs** - Gestion centralisée des erreurs
- ✅ **Relations** - Auteurs ↔ Livres ↔ Emprunts ↔ Utilisateurs
- 🎨 **Interface Streamlit** - Interface graphique pour consommer l'API

## 📋 Prérequis

- **Node.js** (v14 ou supérieur)
- **MySQL** (8.0 ou supérieur)
- **npm**
- **Python** (3.8 ou supérieur) - pour l'interface Streamlit
- **pip** - gestionnaire de paquets Python

## 🔧 Installation

### 1. Cloner le projet

```bash
git clone https://github.com/paulo16/biblio-api-expressjs.git
cd biblio-api-expressjs
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configuration

Créer un fichier `.env` à la racine :

```env
# Serveur
PORT=3000
NODE_ENV=development

# Base de données MySQL
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=votre_mot_de_passe
DB_NAME=bibliotheque_db
DB_DIALECT=mysql

# JWT
JWT_SECRET=votre_secret_super_securise_ici_2024_bibliotheque
JWT_EXPIRE=7d
```

### 4. Base de données

```bash
# Créer la base de données MySQL
mysql -u root -p
CREATE DATABASE bibliotheque_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

### 5. Données de test (optionnel)

```bash
# Créer les tables et insérer des données de test
node seeders/seedData.js
```

### 6. Démarrer l'application

```bash
# Mode développement (avec nodemon)
npm run dev

# Mode production
npm start
```

L'API sera disponible sur `http://localhost:3000`

## 🎨 Interface Streamlit (Optionnelle)

Pour une interface graphique permettant de consommer l'API :

### 1. Installer les dépendances Python

```bash
# Installer Python si pas encore fait
# Puis installer les dépendances
pip install -r requirements.txt
```

### 2. Lancer l'interface Streamlit

#### Option A : Script automatique (Windows)

```bash
# Double-cliquer sur le fichier ou exécuter :
run_streamlit.bat
```

#### Option B : Commande manuelle

```bash
# S'assurer que l'API Express.js est démarrée sur localhost:3000
streamlit run app_streamlit.py --server.port 8501
```

### 3. Accéder à l'interface

- **Streamlit** : `http://localhost:8501`
- **API Express** : `http://localhost:3000`

### 📱 Fonctionnalités de l'interface Streamlit

- 🔐 **Authentification** - Inscription et connexion
- 📊 **Tableau de bord** - Statistiques et graphiques
- 👥 **Gestion des auteurs** - Interface CRUD complète
- 📚 **Gestion des livres** - Interface CRUD avec upload d'images
- 📋 **Gestion des emprunts** - Emprunter et retourner
- 🔍 **Recherche avancée** - Filtres et tri
- 📈 **Analytics** - Graphiques et statistiques

## 📚 Documentation API

### 🔐 Authentification

#### Inscription

```http
POST /api/auth/register
Content-Type: application/json

{
  "nom": "Dupont",
  "prenom": "Jean",
  "email": "jean.dupont@email.fr",
  "motDePasse": "motdepasse123"
}
```

#### Connexion

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "jean.dupont@email.fr",
  "motDePasse": "motdepasse123"
}
```

#### Profil utilisateur

```http
GET /api/auth/me
Authorization: Bearer <token>
```

### ✍️ Auteurs

#### Lister tous les auteurs

```http
GET /api/auteurs?search=Hugo&nationalite=Française&page=1&limit=10
```

#### Obtenir un auteur

```http
GET /api/auteurs/:id
```

#### Créer un auteur (admin uniquement)

```http
POST /api/auteurs
Authorization: Bearer <token>
Content-Type: application/json

{
  "nom": "Hugo",
  "prenom": "Victor",
  "dateNaissance": "1802-02-26",
  "nationalite": "Française",
  "biographie": "Écrivain français majeur du XIXe siècle"
}
```

#### Modifier un auteur (admin uniquement)

```http
PUT /api/auteurs/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "biographie": "Nouvelle biographie mise à jour"
}
```

#### Supprimer un auteur (admin uniquement)

```http
DELETE /api/auteurs/:id
Authorization: Bearer <token>
```

### 📚 Livres

#### Lister tous les livres

```http
GET /api/livres?search=Harry&genre=Fantasy&auteur=Rowling&disponible=true&page=1&limit=10
```

#### Obtenir un livre

```http
GET /api/livres/:id
```

#### Créer un livre (admin uniquement)

```http
POST /api/livres
Authorization: Bearer <token>
Content-Type: application/json

{
  "titre": "Harry Potter à l'école des sorciers",
  "isbn": "9782070409303",
  "genre": "Fantasy",
  "anneePublication": 1997,
  "nombrePages": 308,
  "quantiteDisponible": 5,
  "auteurId": 1
}
```

#### Modifier un livre (admin uniquement)

```http
PUT /api/livres/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "quantiteDisponible": 10
}
```

#### Supprimer un livre (admin uniquement)

```http
DELETE /api/livres/:id
Authorization: Bearer <token>
```

### 📖 Emprunts

#### Lister ses emprunts / tous les emprunts (admin)

```http
GET /api/emprunts?statut=emprunte&page=1&limit=10
Authorization: Bearer <token>
```

#### Obtenir un emprunt

```http
GET /api/emprunts/:id
Authorization: Bearer <token>
```

#### Emprunter un livre

```http
POST /api/emprunts
Authorization: Bearer <token>
Content-Type: application/json

{
  "livreId": 1
}
```

#### Retourner un livre

```http
PUT /api/emprunts/:id/retour
Authorization: Bearer <token>
```

#### Statistiques des emprunts (admin uniquement)

```http
GET /api/emprunts/stats
Authorization: Bearer <token>
```

## 🧪 Tests

### Avec curl

```bash
# Test de base
curl http://localhost:3000/

# Inscription
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"nom":"Test","prenom":"User","email":"test@test.fr","motDePasse":"test123"}'

# Connexion
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.fr","motDePasse":"test123"}'

# Lister les livres
curl http://localhost:3000/api/livres
```

### Comptes de test (si vous avez exécuté le seeder)

- **Admin :** `admin@bibliotheque.fr` / `admin123`
- **Utilisateur 1 :** `marie.dupont@email.fr` / `motdepasse123`
- **Utilisateur 2 :** `pierre.martin@email.fr` / `motdepasse123`

## 🏗️ Structure du projet

```
bibliotheque-api/
├── config/
│   └── database.js          # Configuration Sequelize
├── controllers/
│   ├── authController.js    # Logique d'authentification
│   ├── auteurController.js  # Logique des auteurs
│   ├── livreController.js   # Logique des livres
│   └── empruntController.js # Logique des emprunts
├── middleware/
│   ├── auth.js              # Middleware d'authentification
│   └── validate.js          # Middleware de validation
├── models/
│   ├── index.js             # Relations entre modèles
│   ├── User.js              # Modèle utilisateur
│   ├── Auteur.js            # Modèle auteur
│   ├── Livre.js             # Modèle livre
│   └── Emprunt.js           # Modèle emprunt
├── routes/
│   ├── authRoutes.js        # Routes d'authentification
│   ├── auteurRoutes.js      # Routes des auteurs
│   ├── livreRoutes.js       # Routes des livres
│   └── empruntRoutes.js     # Routes des emprunts
├── seeders/
│   └── seedData.js          # Données de test
├── .env                     # Variables d'environnement
├── .gitignore
├── app.js                   # Configuration Express
├── server.js                # Point d'entrée
├── package.json
└── README.md
```

## 🔒 Sécurité

- **JWT** pour l'authentification
- **Hachage bcrypt** pour les mots de passe
- **Validation** complète des entrées
- **Headers de sécurité** HTTP
- **Gestion des rôles** (user/admin)
- **Protection CORS**

## 🚀 Production

Pour déployer en production :

1. Changer `NODE_ENV=production` dans `.env`
2. Utiliser des variables d'environnement sécurisées
3. Configurer HTTPS
4. Utiliser des migrations au lieu de `sync()`
5. Mettre en place un reverse proxy (nginx)
6. Configurer les logs
7. Monitoring et alertes

## 🤝 Contribution

1. Fork le projet
2. Créer une branche pour votre fonctionnalité
3. Commiter vos changements
4. Pousser vers la branche
5. Créer une Pull Request

## 📄 Licence

MIT License - Voir le fichier LICENSE pour plus de détails.

## ⚡ Démarrage Rapide pour Étudiants

### 🚀 Option 1: API seulement

```bash
git clone https://github.com/paulo16/biblio-api-expressjs.git
cd biblio-api-expressjs
npm install
cp .env.example .env
# Modifier .env avec vos paramètres MySQL
npm run dev
```

➡️ API disponible sur `http://localhost:3000`

### 🎨 Option 2: API + Interface Streamlit

```bash
git clone https://github.com/paulo16/biblio-api-expressjs.git
cd biblio-api-expressjs

# 1. Démarrer l'API (Terminal 1)
npm install
cp .env.example .env
# Modifier .env avec vos paramètres MySQL
npm run dev

# 2. Démarrer Streamlit (Terminal 2)
pip install -r requirements.txt
streamlit run app_streamlit.py
```

➡️ Interface sur `http://localhost:8501`

### 📋 Points d'Attention

- ⚠️ **MySQL** : Créer la base `bibliotheque_db` avant de démarrer
- ⚠️ **Python** : Version 3.8+ requise pour Streamlit
- ⚠️ **Ports** : API sur 3000, Streamlit sur 8501
- ⚠️ **Ordre** : Toujours démarrer l'API avant Streamlit

---

**Développé avec ❤️ par Dr Paul Mbilong**
