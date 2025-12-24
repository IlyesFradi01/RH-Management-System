const  Mongoose  = require('mongoose');
const BAdminSchema = require('../Schemas/BAdmin');
const BAdmin= Mongoose.model('Admin',BAdminSchema);
async function createBAdmin(){
    const badmin = new BAdmin({
        Email: "admin@admin.tn" ,
        motdepasse:"admin123"
    
    });
    const result = await badmin.save();
console.log(result);

};
module.exports = BAdmin;
