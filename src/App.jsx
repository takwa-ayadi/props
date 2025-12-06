// src/App.jsx
import React, { Component } from "react";
// 👉 Import de l'image locale
import messiImg from "./assets/messi.jpg";

class App extends Component {
  constructor(props) {
    super(props);
    // ✅ Définition du state
    this.state = {
      person: {
        fullName: "Lionel Messi",
        bio: "Footballeur argentin, considéré comme l'un des meilleurs joueurs de l'histoire.",
        imgSrc: messiImg, 
        profession: "Footballeur"
      },
      show: false,        
      elapsedTime: 0      
    };
  }

  // ✅ Cycle de vie : après montage
  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        elapsedTime: prevState.elapsedTime + 1
      }));
    }, 1000);
  }

  // ✅ Cycle de vie : avant démontage
  componentWillUnmount() {
    clearInterval(this.timer);
  }

  // ✅ Méthode pour basculer l'affichage
  toggleShow = () => {
    this.setState((prevState) => ({ show: !prevState.show }));
  };

  render() {
    const { person, show, elapsedTime } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <h1>Mon premier composant basé sur une classe</h1>

        <button
          onClick={this.toggleShow}
          style={{
            padding: "10px 20px",
            margin: "20px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          {show ? "Cacher le profil" : "Afficher le profil"}
        </button>

        {show && (
          <div
            style={{
              border: "1px solid #ccc",
              padding: "20px",
              width: "300px",
              margin: "auto",
              borderRadius: "10px"
            }}
          >
            <img
              src={person.imgSrc}
              alt={person.fullName}
              style={{ width: "100%", borderRadius: "10px" }}
            />
            <h2>{person.fullName}</h2>
            <p><strong>Profession :</strong> {person.profession}</p>
            <p>{person.bio}</p>
          </div>
        )}

        <h3>⏱ Temps écoulé depuis le montage : {elapsedTime} secondes</h3>
      </div>
    );
  }
}

export default App;
