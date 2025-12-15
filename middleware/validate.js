// middleware/validate.js - Validation des données
const { body, validationResult } = require('express-validator');

// Règles de validation pour créer un auteur
const validateAuteur = [
  body('nom')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Le nom doit faire entre 2 et 100 caractères'),
    
  body('prenom')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Le prénom doit faire entre 2 et 100 caractères'),
    
  body('dateNaissance')
    .optional()
    .isISO8601()
    .withMessage('Date de naissance invalide (format: YYYY-MM-DD)'),
    
  body('nationalite')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('La nationalité ne peut pas dépasser 50 caractères')
];

// Règles de validation pour créer un livre
const validateLivre = [
  body('titre')
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Le titre doit faire entre 1 et 200 caractères'),
    
  body('isbn')
    .isLength({ min: 13, max: 13 })
    .isNumeric()
    .withMessage('ISBN doit contenir exactement 13 chiffres'),
    
  body('genre')
    .optional()
    .isIn(['Roman', 'Science-Fiction', 'Fantasy', 'Policier', 'Biographie', 'Histoire', 'Science', 'Autre'])
    .withMessage('Genre invalide'),
    
  body('anneePublication')
    .optional()
    .isInt({ min: 1000, max: new Date().getFullYear() })
    .withMessage('Année de publication invalide'),
    
  body('nombrePages')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Le nombre de pages doit être supérieur à 0'),
    
  body('quantiteDisponible')
    .optional()
    .isInt({ min: 0 })
    .withMessage('La quantité disponible ne peut pas être négative'),
    
  body('auteurId')
    .isInt({ min: 1 })
    .withMessage('ID auteur invalide')
];

// Règles de validation pour créer un utilisateur
const validateUser = [
  body('nom')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Le nom doit faire entre 2 et 100 caractères'),
    
  body('prenom')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Le prénom doit faire entre 2 et 100 caractères'),
    
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Email invalide'),
    
  body('motDePasse')
    .isLength({ min: 6 })
    .withMessage('Le mot de passe doit faire au moins 6 caractères')
];

// Règles de validation pour la connexion
const validateLogin = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Email invalide'),
    
  body('motDePasse')
    .notEmpty()
    .withMessage('Mot de passe requis')
];

// Middleware pour vérifier les erreurs de validation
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

module.exports = { 
  validateAuteur, 
  validateLivre, 
  validateUser, 
  validateLogin, 
  handleValidationErrors 
};