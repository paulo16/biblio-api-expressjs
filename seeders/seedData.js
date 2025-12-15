// seeders/seedData.js - Données de test pour l'API
require('dotenv').config();
const { sequelize, User, Auteur, Livre, Emprunt } = require('../models');

async function seedData() {
  try {
    console.log('🌱 Démarrage du seeding...');
    
    // Synchroniser la base (créer les tables si elles n'existent pas)
    await sequelize.sync({ force: true }); // ATTENTION: supprime toutes les données !
    console.log('✅ Tables créées/réinitialisées');

    // ============================================
    // CRÉER DES UTILISATEURS
    // ============================================
    console.log('👥 Création des utilisateurs...');
    
    const admin = await User.create({
      nom: 'Admin',
      prenom: 'Super',
      email: 'admin@bibliotheque.fr',
      motDePasse: 'admin123',
      role: 'admin'
    });
    
    const user1 = await User.create({
      nom: 'Dupont',
      prenom: 'Marie',
      email: 'marie.dupont@email.fr',
      motDePasse: 'motdepasse123',
      role: 'user'
    });
    
    const user2 = await User.create({
      nom: 'Martin',
      prenom: 'Pierre',
      email: 'pierre.martin@email.fr',
      motDePasse: 'motdepasse123',
      role: 'user'
    });

    // ============================================
    // CRÉER DES AUTEURS
    // ============================================
    console.log('✍️ Création des auteurs...');
    
    const auteurs = await Auteur.bulkCreate([
      {
        nom: 'Hugo',
        prenom: 'Victor',
        dateNaissance: '1802-02-26',
        nationalite: 'Française',
        biographie: 'Poète, dramaturge, prosateur, romancier et dessinateur romantique français.'
      },
      {
        nom: 'Dumas',
        prenom: 'Alexandre',
        dateNaissance: '1802-07-24',
        nationalite: 'Française',
        biographie: 'Écrivain français, auteur de romans historiques et d\'aventures populaires.'
      },
      {
        nom: 'Christie',
        prenom: 'Agatha',
        dateNaissance: '1890-09-15',
        nationalite: 'Britannique',
        biographie: 'Femme de lettres britannique, auteure de nombreux romans policiers.'
      },
      {
        nom: 'Tolkien',
        prenom: 'J.R.R.',
        dateNaissance: '1892-01-03',
        nationalite: 'Britannique',
        biographie: 'Écrivain, poète, philologue et professeur d\'université anglais, auteur du Seigneur des anneaux.'
      },
      {
        nom: 'Rowling',
        prenom: 'J.K.',
        dateNaissance: '1965-07-31',
        nationalite: 'Britannique',
        biographie: 'Romancière et scénariste anglaise, auteure de la saga Harry Potter.'
      },
      {
        nom: 'Asimov',
        prenom: 'Isaac',
        dateNaissance: '1920-01-02',
        nationalite: 'Américaine',
        biographie: 'Écrivain américano-russe, biochimiste de formation et grand maître de la science-fiction.'
      }
    ]);

    // ============================================
    // CRÉER DES LIVRES
    // ============================================
    console.log('📚 Création des livres...');
    
    const livres = await Livre.bulkCreate([
      // Victor Hugo
      {
        titre: 'Les Misérables',
        isbn: '9782070409228',
        genre: 'Roman',
        anneePublication: 1862,
        nombrePages: 1232,
        quantiteDisponible: 5,
        auteurId: auteurs[0].id
      },
      {
        titre: 'Notre-Dame de Paris',
        isbn: '9782070409235',
        genre: 'Roman',
        anneePublication: 1831,
        nombrePages: 635,
        quantiteDisponible: 3,
        auteurId: auteurs[0].id
      },
      // Alexandre Dumas
      {
        titre: 'Les Trois Mousquetaires',
        isbn: '9782070409242',
        genre: 'Roman',
        anneePublication: 1844,
        nombrePages: 704,
        quantiteDisponible: 4,
        auteurId: auteurs[1].id
      },
      {
        titre: 'Le Comte de Monte-Cristo',
        isbn: '9782070409259',
        genre: 'Roman',
        anneePublication: 1844,
        nombrePages: 1276,
        quantiteDisponible: 2,
        auteurId: auteurs[1].id
      },
      // Agatha Christie
      {
        titre: 'Dix petits nègres',
        isbn: '9782070409266',
        genre: 'Policier',
        anneePublication: 1939,
        nombrePages: 256,
        quantiteDisponible: 6,
        auteurId: auteurs[2].id
      },
      {
        titre: 'Le Crime de l\'Orient-Express',
        isbn: '9782070409273',
        genre: 'Policier',
        anneePublication: 1934,
        nombrePages: 256,
        quantiteDisponible: 4,
        auteurId: auteurs[2].id
      },
      // J.R.R. Tolkien
      {
        titre: 'Le Seigneur des anneaux - La Communauté de l\'anneau',
        isbn: '9782070409280',
        genre: 'Fantasy',
        anneePublication: 1954,
        nombrePages: 576,
        quantiteDisponible: 3,
        auteurId: auteurs[3].id
      },
      {
        titre: 'Le Hobbit',
        isbn: '9782070409297',
        genre: 'Fantasy',
        anneePublication: 1937,
        nombrePages: 304,
        quantiteDisponible: 5,
        auteurId: auteurs[3].id
      },
      // J.K. Rowling
      {
        titre: 'Harry Potter à l\'école des sorciers',
        isbn: '9782070409303',
        genre: 'Fantasy',
        anneePublication: 1997,
        nombrePages: 308,
        quantiteDisponible: 8,
        auteurId: auteurs[4].id
      },
      {
        titre: 'Harry Potter et la Chambre des secrets',
        isbn: '9782070409310',
        genre: 'Fantasy',
        anneePublication: 1998,
        nombrePages: 364,
        quantiteDisponible: 6,
        auteurId: auteurs[4].id
      },
      // Isaac Asimov
      {
        titre: 'Fondation',
        isbn: '9782070409327',
        genre: 'Science-Fiction',
        anneePublication: 1951,
        nombrePages: 244,
        quantiteDisponible: 4,
        auteurId: auteurs[5].id
      },
      {
        titre: 'Les Robots',
        isbn: '9782070409334',
        genre: 'Science-Fiction',
        anneePublication: 1950,
        nombrePages: 256,
        quantiteDisponible: 3,
        auteurId: auteurs[5].id
      }
    ]);

    // ============================================
    // CRÉER QUELQUES EMPRUNTS
    // ============================================
    console.log('📖 Création des emprunts...');
    
    const emprunts = await Emprunt.bulkCreate([
      {
        userId: user1.id,
        livreId: livres[0].id, // Les Misérables
        dateEmprunt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // il y a 7 jours
        statut: 'emprunte'
      },
      {
        userId: user2.id,
        livreId: livres[4].id, // Dix petits nègres
        dateEmprunt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // il y a 3 jours
        statut: 'emprunte'
      },
      {
        userId: user1.id,
        livreId: livres[8].id, // Harry Potter
        dateEmprunt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000), // il y a 20 jours
        dateRetourEffective: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // rendu il y a 5 jours
        statut: 'rendu'
      }
    ]);

    // Mettre à jour les quantités disponibles
    await livres[0].update({ quantiteDisponible: livres[0].quantiteDisponible - 1 });
    await livres[4].update({ quantiteDisponible: livres[4].quantiteDisponible - 1 });

    console.log('');
    console.log('🎉 ====================================');
    console.log('✅ Seeding terminé avec succès !');
    console.log('🎉 ====================================');
    console.log('');
    console.log('📊 Données créées:');
    console.log(`   👥 ${await User.count()} utilisateurs`);
    console.log(`   ✍️  ${await Auteur.count()} auteurs`);
    console.log(`   📚 ${await Livre.count()} livres`);
    console.log(`   📖 ${await Emprunt.count()} emprunts`);
    console.log('');
    console.log('👤 Comptes de test:');
    console.log('   📧 admin@bibliotheque.fr / admin123 (admin)');
    console.log('   📧 marie.dupont@email.fr / motdepasse123 (user)');
    console.log('   📧 pierre.martin@email.fr / motdepasse123 (user)');
    console.log('');
    
  } catch (error) {
    console.error('❌ Erreur lors du seeding:', error);
  } finally {
    await sequelize.close();
    process.exit(0);
  }
}

// Exécuter le seeding si ce fichier est appelé directement
if (require.main === module) {
  seedData();
}

module.exports = seedData;