# Employee Management System - Backend API

A Node.js and Express.js RESTful API backend for the Employee Management System. This backend provides endpoints for managing employees, leave requests, administrators, and authentication.

## 🛠️ Technologies Used

- **Node.js**: JavaScript runtime
- **Express.js 4.19.2**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose 8.3.0**: MongoDB object modeling
- **CORS 2.8.5**: Cross-Origin Resource Sharing
- **Body Parser**: Request body parsing (built into Express)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account or local MongoDB instance
- MongoDB connection string

## 🚀 Getting Started

### 1. Navigate to Back-end Directory

```bash
cd Back-end
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure MongoDB Connection

Edit `connection/connect.js` and update the MongoDB connection string:

```javascript
const connectionString = 'mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority';
```

**For MongoDB Atlas:**
- Create a cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Get your connection string
- Whitelist your IP address in Network Access
- Create a database user with read/write permissions

**For Local MongoDB:**
```javascript
const connectionString = 'mongodb://localhost:27017/HR';
```

### 4. Start the Server

#### Development Mode (with auto-reload):
```bash
npm start
```

#### Production Mode:
```bash
node index.js
```

The server will start on **http://localhost:5000**

## 📁 Project Structure

```
Back-end/
├── index.js              # Main server file with all routes
├── package.json          # Dependencies and scripts
├── connection/
│   └── connect.js        # MongoDB connection configuration
├── Models/
│   ├── Admin.js          # Admin model
│   ├── Badmin.js         # BAdmin model
│   ├── conge.js          # Leave request model
│   ├── Employe.js        # Employee model
│   └── Pointage.js       # Attendance/Time tracking model
└── Schemas/
    ├── Admin.js          # Admin schema
    ├── BAdmin.js         # BAdmin schema
    ├── Conge.js          # Leave request schema
    ├── Employe.js        # Employee schema
    └── Pointage.js       # Attendance schema
