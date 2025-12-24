const  Mongoose  = require('mongoose');
const AdminSchema = require('../Schemas/Admin');
const Admin= Mongoose.model('Admin',AdminSchema);
async function createAdmin(){
    const admin = new Admin({
        Email: "admin@admin.tn" ,
        motdepasse:"admin123"
    
    });
    const result = await admin.save();
console.log(result);

};
module.exports = Admin;
