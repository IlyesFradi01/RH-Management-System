import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';

const AddEm = () => {
  const [Nom, setNom] = useState("");
  const [Prenom, setPrenom] = useState("");
  const [Numero, setNumero] = useState("");
  const [Departement, setDepartement] = useState("");
  const [Mail, setEmail] = useState("");
  const [Motdepasse, setMotdepasse] = useState("");
  const [errors, setErrors] = useState({}); // Store errors for each field
  const navigate = useNavigate();

  const collectData = async () => {
    try {
      const employeeData = {
        Nom,
        Prenom,
        Numero,
        Departement,
        Mail,
        Motdepasse,
      };

      // Validation for each field
      const fieldErrors = {
        Nom: !Nom.trim() && "Saisissez un nom",
        Prenom: !Prenom.trim() && "Saisissez un prénom",
        Numero: !(/^\d+$/.test(Numero)) && "Le numéro doit être un nombre",
        Departement: !Departement.trim() && "Saisissez un département",
        Mail: !/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(Mail) && "Format d'email invalide",
        Motdepasse: !Motdepasse.trim() && "Saisissez un mot de passe",
      };

      setErrors(fieldErrors);

      // Check if any field has an error
      if (Object.values(fieldErrors).some(err => err)) {
        return; // Stop further processing if there are errors
      }

      const response = await fetch("http://localhost:5000/AddEm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(employeeData),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem("Employe", JSON.stringify(data));
        navigate("/");
      } else {
        // Get error message from server response
        const errorMessage = await response.text();
        alert(`Erreur lors de l'ajout de l'employé: ${errorMessage}`);
      }
    } catch (error) {
      console.error("Erreur lors de l'ajout de l'employé:", error);
      alert("Erreur lors de l'ajout de l'employé. Veuillez réessayer.");
    }
  };

  return (
    <div className="register">
      <h1>Ajouter un Employé</h1>
      <input
        className="inputBox"
        type="text"
        placeholder="Nom"
        value={Nom}
        onChange={(e) => setNom(e.target.value)}
      />
      {errors.Nom && <span className="invalid-input">{errors.Nom}</span>}

      <input
        className="inputBox"
        type="text"
        placeholder=" Prenom"
        value={Prenom}
        onChange={(e) => setPrenom(e.target.value)}
      />
       {errors.Prenom && <span className="invalid-input">{errors.Prenom}</span>}

      <input
        className="inputBox"
        type="text"
        placeholder="Numero"
        value={Numero}
        onChange={(e) => setNumero(e.target.value)}
      />
       {errors.Numero && <span className="invalid-input">{errors.Numero}</span>}

      <input
        className="inputBox"
        type="text"
        placeholder="Departement"
        value={Departement}
        onChange={(e) => setDepartement(e.target.value)}
      />
       {errors.Departement && <span className="invalid-input">{errors.Departement}</span>}

      <input
        className="inputBox"
        type="text"
        placeholder="Email"
        value={Mail}
        onChange={(e) => setEmail(e.target.value)}
      />
       {errors.Mail && <span className="invalid-input">{errors.Mail}</span>}

      <input
        className="inputBox"
        type="password"
        placeholder="Mot de passe"
        value={Motdepasse}
        onChange={(e) => setMotdepasse(e.target.value)}
      />
       {errors.Motdepasse && <span className="invalid-input">{errors.Motdepasse}</span>}

      <button onClick={collectData} className="appButton" type="button">
        AJOUTER !!
      </button>
    </div>
  );
};

export default AddEm;
