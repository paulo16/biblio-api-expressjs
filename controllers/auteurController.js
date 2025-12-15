// controllers/auteurController.js - Logique métier pour les auteurs
const { Op } = require('sequelize');
const Auteur = require('../models/Auteur');
const Livre = require('../models/Livre');

class AuteurController {
  
  // GET /api/auteurs - Récupérer tous les auteurs
  static async getAll(req, res) {
    try {
      const { search, nationalite, page = 1, limit = 10 } = req.query;
      
      // Construction des filtres
      const where = {};
      
      if (search) {
        where[Op.or] = [
          { nom: { [Op.like]: `%${search}%` } },
          { prenom: { [Op.like]: `%${search}%` } }
        ];
      }
      
      if (nationalite) {
        where.nationalite = nationalite;
      }
      
      // Pagination
      const offset = (page - 1) * limit;
      
      const auteurs = await Auteur.findAndCountAll({
        where,
        limit: parseInt(limit),
        offset: offset,
        order: [['nom', 'ASC']],
        include: [{
          model: Livre,
          as: 'livres',
          attributes: ['id', 'titre']
        }]
      });
      
      res.json({
        success: true,
        data: auteurs.rows,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: auteurs.count,
          pages: Math.ceil(auteurs.count / limit)
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // GET /api/auteurs/:id - Récupérer un auteur par ID
  static async getById(req, res) {
    try {
      const auteur = await Auteur.findByPk(req.params.id, {
        include: [{
          model: Livre,
          as: 'livres',
          attributes: ['id', 'titre', 'genre', 'anneePublication']
        }]
      });
      
      if (!auteur) {
        return res.status(404).json({
          success: false,
          error: 'Auteur non trouvé'
        });
      }
      
      res.json({
        success: true,
        data: auteur
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // POST /api/auteurs - Créer un nouvel auteur
  static async create(req, res) {
    try {
      const nouvelAuteur = await Auteur.create(req.body);
      
      res.status(201).json({
        success: true,
        message: 'Auteur créé avec succès',
        data: nouvelAuteur
      });
    } catch (error) {
      // Erreur de validation Sequelize
      if (error.name === 'SequelizeValidationError') {
        return res.status(400).json({
          success: false,
          errors: error.errors.map(e => e.message)
        });
      }
      
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // PUT /api/auteurs/:id - Mettre à jour un auteur
  static async update(req, res) {
    try {
      const auteur = await Auteur.findByPk(req.params.id);
      
      if (!auteur) {
        return res.status(404).json({
          success: false,
          error: 'Auteur non trouvé'
        });
      }
      
      await auteur.update(req.body);
      
      res.json({
        success: true,
        message: 'Auteur mis à jour',
        data: auteur
      });
    } catch (error) {
      if (error.name === 'SequelizeValidationError') {
        return res.status(400).json({
          success: false,
          errors: error.errors.map(e => e.message)
        });
      }
      
      res.status(500).json({ 
        success: false, 
        error: error.message 
      });
    }
  }

  // DELETE /api/auteurs/:id - Supprimer un auteur
  static async delete(req, res) {
    try {
      const auteur = await Auteur.findByPk(req.params.id);
      
      if (!auteur) {
        return res.status(404).json({
          success: false,
          error: 'Auteur non trouvé'
        });
      }
      
      // Vérifier s'il a des livres
      const livresCount = await Livre.count({ where: { auteurId: req.params.id } });
      if (livresCount > 0) {
        return res.status(400).json({
          success: false,
          error: 'Impossible de supprimer un auteur qui a des livres'
        });
      }
      
      await auteur.destroy();
      
      res.json({
        success: true,
        message: 'Auteur supprimé avec succès'
      });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        error: error.message 
      });
    }
  }
}

module.exports = AuteurController;