# Scripts Docker pour le projet Bibliothèque API

## Démarrage des services Docker

# Démarrer MySQL et phpMyAdmin
docker-compose up -d

# Vérifier que les conteneurs sont en cours d'exécution
docker-compose ps

# Voir les logs
docker-compose logs -f

## Accès aux services

# phpMyAdmin: http://localhost:8080
# - Serveur: mysql
# - Utilisateur: root
# - Mot de passe: root123

# MySQL: localhost:3306
# - Base de données: bibliotheque_db
# - Utilisateur: root
# - Mot de passe: root123

## Commandes utiles

# Arrêter les services
docker-compose down

# Supprimer les données (volumes)
docker-compose down -v

# Redémarrer un service spécifique
docker-compose restart mysql