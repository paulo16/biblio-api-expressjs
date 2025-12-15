// controllers/authController.js - Authentification et inscription
const jwt = require('jsonwebtoken');
const User = require('../models/User');

class AuthController {
  
  // POST /api/auth/register - Inscription
  static async register(req, res) {
    try {
      const { nom, prenom, email, motDePasse } = req.body;
      
      // Vérifier si l'utilisateur existe déjà
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          error: 'Un utilisateur avec cet email existe déjà'
        });
      }
      
      // Créer l'utilisateur
      const user = await User.create({
        nom,
        prenom,
        email,
        motDePasse
      });
      
      // Générer le token JWT
      const token = jwt.sign(
        { id: user.id, email: user.email }, 
        process.env.JWT_SECRET, 
        { expiresIn: process.env.JWT_EXPIRE }
      );
      
      res.status(201).json({
        success: true,
        message: 'Utilisateur créé avec succès',
        data: {
          id: user.id,
          nom: user.nom,
          prenom: user.prenom,
          email: user.email,
          role: user.role
        },
        token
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
  
  // POST /api/auth/login - Connexion
  static async login(req, res) {
    try {
      const { email, motDePasse } = req.body;
      
      // Trouver l'utilisateur
      const user = await User.findOne({ where: { email } });
      if (!user) {
        return res.status(401).json({
          success: false,
          error: 'Email ou mot de passe incorrect'
        });
      }
      
      // Vérifier le mot de passe
      const isPasswordValid = await user.comparePassword(motDePasse);
      if (!isPasswordValid) {
        return res.status(401).json({
          success: false,
          error: 'Email ou mot de passe incorrect'
        });
      }
      
      // Générer le token JWT
      const token = jwt.sign(
        { id: user.id, email: user.email }, 
        process.env.JWT_SECRET, 
        { expiresIn: process.env.JWT_EXPIRE }
      );
      
      res.json({
        success: true,
        message: 'Connexion réussie',
        data: {
          id: user.id,
          nom: user.nom,
          prenom: user.prenom,
          email: user.email,
          role: user.role
        },
        token
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
  
  // GET /api/auth/me - Profil utilisateur
  static async getProfile(req, res) {
    try {
      const user = await User.findByPk(req.user.id, {
        attributes: ['id', 'nom', 'prenom', 'email', 'role', 'createdAt']
      });
      
      res.json({
        success: true,
        data: user
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
}

module.exports = AuthController;