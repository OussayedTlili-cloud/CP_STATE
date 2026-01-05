// src/PersonProfile.js
import React from 'react';

class PersonProfile extends React.Component {
  constructor(props) {
    super(props);
    
    // État initial avec vos informations
    this.state = {
      person: {
        fullName: "Oussayed Tlili",
        bio: "Développeur FullStack expérimenté avec une expertise approfondie en React, JavaScript et technologies modernes du web. Passionné par la création d'applications performantes, scalables et maintenables.",
        imgSrc: "/profile.jpg", // Votre photo dans public/
        profession: "Développeur FullStack - Spécialiste React/JavaScript"
      },
      shows: false,
      displayStartTime: null,
      displayDuration: 0
    };
    
    this.toggleShow = this.toggleShow.bind(this);
  }

  // Bascule l'affichage du profil et gère le timer
  toggleShow() {
    if (!this.state.shows) {
      // Affichage du profil : démarre le timer
      this.setState({
        shows: true,
        displayStartTime: new Date(),
        displayDuration: 0
      });
      
      this.timerID = setInterval(() => this.updateTimer(), 1000);
    } else {
      // Masquage du profil : arrête et réinitialise le timer
      this.setState({ shows: false, displayDuration: 0 });
      
      if (this.timerID) {
        clearInterval(this.timerID);
        this.timerID = null;
      }
    }
  }

  // Met à jour le compteur chaque seconde
  updateTimer() {
    if (this.state.shows && this.state.displayStartTime) {
      const secondsDisplayed = Math.floor(
        (new Date() - this.state.displayStartTime) / 1000
      );
      
      this.setState({ displayDuration: secondsDisplayed });
    }
  }

  // Nettoyage à la destruction du composant
  componentWillUnmount() {
    if (this.timerID) {
      clearInterval(this.timerID);
    }
  }

  render() {
    const { person, shows, displayDuration } = this.state;

    return (
      <div className="person-profile-container">
        {/* Bouton principal */}
        <div className="button-container">
          <button 
            className="toggle-button" 
            onClick={this.toggleShow}
          >
            {shows ? 'Masquer le Profil' : 'Afficher le Profil'}
          </button>
        </div>

        {/* Carte de profil conditionnelle */}
        {shows && (
          <div className="profile-card">
            <div className="profile-header">
              {/* Photo de profil */}
              <div className="photo-container">
                <img 
                  src={person.imgSrc} 
                  alt={person.fullName}
                  className="profile-photo"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400";
                  }}
                />
              </div>
              
              {/* Informations principales */}
              <div className="profile-title">
                <h1>{person.fullName}</h1>
                <h2>{person.profession}</h2>
              </div>
            </div>

            {/* Biographie */}
            <div className="profile-bio">
              <p>{person.bio}</p>
            </div>

            {/* Compétences */}
            <div className="profile-skills">
              <h3>Compétences Techniques</h3>
              <div className="skills-grid">
                <div className="skill-item">React</div>
                <div className="skill-item">JavaScript</div>
                <div className="skill-item">TypeScript</div>
                <div className="skill-item">Node.js</div>
                <div className="skill-item">Next.js</div>
                <div className="skill-item">MongoDB</div>
                <div className="skill-item">Express.js</div>
                <div className="skill-item">REST APIs</div>
                <div className="skill-item">Git</div>
                <div className="skill-item">Docker</div>
              </div>
            </div>
          </div>
        )}

        {/* Timer conditionnel */}
        {shows && (
          <div className="timer-display">
            <div className="timer-content">
              <span className="timer-icon">⏱️</span>
              <div className="timer-text">
                <p className="timer-value">{displayDuration} seconde{displayDuration !== 1 ? 's' : ''}</p>
                <p className="timer-label">Temps d'affichage</p>
              </div>
            </div>
            <p className="timer-note">Le compteur se réinitialise à 0 quand le profil est masqué</p>
          </div>
        )}

        {/* Indicateur d'état */}
        <div className="status-indicator">
          <div className={`status-dot ${shows ? 'active' : 'inactive'}`}></div>
          <span>Profil {shows ? 'Visible' : 'Masqué'}</span>
        </div>
      </div>
    );
  }
}

export default PersonProfile;