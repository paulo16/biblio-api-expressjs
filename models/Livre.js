// models/Livre.js - Modèle pour les livres
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Livre = sequelize.define('Livre', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  titre: {
    type: DataTypes.STRING(200),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'Le titre ne peut pas être vide' }
    }
  },
  isbn: {
    type: DataTypes.STRING(13),
    unique: true,
    allowNull: false,
    validate: {
      isISBN: function(value) {
        if (!/^\d{13}$/.test(value)) {
          throw new Error('ISBN doit contenir 13 chiffres');
        }
      }
    }
  },
  genre: {
    type: DataTypes.ENUM('Roman', 'Science-Fiction', 'Fantasy', 'Policier', 
                         'Biographie', 'Histoire', 'Science', 'Autre'),
    defaultValue: 'Autre'
  },
  anneePublication: {
    type: DataTypes.INTEGER,
    validate: {
      min: 1000,
      max: new Date().getFullYear()
    }
  },
  nombrePages: {
    type: DataTypes.INTEGER,
    validate: { 
      min: { args: [1], msg: 'Le nombre de pages doit être supérieur à 0' }
    }
  },
  quantiteDisponible: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
    validate: { 
      min: { args: [0], msg: 'La quantité disponible ne peut pas être négative' }
    }
  },
  auteurId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'auteurs',
      key: 'id'
    }
  }
}, {
  tableName: 'livres',
  timestamps: true
});

module.exports = Livre;