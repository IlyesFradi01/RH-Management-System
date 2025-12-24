const  Mongoose  = require('mongoose');
const EmployeSchema = require('../Schemas/Employe');
const Employe= Mongoose.model('Employe',EmployeSchema);
async function createEmploye(){
    const employe = new Employe({
       
        Nom :'Mehdi',
        Prenom:'Mili',
        numero:99999999,
        Departement:'Dev',
        Mail: "mehdi.miliii@gmail.com" ,
        motdepasse:"123456"
    
    });
    const result = await employe.save();
console.log(result);

};
module.exports ={createEmploye};