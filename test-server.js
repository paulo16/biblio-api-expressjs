// test-server.js - Serveur de test sans base de données
require('dotenv').config();
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware de base
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Route de test
app.get('/', (req, res) => {
  res.json({
    message: '📚 API Bibliothèque - Test sans base de données',
    status: 'OK',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Serveur Express fonctionne correctement',
    timestamp: new Date().toISOString()
  });
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log('🚀 ====================================');
  console.log('📚 Serveur de test démarré !');
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log('🚀 ====================================');
});

module.exports = app;