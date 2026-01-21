const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const port = 3000;

// Middleware pour parser le JSON
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Connexion à la base de données
const db = new sqlite3.Database('./pokemon.db', (err) => {
  if (err) {
    console.error(err.message);
  }
  console.log('Connecté à la base de données SQLite.');
});

// Route pour la page d'accueil
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API : Récupérer tous les Pokémon avec leurs types
app.get('/api/pokemons', (req, res) => {
  const sql = `
    SELECT p.*, t1.nom as type_principal, t2.nom as type_secondaire
    FROM pokemons p
    LEFT JOIN types t1 ON p.type_principal_id = t1.id
    LEFT JOIN types t2 ON p.type_secondaire_id = t2.id
  `;
  db.all(sql, [], (err, rows) => {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// API : Récupérer tous les dresseurs avec le nombre de Pokémon
app.get('/api/dresseurs', (req, res) => {
  const sql = `
    SELECT d.*, COUNT(pd.pokemon_id) as nb_pokemon
    FROM dresseurs d
    LEFT JOIN pokemon_dresseur pd ON d.id = pd.dresseur_id
    GROUP BY d.id
  `;
  db.all(sql, [], (err, rows) => {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// API : Récupérer les types
app.get('/api/types', (req, res) => {
  db.all('SELECT * FROM types', [], (err, rows) => {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// API : Récupérer les attaques
app.get('/api/attaques', (req, res) => {
  db.all('SELECT * FROM attaques', [], (err, rows) => {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// API : Ajouter un Pokémon
app.post('/api/pokemons', (req, res) => {
  const { nom, type_principal_id, type_secondaire_id, niveau, hp, attaque, defense } = req.body;
  const sql = `INSERT INTO pokemons (nom, type_principal_id, type_secondaire_id, niveau, hp, attaque, defense) 
               VALUES (?, ?, ?, ?, ?, ?, ?)`;
  db.run(sql, [nom, type_principal_id, type_secondaire_id, niveau, hp, attaque, defense], function(err) {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json({ id: this.lastID });
  });
});

// API : Supprimer un Pokémon
app.delete('/api/pokemons/:id', (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM pokemons WHERE id = ?', id, function(err) {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json({ message: 'Pokémon supprimé', changes: this.changes });
  });
});

// Démarrer le serveur
app.listen(port, () => {
  console.log(`Serveur démarré sur http://localhost:${port}`);
});