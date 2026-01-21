document.addEventListener('DOMContentLoaded', function() {
    // Gestion des onglets
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
  
    tabButtons.forEach(button => {
      button.addEventListener('click', () => {
        const tabName = button.getAttribute('data-tab');
  
        // Désactiver tous les onglets
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
  
        // Activer l'onglet cliqué
        button.classList.add('active');
        document.getElementById(tabName).classList.add('active');
  
        // Charger les données si nécessaire
        if (tabName === 'pokemons') {
          loadPokemons();
        } else if (tabName === 'dresseurs') {
          loadDresseurs();
        } else if (tabName === 'types') {
          loadTypes();
        } else if (tabName === 'attaques') {
          loadAttaques();
        }
      });
    });
  
    // Modal pour ajouter un Pokémon
    const modal = document.getElementById('addPokemonModal');
    const addBtn = document.getElementById('addPokemonBtn');
    const closeBtn = document.querySelector('.close');
  
    addBtn.addEventListener('click', () => {
      modal.style.display = 'block';
      loadTypesForSelect();
    });
  
    closeBtn.addEventListener('click', () => {
      modal.style.display = 'none';
    });
  
    window.addEventListener('click', (event) => {
      if (event.target == modal) {
        modal.style.display = 'none';
      }
    });
  
    // Charger les types pour les select
    function loadTypesForSelect() {
      fetch('/api/types')
        .then(response => response.json())
        .then(types => {
          const typePrincipalSelect = document.getElementById('type_principal');
          const typeSecondaireSelect = document.getElementById('type_secondaire');
  
          // Vider les options sauf la première
          typePrincipalSelect.innerHTML = '<option value="">Sélectionnez un type</option>';
          typeSecondaireSelect.innerHTML = '<option value="">Aucun</option>';
  
          types.forEach(type => {
            const option1 = document.createElement('option');
            option1.value = type.id;
            option1.textContent = type.nom;
            typePrincipalSelect.appendChild(option1);
  
            const option2 = document.createElement('option');
            option2.value = type.id;
            option2.textContent = type.nom;
            typeSecondaireSelect.appendChild(option2);
          });
        });
    }
  
    // Formulaire d'ajout de Pokémon
    document.getElementById('pokemonForm').addEventListener('submit', function(event) {
      event.preventDefault();
  
      const pokemon = {
        nom: document.getElementById('nom').value,
        type_principal_id: document.getElementById('type_principal').value,
        type_secondaire_id: document.getElementById('type_secondaire').value || null,
        niveau: document.getElementById('niveau').value,
        hp: document.getElementById('hp').value,
        attaque: document.getElementById('attaque').value,
        defense: document.getElementById('defense').value
      };
  
      fetch('/api/pokemons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pokemon)
      })
        .then(response => response.json())
        .then(data => {
          alert('Pokémon ajouté avec succès !');
          modal.style.display = 'none';
          loadPokemons(); // Recharger la liste
          this.reset();
        })
        .catch(error => console.error('Erreur:', error));
    });
  
    // Fonctions pour charger les données
    function loadPokemons() {
      fetch('/api/pokemons')
        .then(response => response.json())
        .then(pokemons => {
          const tbody = document.querySelector('#pokemonTable tbody');
          tbody.innerHTML = '';
  
          pokemons.forEach(p => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
              <td>${p.id}</td>
              <td>${p.nom}</td>
              <td>${p.type_principal}</td>
              <td>${p.type_secondaire || 'Aucun'}</td>
              <td>${p.niveau}</td>
              <td>${p.hp}</td>
              <td>${p.attaque}</td>
              <td>${p.defense}</td>
              <td>
                <button class="delete-btn" data-id="${p.id}">Supprimer</button>
              </td>
            `;
            tbody.appendChild(tr);
          });
  
          // Ajouter les événements pour les boutons de suppression
          document.querySelectorAll('.delete-btn').forEach(button => {
            button.addEventListener('click', function() {
              const id = this.getAttribute('data-id');
              if (confirm('Voulez-vous vraiment supprimer ce Pokémon ?')) {
                fetch(`/api/pokemons/${id}`, { method: 'DELETE' })
                  .then(response => response.json())
                  .then(data => {
                    alert(data.message);
                    loadPokemons();
                  });
              }
            });
          });
        });
    }
  
    function loadDresseurs() {
      fetch('/api/dresseurs')
        .then(response => response.json())
        .then(dresseurs => {
          const tbody = document.querySelector('#dresseurTable tbody');
          tbody.innerHTML = '';
  
          dresseurs.forEach(d => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
              <td>${d.id}</td>
              <td>${d.nom}</td>
              <td>${d.ville_origine}</td>
              <td>${d.nb_pokemon}</td>
            `;
            tbody.appendChild(tr);
          });
        });
    }
  
    function loadTypes() {
      fetch('/api/types')
        .then(response => response.json())
        .then(types => {
          const tbody = document.querySelector('#typeTable tbody');
          tbody.innerHTML = '';
  
          types.forEach(t => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
              <td>${t.id}</td>
              <td>${t.nom}</td>
              <td style="background-color:${t.couleur}">${t.couleur}</td>
            `;
            tbody.appendChild(tr);
          });
        });
    }
  
    function loadAttaques() {
      fetch('/api/attaques')
        .then(response => response.json())
        .then(attaques => {
          const tbody = document.querySelector('#attaqueTable tbody');
          tbody.innerHTML = '';
  
          attaques.forEach(a => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
              <td>${a.id}</td>
              <td>${a.nom}</td>
              <td>${a.type_id}</td>
              <td>${a.puissance}</td>
              <td>${a.precision_}</td>
            `;
            tbody.appendChild(tr);
          });
        });
    }
  
    // Charger les Pokémon au démarrage
    loadPokemons();
  });