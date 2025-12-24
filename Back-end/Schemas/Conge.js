
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const CongeSchema = new Schema({
 
    date :{ type:Date },
    Duree:{type:Number}
});

const Conge = mongoose.model('Conge', CongeSchema);

async function createConge(congeData) {
    const conge = new Conge(congeData);
    return await conge.save();
}

module.exports = { createConge };
module.exports = mongoose.model('Conge', CongeSchema);