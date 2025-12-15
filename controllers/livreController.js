// controllers/livreController.js - Logique métier pour les livres
const { Op } = require('sequelize');
const Livre = require('../models/Livre');
const Auteur = require('../models/Auteur');

class LivreController {
  
  // GET /api/livres - Récupérer tous les livres
  static async getAll(req, res) {
    try {
      const { search, genre, auteur, disponible, page = 1, limit = 10 } = req.query;
      
      // Construction des filtres
      const where = {};
      const include = [{
        model: Auteur,
        as: 'auteur',
        attributes: ['id', 'nom', 'prenom']
      }];
      
      if (search) {
        where[Op.or] = [
          { titre: { [Op.like]: `%${search}%` } },
          { isbn: { [Op.like]: `%${search}%` } }
        ];
      }
      
      if (genre) {
        where.genre = genre;
      }
      
      if (auteur) {
        include[0].where = {
          [Op.or]: [
            { nom: { [Op.like]: `%${auteur}%` } },
            { prenom: { [Op.like]: `%${auteur}%` } }
          ]
        };
      }
      
      if (disponible === 'true') {
        where.quantiteDisponible = { [Op.gt]: 0 };
      }
      
      // Pagination
      const offset = (page - 1) * limit;
      
      const livres = await Livre.findAndCountAll({
        where,
        include,
        limit: parseInt(limit),
        offset: offset,
        order: [['titre', 'ASC']]
      });
      
      res.json({
        success: true,
        data: livres.rows,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: livres.count,
          pages: Math.ceil(livres.count / limit)
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // GET /api/livres/:id - Récupérer un livre par ID
  static async getById(req, res) {
    try {
      const livre = await Livre.findByPk(req.params.id, {
        include: [{
          model: Auteur,
          as: 'auteur'
        }]
      });
      
      if (!livre) {
        return res.status(404).json({
          success: false,
          error: 'Livre non trouvé'
        });
      }
      
      res.json({
        success: true,
        data: livre
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // POST /api/livres - Créer un nouveau livre
  static async create(req, res) {
    try {
      // Vérifier que l'auteur existe
      const auteur = await Auteur.findByPk(req.body.auteurId);
      if (!auteur) {
        return res.status(400).json({
          success: false,
          error: 'Auteur non trouvé'
        });
      }
      
      const nouveauLivre = await Livre.create(req.body);
      
      // Récupérer le livre avec l'auteur
      const livreAvecAuteur = await Livre.findByPk(nouveauLivre.id, {
        include: [{
          model: Auteur,
          as: 'auteur'
        }]
      });
      
      res.status(201).json({
        success: true,
        message: 'Livre créé avec succès',
        data: livreAvecAuteur
      });
    } catch (error) {
      if (error.name === 'SequelizeValidationError') {
        return res.status(400).json({
          success: false,
          errors: error.errors.map(e => e.message)
        });
      }
      
      if (error.name === 'SequelizeUniqueConstraintError') {
        return res.status(400).json({
          success: false,
          error: 'Un livre avec cet ISBN existe déjà'
        });
      }
      
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // PUT /api/livres/:id - Mettre à jour un livre
  static async update(req, res) {
    try {
      const livre = await Livre.findByPk(req.params.id);
      
      if (!livre) {
        return res.status(404).json({
          success: false,
          error: 'Livre non trouvé'
        });
      }
      
      // Vérifier que l'auteur existe si auteurId est fourni
      if (req.body.auteurId) {
        const auteur = await Auteur.findByPk(req.body.auteurId);
        if (!auteur) {
          return res.status(400).json({
            success: false,
            error: 'Auteur non trouvé'
          });
        }
      }
      
      await livre.update(req.body);
      
      // Récupérer le livre mis à jour avec l'auteur
      const livreAvecAuteur = await Livre.findByPk(livre.id, {
        include: [{
          model: Auteur,
          as: 'auteur'
        }]
      });
      
      res.json({
        success: true,
        message: 'Livre mis à jour',
        data: livreAvecAuteur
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

  // DELETE /api/livres/:id - Supprimer un livre
  static async delete(req, res) {
    try {
      const livre = await Livre.findByPk(req.params.id);
      
      if (!livre) {
        return res.status(404).json({
          success: false,
          error: 'Livre non trouvé'
        });
      }
      
      await livre.destroy();
      
      res.json({
        success: true,
        message: 'Livre supprimé avec succès'
      });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        error: error.message 
      });
    }
  }
}

module.exports = LivreController;