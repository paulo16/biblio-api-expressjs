// config/database.js - Configuration Sequelize
const { Sequelize } = require('sequelize');

// Créer l'instance Sequelize avec les variables d'environnement
const sequelize = new Sequelize(
  process.env.DB_NAME,      // nom de la base
  process.env.DB_USER,      // utilisateur
  process.env.DB_PASSWORD,  // mot de passe
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
    logging: false,  // Désactiver les logs SQL (mettre console.log pour debug)
    pool: {
      max: 5,      // Nombre max de connexions
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

module.exports = sequelize;