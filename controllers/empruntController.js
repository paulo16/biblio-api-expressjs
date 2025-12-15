// controllers/empruntController.js - Logique métier pour les emprunts
const { Op } = require('sequelize');
const Emprunt = require('../models/Emprunt');
const Livre = require('../models/Livre');
const User = require('../models/User');
const Auteur = require('../models/Auteur');

class EmpruntController {
  
  // GET /api/emprunts - Récupérer tous les emprunts (admin) ou ses emprunts (user)
  static async getAll(req, res) {
    try {
      const { statut, page = 1, limit = 10 } = req.query;
      
      // Construction des filtres
      const where = {};
      
      // Si ce n'est pas un admin, filtrer par utilisateur
      if (req.user.role !== 'admin') {
        where.userId = req.user.id;
      }
      
      if (statut) {
        where.statut = statut;
      }
      
      // Pagination
      const offset = (page - 1) * limit;
      
      const emprunts = await Emprunt.findAndCountAll({
        where,
        include: [
          {
            model: User,
            as: 'utilisateur',
            attributes: ['id', 'nom', 'prenom', 'email']
          },
          {
            model: Livre,
            as: 'livre',
            attributes: ['id', 'titre', 'isbn'],
            include: [{
              model: Auteur,
              as: 'auteur',
              attributes: ['nom', 'prenom']
            }]
          }
        ],
        limit: parseInt(limit),
        offset: offset,
        order: [['dateEmprunt', 'DESC']]
      });
      
      res.json({
        success: true,
        data: emprunts.rows,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: emprunts.count,
          pages: Math.ceil(emprunts.count / limit)
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // GET /api/emprunts/:id - Récupérer un emprunt par ID
  static async getById(req, res) {
    try {
      const where = { id: req.params.id };
      
      // Si ce n'est pas un admin, filtrer par utilisateur
      if (req.user.role !== 'admin') {
        where.userId = req.user.id;
      }
      
      const emprunt = await Emprunt.findOne({
        where,
        include: [
          {
            model: User,
            as: 'utilisateur',
            attributes: ['id', 'nom', 'prenom', 'email']
          },
          {
            model: Livre,
            as: 'livre',
            include: [{
              model: Auteur,
              as: 'auteur'
            }]
          }
        ]
      });
      
      if (!emprunt) {
        return res.status(404).json({
          success: false,
          error: 'Emprunt non trouvé'
        });
      }
      
      res.json({
        success: true,
        data: emprunt
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // POST /api/emprunts - Créer un nouvel emprunt
  static async create(req, res) {
    try {
      const { livreId } = req.body;
      const userId = req.user.id;
      
      // Vérifier que le livre existe et est disponible
      const livre = await Livre.findByPk(livreId);
      if (!livre) {
        return res.status(404).json({
          success: false,
          error: 'Livre non trouvé'
        });
      }
      
      if (livre.quantiteDisponible <= 0) {
        return res.status(400).json({
          success: false,
          error: 'Livre non disponible'
        });
      }
      
      // Vérifier que l'utilisateur n'a pas déjà emprunté ce livre
      const empruntExistant = await Emprunt.findOne({
        where: {
          userId,
          livreId,
          statut: 'emprunte'
        }
      });
      
      if (empruntExistant) {
        return res.status(400).json({
          success: false,
          error: 'Vous avez déjà emprunté ce livre'
        });
      }
      
      // Créer l'emprunt
      const nouvelEmprunt = await Emprunt.create({
        userId,
        livreId,
        dateEmprunt: new Date()
      });
      
      // Diminuer la quantité disponible
      await livre.update({
        quantiteDisponible: livre.quantiteDisponible - 1
      });
      
      // Récupérer l'emprunt avec les informations complètes
      const empruntComplet = await Emprunt.findByPk(nouvelEmprunt.id, {
        include: [
          {
            model: User,
            as: 'utilisateur',
            attributes: ['id', 'nom', 'prenom', 'email']
          },
          {
            model: Livre,
            as: 'livre',
            include: [{
              model: Auteur,
              as: 'auteur'
            }]
          }
        ]
      });
      
      res.status(201).json({
        success: true,
        message: 'Emprunt créé avec succès',
        data: empruntComplet
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // PUT /api/emprunts/:id/retour - Retourner un livre
  static async retourner(req, res) {
    try {
      const where = { id: req.params.id, statut: 'emprunte' };
      
      // Si ce n'est pas un admin, filtrer par utilisateur
      if (req.user.role !== 'admin') {
        where.userId = req.user.id;
      }
      
      const emprunt = await Emprunt.findOne({
        where,
        include: [{
          model: Livre,
          as: 'livre'
        }]
      });
      
      if (!emprunt) {
        return res.status(404).json({
          success: false,
          error: 'Emprunt non trouvé ou déjà retourné'
        });
      }
      
      // Marquer comme retourné
      await emprunt.update({
        dateRetourEffective: new Date(),
        statut: 'rendu'
      });
      
      // Augmenter la quantité disponible
      await emprunt.livre.update({
        quantiteDisponible: emprunt.livre.quantiteDisponible + 1
      });
      
      res.json({
        success: true,
        message: 'Livre retourné avec succès'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // GET /api/emprunts/stats - Statistiques des emprunts (admin uniquement)
  static async getStats(req, res) {
    try {
      const totalEmprunts = await Emprunt.count();
      const empruntsActifs = await Emprunt.count({ where: { statut: 'emprunte' } });
      const empruntsEnRetard = await Emprunt.count({ 
        where: { 
          statut: 'emprunte',
          dateRetourPrevue: { [Op.lt]: new Date() }
        } 
      });
      
      res.json({
        success: true,
        data: {
          totalEmprunts,
          empruntsActifs,
          empruntsEnRetard,
          tauxRetour: totalEmprunts > 0 ? ((totalEmprunts - empruntsActifs) / totalEmprunts * 100).toFixed(2) : 0
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
}

module.exports = EmpruntController;