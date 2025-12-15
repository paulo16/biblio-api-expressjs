// routes/empruntRoutes.js - Routes pour les emprunts
const express = require('express');
const router = express.Router();
const EmpruntController = require('../controllers/empruntController');
const { protect, adminOnly } = require('../middleware/auth');
const { body, validationResult } = require('express-validator');

// Validation pour créer un emprunt
const validateEmprunt = [
  body('livreId')
    .isInt({ min: 1 })
    .withMessage('ID du livre invalide')
];

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map(error => ({
        field: error.path,
        message: error.msg
      }))
    });
  }
  next();
};

// Toutes les routes nécessitent une authentification
router.use(protect);

// GET /api/emprunts - Récupérer les emprunts
router.get('/', EmpruntController.getAll);

// GET /api/emprunts/stats - Statistiques (admin uniquement)
router.get('/stats', 
  adminOnly,
  EmpruntController.getStats
);

// GET /api/emprunts/:id - Récupérer un emprunt spécifique
router.get('/:id', EmpruntController.getById);

// POST /api/emprunts - Créer un nouvel emprunt
router.post('/', 
  validateEmprunt,
  handleValidationErrors,
  EmpruntController.create
);

// PUT /api/emprunts/:id/retour - Retourner un livre
router.put('/:id/retour', EmpruntController.retourner);

module.exports = router;