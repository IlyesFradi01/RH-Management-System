const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const PointageSchema = new Schema({
 
    date :{
        type:Date , default: Date.now
        }

   
});

const Pointage = mongoose.model('Pointage', PointageSchema);

async function createPointage(pointageData) {
    const pointage = new Pointage(pointageData);
    return await pointage.save();
}

module.exports = { createPointage };