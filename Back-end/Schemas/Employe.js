const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const employeSchema = new Schema({
 
Nom: { type: String },
Prenom: { type: String },
Numero: { type: Number },
 
Departement: { type: String },
    
    Mail: { type: String },
   
   Motdepasse: { type: String },

  

});

const Employe = mongoose.model('Employe', employeSchema);

async function createEmploye(employeData) {
    const employe = new Employe(employeData);
    return await employe.save();
}

module.exports = { createEmploye };
module.exports = mongoose.model('Employe', employeSchema);