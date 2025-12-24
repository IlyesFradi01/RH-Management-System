import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const UpdateEmployee = () => {
  const [Nom, setNom] = useState("");
  const [Prenom, setPrenom] = useState("");
  const [Numero, setNumero] = useState("");
  const [Departement, setDepartement] = useState("");
  const [Mail, setEmail] = useState("");
  const [Motdepasse, setMotdepasse] = useState("");

  const params = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (params.id) {
      getEmployeeDetails();
    }
  }, [params.id]);

  const getEmployeeDetails = async () => {
    try {
      let result = await fetch(`http://localhost:5000/Employe/${params.id}`);
      if (result.ok) {
        result = await result.json();

        setNom(result.Nom);
        setPrenom(result.Prenom);
        setNumero(result.Numero);
        setDepartement(result.Departement);
        setEmail(result.Mail);
        setMotdepasse(result.Motdepasse);
      }
    } catch (error) {
      console.error("Error fetching employee details:", error);
    }
  };

  const update = async () => {
    let result = await fetch(`http://localhost:5000/Employe/${params.id}`, {
      method: "Put",
      body: JSON.stringify({
        Nom,
        Prenom,
        Numero,
        Departement,
        Mail,
        Motdepasse,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    result = await result.json();
    console.log(result);
    if (result) {
      navigate("/employee");
    }
  };

  return (
    <div className="register">
      <h1>Update Employee</h1>
      <input
        className="inputBox"
        type="text"
        placeholder="Nom"
        value={Nom}
        onChange={(e) => setNom(e.target.value)}
      />

      <input
        className="inputBox"
        type="text"
        placeholder="Prenom"
        value={Prenom}
        onChange={(e) => setPrenom(e.target.value)}
      />

      <input
        className="inputBox"
        type="text"
        placeholder="Numero"
        value={Numero}
        onChange={(e) => setNumero(e.target.value)}
      />

      <input
        className="inputBox"
        type="text"
        placeholder="Departement"
        value={Departement}
        onChange={(e) => setDepartement(e.target.value)}
      />

      <input
        className="inputBox"
        type="text"
        placeholder="Email"
        value={Mail}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="inputBox"
        type="password"
        placeholder="Password"
        value={Motdepasse}
        onChange={(e) => setMotdepasse(e.target.value)}
      />

      <button onClick={update} className="appButton" type="button">
        Update Employee
      </button>
    </div>
  );
};

export default UpdateEmployee;
