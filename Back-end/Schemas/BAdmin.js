const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const BAdminSchema = new Schema({
 
    Email: { type: String, unique: true ,require:true },
    
   Motdepasse: { type: String ,require:true },

   
});

const BAdmin= mongoose.model('BAdmin', BAdminSchema);

async function createBAdmin(employeData) {
    const badmin = new BAdmin(employeData);
    return await badmin.save();
}

module.exports = { createBAdmin };
module.exports =  mongoose.model('BAdmin', BAdminSchema);