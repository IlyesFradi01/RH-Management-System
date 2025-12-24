import React, { useEffect } from "react";
import { useState } from "react";
import email_icon from '../Assets/email.png'
import password_icon from '../Assets/password.png'
import { useNavigate} from 'react-router-dom';
import'../Assets/login.css'
const AdminLogin =( )=>{
    const [Email , setEmail] = useState('');
    const [Motdepasse , setMotdepasse] = useState(''); 
    const navigate = useNavigate();
    const[error , setError]= useState(false);
    const[loading , setLoading]= useState(false);
   

    const redirectToPage = () => {
        window.location.href = '/login'; 
};
    useEffect(()=>{
const auth =localStorage.getItem('Badmin');
if(auth){
navigate('/');
}
    },[])
    const handleLogin = async () => {
        if (!Email || !Motdepasse) {
            setError(true);
            return false;
        }
        
        setLoading(true);
        setError(false);
        
        try {
            console.log("Attempting admin login with:", { Email, Motdepasse: "***" });
            const response = await fetch("http://localhost:5000/Alogin", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ Email: Email, Motdepasse: Motdepasse }),
            });
            
            console.log("Response status:", response.status);
            const res = await response.json();
            console.log("Login response:", res);
            
            if (response.ok && res.success && res.admin) {
                console.log("Login successful, storing Badmin:", res.admin);
                localStorage.setItem("Badmin", JSON.stringify(res.admin));
                console.log("Badmin stored in localStorage");
                navigate("/");
            } else {
                setError(true);
                console.error("Login failed:", res.message || "Invalid credentials");
            }
        } catch (error) {
            console.error("Login error:", error);
            setError(true);
            alert("Network error. Please check if the server is running on http://localhost:5000");
        } finally {
            setLoading(false);
        }
    }
   
        
    return(
        <div className="all"> 
            <div className="container">
                <div className="header">
            <button onClick={redirectToPage} className="textt" >Admin Login</button>
                </div>
                <div className="inputs">
                    
                    <div className="input">
                        <img src={email_icon} alt="Email icon"/>
                        <input 
                            type="email" 
                            placeholder="Email" 
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setError(false);
                            }} 
                            value={Email}  
                        />
                        {error && !Email && <span className="invalide-input">Saisissez une adresse e-mail</span>}
                    </div>
                    <div className="input">
                        <img src={password_icon} alt="Password icon"/>
                        <input 
                            type="password" 
                            placeholder="Password" 
                            onChange={(e) => {
                                setMotdepasse(e.target.value);
                                setError(false);
                            }} 
                            value={Motdepasse} 
                        />
                        {error && !Motdepasse && <span className="invalide-input">Saisissez un mot de passe</span>}
                        {error && Email && Motdepasse && <span className="invalide-input">Email ou mot de passe incorrect</span>}
                    </div>
                    
                    <div className="submit-container" > 
                    <button 
                        onClick={handleLogin} 
                        type="button" 
                        className="submit"
                        disabled={loading}
                    > 
                        {loading ? "Logging in..." : "Login"}
                    </button>
                    </div>
                    
                </div>
            </div>
            

            </div>
    )
}
export default AdminLogin ; 