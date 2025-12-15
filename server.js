// server.js - Point d'entrée de l'application
require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./models');

// Port depuis les variables d'environnement
const PORT = process.env.PORT || 3000;

// Fonction de démarrage
async function startServer() {
  try {
    // Tester la connexion à la base de données
    await sequelize.authenticate();
    console.log('✅ Connexion à MySQL réussie');
    
    // Synchroniser les modèles (alter: true pour MAJ sans perdre données)
    // ATTENTION: En production, utilisez les migrations au lieu de sync()
    await sequelize.sync({ alter: true });
    console.log('✅ Modèles synchronisés avec la base de données');
    
    // Démarrer le serveur HTTP
    const server = app.listen(PORT, () => {
      console.log('🚀 ====================================');
      console.log(`📚 API Bibliothèque démarrée !`);
      console.log(`🌐 URL: http://localhost:${PORT}`);
      console.log(`📅 Heure: ${new Date().toLocaleString()}`);
      console.log(`🔧 Environnement: ${process.env.NODE_ENV || 'development'}`);
      console.log('🚀 ====================================');
      console.log('');
      console.log('📖 Endpoints disponibles:');
      console.log('   GET  / - Page d\'accueil');
      console.log('   GET  /health - Status de santé');
      console.log('   POST /api/auth/register - Inscription');
      console.log('   POST /api/auth/login - Connexion');
      console.log('   GET  /api/auteurs - Liste des auteurs');
      console.log('   GET  /api/livres - Liste des livres');
      console.log('   GET  /api/emprunts - Liste des emprunts (auth requis)');
      console.log('');
    });

    // Gestion gracieuse de l'arrêt
    process.on('SIGTERM', () => {
      console.log('🔄 Signal SIGTERM reçu, arrêt en cours...');
      server.close(() => {
        console.log('⏹️  Serveur HTTP fermé');
        sequelize.close().then(() => {
          console.log('🔌 Connexion base de données fermée');
          process.exit(0);
        });
      });
    });

    process.on('SIGINT', () => {
      console.log('🔄 Signal SIGINT reçu, arrêt en cours...');
      server.close(() => {
        console.log('⏹️  Serveur HTTP fermé');
        sequelize.close().then(() => {
          console.log('🔌 Connexion base de données fermée');
          process.exit(0);
        });
      });
    });

  } catch (error) {
    console.error('❌ Erreur lors du démarrage du serveur:');
    console.error(error);
    
    // Gestion des erreurs spécifiques
    if (error.name === 'SequelizeConnectionError') {
      console.error('💡 Vérifiez:');
      console.error('   - Que MySQL est démarré');
      console.error('   - Que les paramètres dans .env sont corrects');
      console.error('   - Que la base de données existe');
    }
    
    process.exit(1);
  }
}

// Gestion des erreurs non capturées
process.on('unhandledRejection', (err) => {
  console.error('❌ Erreur non gérée:', err);
  process.exit(1);
});

process.on('uncaughtException', (err) => {
  console.error('❌ Exception non capturée:', err);
  process.exit(1);
});

// Démarrer l'application
startServer();