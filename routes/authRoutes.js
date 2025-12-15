// routes/authRoutes.js - Routes pour l'authentification
const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');
const { validateUser, validateLogin, handleValidationErrors } = require('../middleware/validate');
const { protect } = require('../middleware/auth');

// POST /api/auth/register - Inscription
router.post('/register', 
  validateUser,
  handleValidationErrors,
  AuthController.register
);

// POST /api/auth/login - Connexion
router.post('/login', 
  validateLogin,
  handleValidationErrors,
  AuthController.login
);

// GET /api/auth/me - Profil utilisateur (protégé)
router.get('/me', 
  protect,
  AuthController.getProfile
);

module.exports = router;