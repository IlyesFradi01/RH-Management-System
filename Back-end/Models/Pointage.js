const  Mongoose  = require('mongoose');
const PointageSchema = require('../Schemas/Pointage');
const Pointage= Mongoose.model('Pointage',PointageSchema);
async function createPointage(){
    const pointage = new Pointage({
    
    
    });
    const result = await pointage.save();
console.log(result);

};
module.exports ={createPointage};