// app.js - Configuration principale de l'application Express
const express = require('express');
const app = express();

// ============================================
// MIDDLEWARE GLOBAUX
// ============================================

// Parser JSON et formulaires
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logger personnalisé
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url} - IP: ${req.ip}`);
  next();
});

// Middleware de sécurité basique
app.use((req, res, next) => {
  // Headers de sécurité
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
});

// CORS simple (à améliorer pour la production)
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
  
  // Gérer les requêtes preflight OPTIONS
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// ============================================
// ROUTES
// ============================================

// Import des routes
const authRoutes = require('./routes/authRoutes');
const auteurRoutes = require('./routes/auteurRoutes');
const livreRoutes = require('./routes/livreRoutes');
const empruntRoutes = require('./routes/empruntRoutes');

// Route de base pour tester
app.get('/', (req, res) => {
  res.json({
    message: '📚 Bienvenue sur l\'API Bibliothèque',
    version: '1.0.0',
    status: 'OK',
    timestamp: new Date().toISOString(),
    endpoints: {
      authentication: '/api/auth',
      auteurs: '/api/auteurs',
      livres: '/api/livres',
      emprunts: '/api/emprunts'
    },
    documentation: {
      register: 'POST /api/auth/register',
      login: 'POST /api/auth/login',
      profile: 'GET /api/auth/me',
      authors: 'GET /api/auteurs',
      books: 'GET /api/livres',
      loans: 'GET /api/emprunts'
    }
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Monter les routes de l'API
app.use('/api/auth', authRoutes);
app.use('/api/auteurs', auteurRoutes);
app.use('/api/livres', livreRoutes);
app.use('/api/emprunts', empruntRoutes);

// ============================================
// GESTION D'ERREURS
// ============================================

// Middleware pour les routes non trouvées
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: `Route ${req.method} ${req.originalUrl} non trouvée`,
    availableRoutes: [
      'GET /',
      'GET /health',
      'POST /api/auth/register',
      'POST /api/auth/login',
      'GET /api/auteurs',
      'GET /api/livres',
      'GET /api/emprunts'
    ]
  });
});

// Middleware de gestion d'erreurs globales
app.use((err, req, res, next) => {
  console.error('❌ Erreur:', err.stack);
  
  // Erreur Sequelize
  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({
      success: false,
      error: 'Erreur de validation',
      details: err.errors.map(e => e.message)
    });
  }
  
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({
      success: false,
      error: 'Contrainte d\'unicité violée',
      details: err.errors.map(e => e.message)
    });
  }
  
  // Erreur JWT
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      error: 'Token JWT invalide'
    });
  }
  
  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      error: 'Token JWT expiré'
    });
  }
  
  // Erreur générique
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Erreur interne du serveur',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

module.exports = app;