const  Mongoose  = require('mongoose');
const CongeSchema = require('../Schemas/Conge');
const Conge= Mongoose.model('Conge',CongeSchema);
async function createConge(){
    const conge = new Conge({
    date: 13/4/2024,
    Duree: 7,
    });
    const result = await conge.save();
console.log(result);

};
module.exports ={createConge};