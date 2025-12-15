// models/Emprunt.js - Modèle pour les emprunts
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Emprunt = sequelize.define('Emprunt', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  livreId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'livres',
      key: 'id'
    }
  },
  dateEmprunt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  dateRetourPrevue: {
    type: DataTypes.DATE,
    allowNull: false
  },
  dateRetourEffective: {
    type: DataTypes.DATE,
    allowNull: true
  },
  statut: {
    type: DataTypes.ENUM('emprunte', 'rendu', 'en_retard'),
    defaultValue: 'emprunte'
  }
}, {
  tableName: 'emprunts',
  timestamps: true,
  hooks: {
    beforeCreate: (emprunt) => {
      // Définir la date de retour prévue à 2 semaines
      const dateEmprunt = new Date(emprunt.dateEmprunt);
      emprunt.dateRetourPrevue = new Date(dateEmprunt.getTime() + (14 * 24 * 60 * 60 * 1000));
    }
  }
});

module.exports = Emprunt;