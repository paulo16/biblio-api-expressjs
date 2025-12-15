// models/Auteur.js - Modèle pour les auteurs
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Auteur = sequelize.define('Auteur', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nom: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'Le nom ne peut pas être vide' },
      len: { args: [2, 100], msg: 'Le nom doit faire entre 2 et 100 caractères' }
    }
  },
  prenom: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'Le prénom ne peut pas être vide' },
      len: { args: [2, 100], msg: 'Le prénom doit faire entre 2 et 100 caractères' }
    }
  },
  dateNaissance: {
    type: DataTypes.DATEONLY,
    allowNull: true
  },
  nationalite: {
    type: DataTypes.STRING(50),
    allowNull: true
  },
  biographie: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'auteurs',
  timestamps: true  // createdAt, updatedAt automatiques
});

module.exports = Auteur;