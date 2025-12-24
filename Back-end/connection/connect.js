const mongoose = require('mongoose')
// Replace this connection string with your MongoDB Atlas connection string
// Format: mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/HR?retryWrites=true&w=majority
// Note: If your password contains special characters, URL encode them (e.g., @ becomes %40, # becomes %23)

const connectionString = 'mongodb+srv://ilyes:ilyes123@cluster0.qr0gp2u.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

mongoose.connect(connectionString, {
    // Connection options
})
.then (
    ()=> {
        console.log('connected to MongoDB.....');
        
    }
)
.catch (
    (err)=> {
        console.error('MongoDB connection error:', err.message);
        if (err.code === 8000) {
            console.error('\nAuthentication failed. Please check:');
            console.error('1. Username and password are correct');
            console.error('2. Password special characters are URL-encoded (if any)');
            console.error('3. IP address is whitelisted in MongoDB Atlas Network Access');
            console.error('4. Database user exists and has proper permissions');
        }
        process.exit(1);
    }
)
module.exports = mongoose;