import React, { useState } from "react";
import{useNavigate} from 'react-router-dom' ;
const AddRH = () => {
  
  const [Mail, setEmail] = useState("");
  const [Motdepasse, setMotdepasse] = useState("");
  const navigate = useNavigate();

  const collectData = async () => {
    console.warn( Mail, Motdepasse);
    try {
      const RHData = {
        
        Mail,
        Motdepasse,
      };
      const response = await fetch("http://localhost:5000/AddRH", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(RHData),
      });
      const data = await response.json();
      console.warn(data);
      localStorage.setItem("Employe",JSON.stringify(data))
    } catch (error) {
      console.error("Error adding employee:", error);
    
    }
   
    navigate("/");
  };

  return (
    <div className="register">
      <h1>Add RH</h1>
      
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
        placeholder=" Password"
        value={Motdepasse}
        onChange={(e) => setMotdepasse(e.target.value)}
      />
      <button onClick={collectData} className="appButton" type="button" >
        ADD ME !!
      </button >
    </div>
  );
};

export default AddRH;