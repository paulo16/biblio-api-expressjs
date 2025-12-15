-- init.sql - Script d'initialisation de la base de données
CREATE DATABASE IF NOT EXISTS bibliotheque_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Créer un utilisateur pour l'application si nécessaire
-- CREATE USER IF NOT EXISTS 'bibliotheque_user'@'%' IDENTIFIED BY 'bibliotheque_pass';
-- GRANT ALL PRIVILEGES ON bibliotheque_db.* TO 'bibliotheque_user'@'%';
-- FLUSH PRIVILEGES;