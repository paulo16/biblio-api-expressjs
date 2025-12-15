# 🎨 Interface Streamlit - Guide Complet

## 📖 Description
L'application Streamlit fournit une interface graphique moderne pour interagir avec l'API Bibliothèque Express.js. Elle permet aux étudiants de visualiser et tester toutes les fonctionnalités de l'API sans avoir à utiliser Postman ou cURL.

## 🚀 Installation et Configuration

### 1. Prérequis
- **Python 3.8+** installé sur votre système
- **API Express.js** fonctionnelle (voir README principal)
- **MySQL** configuré avec la base `bibliotheque_db`

### 2. Installer Python (si nécessaire)
```bash
# Windows: Télécharger depuis https://www.python.org/
# macOS: brew install python3
# Linux: sudo apt install python3 python3-pip
```

### 3. Installer les dépendances Python
```bash
# Dans le dossier du projet
pip install -r requirements.txt
```

### 4. Vérifier que l'API fonctionne
```bash
# Dans un premier terminal
npm run dev
```
➡️ L'API doit être accessible sur `http://localhost:3000`

## 🎯 Démarrage de l'Interface Streamlit

### Méthode 1: Script Windows (recommandée)
```bash
# Double-clic sur le fichier ou en ligne de commande:
run_streamlit.bat
```

### Méthode 2: Ligne de commande manuelle
```bash
# Dans un second terminal (pendant que l'API tourne)
streamlit run app_streamlit.py
```

### 3. Accès à l'interface
➡️ Ouvrir le navigateur sur `http://localhost:8501`

L'application sera accessible sur **http://localhost:8501**

## 🔧 Fonctionnalités de l'application

### 🔐 Authentification
- **Inscription** d'un nouveau compte utilisateur
- **Connexion** avec email/mot de passe
- **Gestion de session** avec token JWT
- **Déconnexion** sécurisée

### 📊 Tableau de bord
- **Métriques** en temps réel (auteurs, livres, emprunts)
- **Graphiques** de répartition par genre
- **Visualisations** des publications par année
- **Statistiques** de disponibilité des livres

### ✍️ Gestion des auteurs
- **Liste** de tous les auteurs avec recherche et filtres
- **Ajout/Modification/Suppression** (admin uniquement)
- **Informations détaillées** : nom, prénom, nationalité, biographie
- **Liste des livres** de chaque auteur

### 📚 Gestion des livres
- **Catalogue complet** avec recherche avancée
- **Filtres** par genre, auteur, disponibilité
- **Détails** : titre, auteur, ISBN, genre, pages, quantité
- **Système d'emprunt** intégré
- **Gestion CRUD** (admin uniquement)

### 📖 Système d'emprunts
- **Emprunter** des livres disponibles
- **Retourner** des livres empruntés
- **Emprunts actifs** avec dates de retour
- **Historique** des emprunts passés
- **Alertes** pour les retards

### 🛡️ Gestion des rôles
- **Utilisateur standard** : consultation, emprunt, historique
- **Administrateur** : toutes les fonctions + gestion CRUD

## 🎨 Interface utilisateur

### 🧭 Navigation
- **Sidebar** avec menu de navigation
- **Informations utilisateur** (nom, email, rôle)
- **Déconnexion** rapide

### 📱 Design responsive
- **Layout adaptatif** pour différentes tailles d'écran
- **Colonnes** optimisées pour l'affichage
- **Composants Streamlit** modernes

### 🎯 Expérience utilisateur
- **Messages** de confirmation/erreur
- **Confirmations** pour les suppressions
- **Chargement** des données en temps réel
- **Formulaires** de saisie validés

## 🔗 Intégration avec l'API

L'application Streamlit communique avec l'API Express.js via :

### Endpoints utilisés
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/me` - Profil utilisateur
- `GET /api/auteurs` - Liste des auteurs
- `POST /api/auteurs` - Créer un auteur
- `PUT /api/auteurs/:id` - Modifier un auteur
- `DELETE /api/auteurs/:id` - Supprimer un auteur
- `GET /api/livres` - Liste des livres
- `POST /api/livres` - Créer un livre
- `PUT /api/livres/:id` - Modifier un livre
- `DELETE /api/livres/:id` - Supprimer un livre
- `GET /api/emprunts` - Liste des emprunts
- `POST /api/emprunts` - Créer un emprunt
- `PUT /api/emprunts/:id/retour` - Retourner un livre

### Gestion des erreurs
- **Vérification** de la connectivité API
- **Messages** d'erreur informatifs
- **Gestion** des timeouts
- **Retry** automatique pour certaines opérations

## 🎛️ Configuration

### Variables configurables dans app_streamlit.py
```python
API_BASE_URL = "http://localhost:3000"  # URL de l'API Express.js
```

### Ports utilisés
- **API Express.js** : 3000
- **Streamlit** : 8501
- **MySQL** : 3306
- **phpMyAdmin** : 8080

## 📝 Utilisation

1. **Démarrer l'API** Express.js
2. **Lancer Streamlit** avec le script ou la commande
3. **Ouvrir** http://localhost:8501 dans le navigateur
4. **S'inscrire** ou **se connecter** avec un compte
5. **Explorer** les fonctionnalités selon votre rôle

### Comptes de test (si seeder exécuté)
- **Admin** : admin@bibliotheque.fr / admin123
- **Utilisateur** : marie.dupont@email.fr / motdepasse123

## 🔧 Dépannage

### API non accessible
- Vérifier que le serveur Express.js est démarré
- Vérifier la connectivité réseau
- Contrôler les ports utilisés

### Erreurs Python
- Installer les dépendances : `pip install -r requirements.txt`
- Vérifier la version Python (3.8+ requis)
- Utiliser un environnement virtuel si nécessaire

### Problèmes d'authentification
- Vérifier les credentials
- Contrôler la validité du token JWT
- Redémarrer la session Streamlit

---

**🎉 Profitez de votre interface de gestion de bibliothèque !**