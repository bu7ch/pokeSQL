const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./pokemon.db');

db.serialize(() => {
  // Table Types
  db.run(`CREATE TABLE IF NOT EXISTS types (
    id INTEGER PRIMARY KEY,
    nom TEXT NOT NULL UNIQUE,
    couleur TEXT
  )`);

  // Table Attaques
  db.run(`CREATE TABLE IF NOT EXISTS attaques (
    id INTEGER PRIMARY KEY,
    nom TEXT NOT NULL,
    type_id INTEGER,
    puissance INTEGER,
    precision_ INTEGER,
    FOREIGN KEY (type_id) REFERENCES types(id)
  )`);

  // Table Pokémon
  db.run(`CREATE TABLE IF NOT EXISTS pokemons (
    id INTEGER PRIMARY KEY,
    nom TEXT NOT NULL,
    type_principal_id INTEGER,
    type_secondaire_id INTEGER,
    niveau INTEGER DEFAULT 1,
    hp INTEGER,
    attaque INTEGER,
    defense INTEGER,
    FOREIGN KEY (type_principal_id) REFERENCES types(id),
    FOREIGN KEY (type_secondaire_id) REFERENCES types(id)
  )`);

  // Table Dresseurs
  db.run(`CREATE TABLE IF NOT EXISTS dresseurs (
    id INTEGER PRIMARY KEY,
    nom TEXT NOT NULL,
    ville_origine TEXT
  )`);

  // Table de relation Pokémon-Dresseurs
  db.run(`CREATE TABLE IF NOT EXISTS pokemon_dresseur (
    pokemon_id INTEGER,
    dresseur_id INTEGER,
    date_capture DATE,
    PRIMARY KEY (pokemon_id, dresseur_id),
    FOREIGN KEY (pokemon_id) REFERENCES pokemons(id),
    FOREIGN KEY (dresseur_id) REFERENCES dresseurs(id)
  )`);

  // Insertion de données de démonstration
  const insertTypes = db.prepare(`INSERT OR IGNORE INTO types (id, nom, couleur) VALUES (?, ?, ?)`);
  insertTypes.run(1, 'Normal', '#A8A878');
  insertTypes.run(2, 'Feu', '#F08030');
  insertTypes.run(3, 'Eau', '#6890F0');
  insertTypes.run(4, 'Plante', '#78C850');
  insertTypes.run(5, 'Électrik', '#F8D030');
  insertTypes.run(6, 'Poison', '#A040A0');
  insertTypes.run(7, 'Vol', '#A890F0');
  insertTypes.finalize();

  const insertDresseurs = db.prepare(`INSERT OR IGNORE INTO dresseurs (id, nom, ville_origine) VALUES (?, ?, ?)`);
  insertDresseurs.run(1, 'Sacha', 'Bourg-Palette');
  insertDresseurs.run(2, 'Ondine', 'Azuria');
  insertDresseurs.run(3, 'Pierre', 'Argenta');
  insertDresseurs.finalize();

  const insertPokemons = db.prepare(`INSERT OR IGNORE INTO pokemons (id, nom, type_principal_id, type_secondaire_id, niveau, hp, attaque, defense) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);
  insertPokemons.run(1, 'Pikachu', 5, null, 25, 35, 55, 40);
  insertPokemons.run(2, 'Carapuce', 3, null, 10, 44, 48, 65);
  insertPokemons.run(3, 'Salameche', 2, null, 15, 39, 52, 43);
  insertPokemons.run(4, 'Bulbizarre', 4, 6, 12, 45, 49, 49);
  insertPokemons.run(5, 'Roucool', 1, 7, 5, 40, 45, 40);
  insertPokemons.run(6, 'Miaouss', 1, null, 18, 40, 45, 35);
  insertPokemons.finalize();

  const insertAttaques = db.prepare(`INSERT OR IGNORE INTO attaques (id, nom, type_id, puissance, precision_) VALUES (?, ?, ?, ?, ?)`);
  insertAttaques.run(1, 'Éclair', 5, 40, 100);
  insertAttaques.run(2, 'Lance-Flammes', 2, 90, 100);
  insertAttaques.run(3, 'Pistolet à O', 3, 40, 100);
  insertAttaques.run(4, 'Fouet Lianes', 4, 45, 100);
  insertAttaques.run(5, 'Tornade', 7, 40, 100);
  insertAttaques.run(6, 'Dard-Venin', 6, 15, 100);
  insertAttaques.finalize();

  const insertPossessions = db.prepare(`INSERT OR IGNORE INTO pokemon_dresseur (pokemon_id, dresseur_id, date_capture) VALUES (?, ?, ?)`);
  const today = new Date().toISOString().split('T')[0];
  insertPossessions.run(1, 1, today);
  insertPossessions.run(2, 2, today);
  insertPossessions.run(3, 3, today);
  insertPossessions.run(5, 1, today);
  insertPossessions.run(6, 1, today);
  insertPossessions.finalize();

  console.log('Base de données initialisée avec des données de démonstration.');
});

db.close();