```

## 🔌 API Endpoints

### Authentication

#### Employee Login (Mobile)
- **POST** `/employe/login`
- **Description**: Login for employees using mobile app
- **Request Body**:
  ```json
  {
    "Mail": "employee@example.com",
    "Motdepasse": "password123"
  }
  ```
- **Response** (Success):
  ```json
  {
    "success": true,
    "message": "Login successful",
    "employe": { ... }
  }
  ```
- **Response** (Error):
  ```json
  {
    "success": false,
    "message": "Invalid email or password"
  }
  ```

#### Admin Login (Web)
- **POST** `/login`
- **Description**: Login for HR administrators (web)
- **Request Body**:
  ```json
  {
    "Email": "admin@example.com",
    "Motdepasse": "password123"
  }
  ```
- **Response**: Similar to employee login

#### BAdmin Login
- **POST** `/Alogin`
- **Description**: Login for BAdmin users
- **Request Body**:
  ```json
  {
    "Email": "badmin@example.com",
    "Motdepasse": "password123"
  }
  ```

### Employee Management

#### Get All Employees
- **GET** `/Employe`
- **Description**: Retrieve all employees
- **Response**:
  ```json
  [
    {
      "_id": "...",
      "Nom": "Doe",
      "Prenom": "John",
      "Mail": "john@example.com",
      ...
    }
  ]
  ```

#### Get Employee by ID
- **GET** `/Employe/:id`
- **Description**: Get a specific employee by ID
- **Response**: Employee object

#### Create Employee
- **POST** `/addem`
- **Description**: Add a new employee
- **Request Body**: Employee object with all fields
- **Response**: Created employee object

#### Update Employee
- **PUT** `/Employe/:id`
- **Description**: Update an existing employee
- **Request Body**: Fields to update
- **Response**: Update result

#### Delete Employee
- **DELETE** `/Employe/:id`
- **Description**: Delete an employee
- **Response**:
  ```json
  {
    "success": true,
    "message": "Employé supprimé avec succès."
  }
  ```

### Leave Requests (Congés)

#### Get All Leave Requests
- **GET** `/Conge`
- **Description**: Retrieve all leave requests
- **Response**: Array of leave request objects

#### Create Leave Request
- **POST** `/Conge`
- **Description**: Submit a new leave request
- **Request Body**:
  ```json
  {
    "DateDebut": "01/01/2024",
    "DateFin": "05/01/2024",
    "Type": "Annual",
    "Raison": "Vacation",
    "Status": "Pending",
    "IdEmploye": "..."
  }
  ```

### Administrator Management

#### Create HR Admin
- **POST** `/addrh`
- **Description**: Create a new HR administrator
- **Request Body**:
  ```json
  {
    "Email": "admin@example.com",
    "Motdepasse": "password123"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "Admin created successfully",
    "admin": { ... }
  }
  ```

## 🗄️ Database Schema

### Employee Schema
- `Nom`: String (Last name)
- `Prenom`: String (First name)
- `Mail`: String (Email)
- `Motdepasse`: String (Password)
- `Departement`: String (Department)
- Additional fields as defined in `Schemas/Employe.js`

### Leave Request Schema (Conge)
- `DateDebut`: String (Start date)
- `DateFin`: String (End date)
- `Type`: String (Leave type)
- `Raison`: String (Reason)
- `Status`: String (Pending/Approved/Rejected)
- `IdEmploye`: ObjectId (Reference to employee)

### Admin Schema
- `Email`: String
- `Motdepasse`: String

## 🔧 Configuration

### CORS
CORS is enabled for all origins. For production, configure specific origins:

```javascript
app.use(cors({
  origin: 'http://localhost:3000', // Front-end URL
  credentials: true
}));
```

### Port
The server runs on port **5000** by default. To change:

```javascript
const PORT = process.env.PORT || 5000;
app.listen(PORT);
```

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Verify connection string is correct
   - Check MongoDB Atlas network access (IP whitelist)
   - Ensure database user has proper permissions
   - Verify password special characters are URL-encoded

2. **Port Already in Use**
   - Change port in `index.js`
   - Or kill the process using port 5000:
     ```bash
     # Windows
     netstat -ano | findstr :5000
     taskkill /PID <PID> /F
     
     # Linux/Mac
     lsof -ti:5000 | xargs kill
     ```

3. **Module Not Found**
   - Run `npm install` again
   - Delete `node_modules` and `package-lock.json`, then reinstall

4. **CORS Errors**
   - Ensure CORS middleware is properly configured
   - Check frontend is making requests to correct URL

## 🔐 Security Considerations

### Current Implementation
- Basic authentication (email/password)
- No password hashing (⚠️ **Not secure for production**)
- CORS enabled for all origins

### Production Recommendations
- **Password Hashing**: Use bcrypt or similar
- **JWT Tokens**: Implement token-based authentication
- **HTTPS**: Use SSL/TLS certificates
- **Rate Limiting**: Prevent brute force attacks
- **Input Validation**: Validate and sanitize all inputs
- **Environment Variables**: Store sensitive data in `.env`
- **CORS**: Restrict to specific origins
- **Helmet.js**: Add security headers

### Example with Environment Variables

Create `.env` file:
```env
MONGODB_URI=mongodb+srv://...
PORT=5000
JWT_SECRET=your-secret-key
```

Install dotenv:
```bash
npm install dotenv
```

Use in code:
```javascript
require('dotenv').config();
const connectionString = process.env.MONGODB_URI;
```

## 📝 Development Notes

- The server uses Express.js for routing
- Mongoose is used for MongoDB operations
- All routes are defined in `index.js`
- Error handling is implemented for most endpoints
- Responses follow a consistent format with `success` and `message` fields

## 🚀 Deployment

### Environment Setup
1. Set up MongoDB Atlas cluster
2. Configure environment variables
3. Set up CORS for production domain
4. Enable HTTPS

### Deployment Platforms
- **Heroku**: Easy deployment with Git
- **AWS**: EC2 or Elastic Beanstalk
- **DigitalOcean**: Droplet with Node.js
- **Railway**: Simple Node.js deployment
- **Render**: Free tier available

### Example Deployment Script

```bash
# Install PM2 for process management
npm install -g pm2

# Start server with PM2
pm2 start index.js --name "employee-api"

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
```

## 📊 API Testing

### Using Postman
1. Import the API endpoints
2. Set request method and URL
3. Add request body (for POST/PUT)
4. Send request and view response

### Using cURL

Example:
```bash
curl -X POST http://localhost:5000/employe/login \
  -H "Content-Type: application/json" \
  -d '{"Mail":"test@example.com","Motdepasse":"password123"}'
```

## 📄 License

This project is part of a PFE (Final Year Project) and is for educational purposes.

## 👥 Contributors

- Project developed as part of PFE (Final Year Project)

## 📞 Support

For issues:
1. Check MongoDB connection
2. Verify all dependencies are installed
3. Check server logs for errors
4. Ensure port 5000 is available

---

**Note**: This backend is designed to work with the Front-end (React) and Flutter mobile applications. Make sure all three components are properly configured and running.

