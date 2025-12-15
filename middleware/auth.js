// middleware/auth.js - Authentification JWT
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Middleware de protection - vérifier le token JWT
const protect = async (req, res, next) => {
  try {
    let token;
    
    // Récupérer le token du header Authorization
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }
    
    // Vérifier la présence du token
    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'Accès refusé - Token manquant'
      });
    }
    
    // Vérifier et décoder le token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Récupérer l'utilisateur depuis la base
    const user = await User.findByPk(decoded.id);
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Token invalide - Utilisateur introuvable'
      });
    }
    
    // Ajouter l'utilisateur à la requête
    req.user = user;
    next();
    
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: 'Token invalide'
    });
  }
};

// Middleware pour vérifier le rôle admin
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    return res.status(403).json({
      success: false,
      error: 'Accès refusé - Droits administrateur requis'
    });
  }
};

module.exports = { protect, adminOnly };