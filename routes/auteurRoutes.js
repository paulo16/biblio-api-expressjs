// routes/auteurRoutes.js - Routes pour les auteurs
const express = require('express');
const router = express.Router();
const AuteurController = require('../controllers/auteurController');
const { validateAuteur, handleValidationErrors } = require('../middleware/validate');
const { protect, adminOnly } = require('../middleware/auth');

// Routes publiques
router.get('/', AuteurController.getAll);         // GET /api/auteurs
router.get('/:id', AuteurController.getById);     // GET /api/auteurs/:id

// Routes protégées - admin uniquement
router.post('/', 
  protect,
  adminOnly,
  validateAuteur,
  handleValidationErrors,
  AuteurController.create
);

router.put('/:id', 
  protect,
  adminOnly,
  validateAuteur,
  handleValidationErrors,
  AuteurController.update
);

router.delete('/:id', 
  protect,
  adminOnly,
  AuteurController.delete
);

module.exports = router;