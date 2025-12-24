const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const AdminSchema = new Schema({
 
    Email: { type: String, unique: true ,require:true },
    
   Motdepasse: { type: String ,require:true },

   
});

const Admin= mongoose.model('Admin', AdminSchema);

async function createAdmin(employeData) {
    const admin = new Admin(employeData);
    return await admin.save();
}

module.exports = { createAdmin };
module.exports =  mongoose.model('Admin', AdminSchema);