// src/App.js
import React from 'react';
import PersonProfile from './PersonProfile';
import './App.css';

class App extends React.Component {
  render() {
    return (
      <div className="App">
        <header className="App-header">
          <h1>Portfolio Professionnel</h1>
          <p>Gestion d'état et cycle de vie React</p>
        </header>
        
        <main className="App-main">
          <PersonProfile />
        </main>
        
        <footer className="App-footer">
          <p>Développé avec React • Oussayed Tlili • Checkpoint Composants Classe</p>
        </footer>
      </div>
    );
  }
}

export default App;