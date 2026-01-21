# Pokédex Manager

Une application web légère pour gérer une collection Pokémon, fonctionnant entièrement dans le navigateur avec une base de données SQLite.

## Fonctionnalités

- **Gestion des Pokémon** : Ajouter, modifier, supprimer et lister les Pokémon.
- **Gestion des Dresseurs** : Gérer les dresseurs et leurs badges.
- **Associations** : Lier les Pokémon aux dresseurs (relation many-to-many).
- **Statistiques** : Visualiser les données avec des graphiques.
- **Recherche** : Rechercher des Pokémon par nom.
- **Persistance locale** : Les données sont stockées dans le navigateur.

## Structure de la base de données

L'application utilise 5 tables SQLite :

1. **types** : Types élémentaires (Feu, Eau, Plante, etc.)
2. **attaques** : Liste des attaques avec puissance, précision et type.
3. **pokemons** : Informations sur les Pokémon (nom, niveau, statistiques, types).
4. **dresseurs** : Dresseurs (nom, ville, badges).
5. **pokemon_dresseur** : Table de liaison entre Pokémon et Dresseurs (many-to-many).

## Technologies utilisées

- HTML, CSS, JavaScript
- [Font Awesome](https://fontawesome.com/) : Icônes.

## Installation et exécution

Aucune installation n'est requise ! L'application s'exécute entièrement dans le navigateur.

1. Téléchargez ou clonez ce dépôt.
Ou, si vous souhaitez utiliser un serveur local (pour éviter les restrictions CORS par exemple) :

```bash
# Pour charger les datas
node database.js 
# Dans le répertoire du projet, démarrez un serveur HTTP simple
node server.js
# Puis accédez à http://localhost:3000
