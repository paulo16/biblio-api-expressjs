// models/index.js - Définir les relations entre modèles
const sequelize = require('../config/database');
const User = require('./User');
const Auteur = require('./Auteur');
const Livre = require('./Livre');
const Emprunt = require('./Emprunt');

// ============================================
// RELATIONS ENTRE MODÈLES
// ============================================

// Un auteur peut avoir plusieurs livres
Auteur.hasMany(Livre, {
  foreignKey: 'auteurId',
  as: 'livres'
});

// Un livre appartient à un auteur
Livre.belongsTo(Auteur, {
  foreignKey: 'auteurId',
  as: 'auteur'
});

// Un utilisateur peut avoir plusieurs emprunts
User.hasMany(Emprunt, {
  foreignKey: 'userId',
  as: 'emprunts'
});

// Un emprunt appartient à un utilisateur
Emprunt.belongsTo(User, {
  foreignKey: 'userId',
  as: 'utilisateur'
});

// Un livre peut avoir plusieurs emprunts
Livre.hasMany(Emprunt, {
  foreignKey: 'livreId',
  as: 'emprunts'
});

// Un emprunt appartient à un livre
Emprunt.belongsTo(Livre, {
  foreignKey: 'livreId',
  as: 'livre'
});

// Association Many-to-Many entre User et Livre via Emprunt
User.belongsToMany(Livre, {
  through: Emprunt,
  foreignKey: 'userId',
  otherKey: 'livreId',
  as: 'livresEmpruntes'
});

Livre.belongsToMany(User, {
  through: Emprunt,
  foreignKey: 'livreId',
  otherKey: 'userId',
  as: 'emprunteurs'
});

module.exports = {
  sequelize,
  User,
  Auteur,
  Livre,
  Emprunt
};