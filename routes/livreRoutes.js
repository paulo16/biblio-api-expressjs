// routes/livreRoutes.js - Routes pour les livres
const express = require('express');
const router = express.Router();
const LivreController = require('../controllers/livreController');
const { validateLivre, handleValidationErrors } = require('../middleware/validate');
const { protect, adminOnly } = require('../middleware/auth');

// Routes publiques
router.get('/', LivreController.getAll);         // GET /api/livres
router.get('/:id', LivreController.getById);     // GET /api/livres/:id

// Routes protégées - admin uniquement
router.post('/', 
  protect,
  adminOnly,
  validateLivre,
  handleValidationErrors,
  LivreController.create
);

router.put('/:id', 
  protect,
  adminOnly,
  validateLivre,
  handleValidationErrors,
  LivreController.update
);

router.delete('/:id', 
  protect,
  adminOnly,
  LivreController.delete
);

module.exports = router;