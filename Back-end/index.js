const express = require("express");
const cors = require("cors");
const DB = require('./connection/connect');
const AdminSchema = require('./Schemas/Admin');
const employeSchema = require('./Schemas/Employe')
const CongeSchema = require('./Schemas/Conge')
const BAdminSchema = require('./Schemas/BAdmin')




const app = express();
app.use(cors());
app.use(express.json());
app.post("/addem", async (req,resp)=>{
        let employe = await employeSchema(req.body);
        employe.save();
        resp.send(employe);
    }); 


    // Create RH (Human Resources) Admin for web login
    // Creates admin in AdminSchema collection
    app.post("/addrh", async (req,resp)=>{
      try {
        // Check if email and password are provided
        if (!req.body.Email || !req.body.Motdepasse) {
          return resp.status(400).json({ 
            success: false, 
            message: "Email and Motdepasse are required" 
          });
        }

        // Check if admin with this email already exists
        const existingAdmin = await AdminSchema.findOne({ Email: req.body.Email });
        if (existingAdmin) {
          return resp.status(409).json({ 
            success: false, 
            message: "Admin with this email already exists" 
          });
        }

        // Create new admin
        const admin = new AdminSchema({
          Email: req.body.Email,
          Motdepasse: req.body.Motdepasse
        });
        
        const savedAdmin = await admin.save();
        resp.status(201).json({ 
          success: true, 
          message: "Admin created successfully",
          admin: savedAdmin 
        });
      } catch (error) {
        console.error("Error creating admin:", error);
        resp.status(500).json({ 
          success: false, 
          message: "Error creating admin",
          error: error.message 
        });
      }
  }); 

    // Web login endpoint for RH (Human Resources) Admins
    // Uses AdminSchema collection
    app.post("/login",  async (req, resp)=>{
      try {
        if (!req.body.Email || !req.body.Motdepasse) {
          return resp.status(400).json({ 
            success: false, 
            message: "Email and Motdepasse are required" 
          });
        }

        const admin = await AdminSchema.findOne({
          Email: req.body.Email,
          Motdepasse: req.body.Motdepasse
        });
        
        if (admin) {
          resp.status(200).json({ 
            success: true, 
            message: "Login successful",
            admin: admin 
          });
        } else {
          resp.status(401).json({ 
            success: false, 
            message: "Invalid email or password" 
          });
        }
      } catch (error) {
        console.error("Login error:", error);
        resp.status(500).json({ 
          success: false, 
          message: "Error during login",
          error: error.message 
        });
      }
    })
    // Mobile login endpoint for Employees
    // Uses employeSchema collection (Mail field instead of Email)
    app.post("/employe/login", async (req, resp) => {
      try {
        if (!req.body.Mail || !req.body.Motdepasse) {
          return resp.status(400).json({ 
            success: false, 
            message: "Mail and Motdepasse are required" 
          });
        }

        const employe = await employeSchema.findOne({
          Mail: req.body.Mail,
          Motdepasse: req.body.Motdepasse
        });
        
        if (employe) {
          resp.status(200).json({ 
            success: true, 
            message: "Login successful",
            employe: employe 
          });
        } else {
          resp.status(401).json({ 
            success: false, 
            message: "Invalid email or password" 
          });
        }
      } catch (error) {
        console.error("Employee login error:", error);
        resp.status(500).json({ 
          success: false, 
          message: "Error during login",
          error: error.message 
        });
      }
    })

    app.post("/Alogin",  async (req, resp)=>{
      try {
        if (!req.body.Email || !req.body.Motdepasse) {
          return resp.status(400).json({ 
            success: false, 
            message: "Email and Motdepasse are required" 
          });
        }

        const badmin = await BAdminSchema.findOne({
          Email: req.body.Email,
          Motdepasse: req.body.Motdepasse
        });
        
        if (badmin) {
          resp.status(200).json({ 
            success: true, 
            message: "Login successful",
            admin: badmin 
          });
        } else {
          resp.status(401).json({ 
            success: false, 
            message: "Invalid email or password" 
          });
        }
      } catch (error) {
        console.error("Login error:", error);
        resp.status(500).json({ 
          success: false, 
          message: "Error during login",
          error: error.message 
        });
      }
    })

    app.get ("/Employe", async (req , resp)=> {
      const employe = await employeSchema.find();
      if (employe){
        resp.send(employe)
      }else {
        resp.send({result :"No Employee found"})
      }

    })
    app.delete("/Employe/:id", async (req, res) => {
      try {
        const result = await employeSchema.deleteOne({ _id: req.params.id });
        if (result.deletedCount === 1) {
          res.status(200).json({ success: true, message: "Employé supprimé avec succès." });
        } else {
          res.status(404).json({ success: false, message: "Aucun employé trouvé avec cet ID." });
        }
      } catch (error) {
        console.error("Erreur lors de la suppression de l'employé:", error);
        res.status(500).json({ success: false, message: "Erreur lors de la suppression de l'employé." });
      }
    });
    app.get("/Employe/:id", async (req, resp) => {
      try {
        let result = await employeSchema.findOne({ _id: req.params.id });
        if (result) {
          resp.send(result);
        } else {
          resp.status(404).send({ error: "No Employee found" });
        }
      } catch (error) {
        resp.status(500).send({ error: "Internal Server Error" });
      }
    });
    
      app.put("/Employe/:id",async (req,resp)=>{
        let result = await employeSchema.updateOne(
          {_id:req.params.id},
          {$set:req.body}

        )
        resp.send(result)
      })
      app.get ("/Conge", async (req , resp)=> {
        const conge = await CongeSchema.find();
        if (conge){
          resp.send(conge)
        }else {
          resp.send({result :"No conge found"})
        }
  
      })


app.listen(5000)

 