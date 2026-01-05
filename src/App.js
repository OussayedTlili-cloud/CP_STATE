// src/App.js
import React from 'react'; // Import de React pour créer des composants
import PersonProfile from './PersonProfile'; // Import du composant PersonProfile
import './App.css'; // Import des styles CSS

// Définition du composant principal App
class App extends React.Component {
  render() {
    return (
      <div className="App">
        {/* En-tête de l'application */}
        <header className="App-header">
          <h1>Person Profile Application</h1>
          <p>Découvrez le profil d'une personne</p>
        </header>
        
        {/* Section principale contenant le composant PersonProfile */}
        <main className="App-main">
          <PersonProfile /> {/* Composant qui affiche le profil */}
        </main>
        
        {/* Pied de page */}
        <footer className="App-footer">
          <p>Checkpoint React - Composant Class avec State</p>
        </footer>
      </div>
    );
  }
}

export default App; // Export du composant pour utilisation dans index.js