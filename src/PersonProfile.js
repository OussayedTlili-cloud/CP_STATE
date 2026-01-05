// src/PersonProfile.js
import React from 'react'; // Import de React pour utiliser les composants classe

// Définition du composant PersonProfile en tant que classe
class PersonProfile extends React.Component {
  // 1. CONSTRUCTOR - Premier lifecycle exécuté
  constructor(props) {
    super(props); // Appel obligatoire au constructeur parent
    console.log('1. Constructor exécuté - Initialisation du state');
    
    // Initialisation du state avec les données de la personne
    this.state = {
      // Objet person contenant les informations du profil
      person: {
        fullName: "Marie Dupont", // Nom complet
        bio: "Développeuse React passionnée avec 5 ans d'expérience dans le développement web moderne. J'aime créer des interfaces utilisateur intuitives et performantes.", // Biographie
        imgSrc: "https://randomuser.me/api/portraits/women/32.jpg", // URL de l'image
        profession: "Développeuse Frontend React" // Profession
      },
      shows: false, // Booléen qui contrôle l'affichage du profil
      mountTime: new Date(), // Date de montage du composant
      timeSinceMount: 0 // Temps écoulé depuis le montage (en secondes)
    };
    
    // Liaison de la méthode toggleShow au contexte actuel (this)
    // Nécessaire pour que 'this' fonctionne dans les méthodes de classe
    this.toggleShow = this.toggleShow.bind(this);
  }

  // 2. COMPONENTDIDMOUNT - Exécuté après le premier rendu
  componentDidMount() {
    console.log('3. ComponentDidMount exécuté - Composant monté');
    
    // Configuration d'un intervalle pour mettre à jour le timer
    // setInterval appelle updateTimer toutes les 1000ms (1 seconde)
    this.timerID = setInterval(() => this.updateTimer(), 1000);
  }

  // 3. COMPONENTWILLUNMOUNT - Exécuté avant la destruction du composant
  componentWillUnmount() {
    console.log('ComponentWillUnmount exécuté - Nettoyage');
    
    // Nettoyage essentiel : arrêt de l'intervalle pour éviter les fuites mémoire
    if (this.timerID) {
      clearInterval(this.timerID);
    }
  }

  // Méthode pour mettre à jour le timer
  updateTimer() {
    // Calcul du temps écoulé depuis le montage (en secondes)
    const secondsSinceMount = Math.floor(
      (new Date() - this.state.mountTime) / 1000
    );
    
    // Mise à jour du state avec le nouveau temps
    this.setState({
      timeSinceMount: secondsSinceMount
    });
  }

  // Méthode pour basculer l'affichage du profil
  toggleShow() {
    console.log('Bouton cliqué - shows:', !this.state.shows);
    
    // Mise à jour du state en inversant la valeur de shows
    // setState déclenche un re-rendu du composant
    this.setState(prevState => ({
      shows: !prevState.shows // Inverse la valeur actuelle (true ↔ false)
    }));
  }

  // 4. RENDER - Méthode qui retourne le JSX à afficher
  render() {
    console.log('2. Render exécuté - Génération du JSX');
    
    // Destructuring pour accéder facilement aux valeurs du state
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div className="person-profile">
        {/* Bouton pour afficher/masquer le profil */}
        <button 
          className="toggle-button" 
          onClick={this.toggleShow} // Au clic, appelle toggleShow
        >
          {/* Texte du bouton qui change selon l'état */}
          {shows ? 'Masquer le Profil' : 'Afficher le Profil'}
        </button>

        {/* Condition : affiche le profil seulement si shows est true */}
        {shows && (
          <div className="profile-card">
            {/* Image de la personne */}
            <img 
              src={person.imgSrc} 
              alt={person.fullName} 
              className="profile-image"
            />
            
            {/* Informations du profil */}
            <div className="profile-info">
              <h2>{person.fullName}</h2> {/* Nom complet */}
              <h3>{person.profession}</h3> {/* Profession */}
              <p className="bio">{person.bio}</p> {/* Biographie */}
            </div>
          </div>
        )}

        {/* Affichage du temps écoulé depuis le montage */}
        <div className="timer">
          <p>
            {/* Affichage conditionnel du texte pluriel/singulier */}
            Temps écoulé depuis le montage : {timeSinceMount} seconde
            {timeSinceMount !== 1 ? 's' : ''} {/* Ajout du 's' si pluriel */}
          </p>
          <small>(Ce timer continue même si le profil est masqué)</small>
        </div>

        {/* Information sur l'état actuel */}
        <div className="state-info">
          <p>État actuel : shows = {shows.toString()}</p>
          <p>Profil {shows ? 'visible' : 'masqué'}</p>
        </div>
      </div>
    );
  }
}

export default PersonProfile; // Export du composant