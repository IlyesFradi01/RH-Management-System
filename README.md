# Employee Management System - Complete Project

A comprehensive employee management system with web and mobile applications, featuring employee management, leave request processing, and administrative controls.

## 📋 Project Overview

This project consists of three main components:
1. **Backend API** - Node.js/Express RESTful API with MongoDB
2. **Web Application** - React-based admin dashboard
3. **Mobile Application** - Flutter mobile app for employees

## 🏗️ Architecture

```
┌─────────────────┐
│   Web App        │
│   (React)        │
│   Port: 3000     │
└────────┬─────────┘
         │
         │ HTTP Requests
         │
┌────────▼─────────┐
│   Backend API     │
│   (Node.js)       │
│   Port: 5000      │
└────────┬─────────┘
         │
         │ MongoDB
         │
┌────────▼─────────┐
│   MongoDB        │
│   (Atlas/Local)  │
└──────────────────┘

┌─────────────────┐
│   Mobile App    │
│   (Flutter)     │
└────────┬────────┘
         │
         │ HTTP Requests
         │
         └───────────┐
                     │
         ┌───────────▼─────────┐
         │   Backend API       │
         │   (Same as above)   │
         └────────────────────┘
```

## 📁 Project Structure

```
PROJECT/
├── Back-end/              # Node.js/Express API
│   ├── connection/       # MongoDB connection
│   ├── Models/          # Mongoose models
│   ├── Schemas/         # Database schemas
│   └── index.js         # Main server file
│
├── Front-end/           # React web application
│   ├── src/
│   │   ├── components/  # React components
│   │   └── App.js       # Main app component
│   └── package.json
│
└── flutter/             # Flutter mobile app
    └── flutter_application/
        ├── lib/         # Dart source files
        └── pubspec.yaml # Flutter dependencies
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (Atlas or local)
- Flutter SDK (for mobile app)
- npm or yarn

### 1. Backend Setup

```bash
cd Back-end
npm install
# Configure MongoDB connection in connection/connect.js
npm start
```

Backend runs on: **http://localhost:5000**

### 2. Web Application Setup

```bash
cd Front-end
npm install
npm start
```

Web app runs on: **http://localhost:3000**

### 3. Mobile Application Setup

```bash
cd flutter/flutter_application
flutter pub get
flutter run
```

## 📚 Documentation

Each component has its own detailed README:

- **[Backend README](Back-end/README.md)** - API documentation, endpoints, setup
- **[Frontend README](Front-end/README.md)** - Web app features, routes, setup
- **[Flutter README](flutter/flutter_application/README.md)** - Mobile app features, setup

## ✨ Features

### Web Application (Admin Dashboard)
- ✅ Employee management (CRUD operations)
- ✅ Leave request processing
- ✅ Admin management
- ✅ Dashboard with statistics
- ✅ Authentication and protected routes

### Mobile Application (Employee App)
- ✅ Employee login
- ✅ Home dashboard
- ✅ Leave request submission
- ✅ Notifications
- ✅ Settings

### Backend API
- ✅ RESTful API endpoints
- ✅ MongoDB integration
- ✅ Authentication endpoints
- ✅ Employee management
- ✅ Leave request management
- ✅ CORS enabled

## 🔌 API Endpoints Summary

### Authentication
- `POST /employe/login` - Employee login (mobile)
- `POST /login` - Admin login (web)
- `POST /Alogin` - BAdmin login

### Employees
- `GET /Employe` - Get all employees
- `GET /Employe/:id` - Get employee by ID
- `POST /addem` - Create employee
- `PUT /Employe/:id` - Update employee
- `DELETE /Employe/:id` - Delete employee

### Leave Requests
- `GET /Conge` - Get all leave requests
- `POST /Conge` - Create leave request

### Administrators
- `POST /addrh` - Create HR admin

## 🛠️ Technologies

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Web Frontend
- React 18
- React Router
- Axios
- PrimeReact
- Font Awesome

### Mobile
- Flutter
- Dart
- HTTP package
- Provider (state management)

## 🔐 Security Notes

⚠️ **Important**: This is a development/educational project. For production use:

1. **Password Hashing**: Implement bcrypt or similar
2. **JWT Tokens**: Use token-based authentication
3. **HTTPS**: Enable SSL/TLS
4. **Input Validation**: Validate all inputs
5. **Environment Variables**: Store sensitive data securely
6. **Rate Limiting**: Prevent abuse
7. **CORS**: Restrict to specific origins

## 📱 Platform Support

### Web Application
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Responsive design

### Mobile Application
- Android
- iOS
- Web (Flutter web)
- Windows (Flutter desktop)
- macOS (Flutter desktop)
- Linux (Flutter desktop)

## 🧪 Testing

### Backend
- Test API endpoints using Postman or cURL
- Verify MongoDB connections
- Test authentication flows

### Web Application
- Run `npm test` in Front-end directory
- Test in multiple browsers
- Verify responsive design

### Mobile Application
- Test on physical devices
- Test on emulators/simulators
- Verify API connectivity

## 🐛 Troubleshooting

### Common Issues

1. **Backend won't start**
   - Check MongoDB connection
   - Verify port 5000 is available
   - Check Node.js version

2. **Web app can't connect to backend**
   - Ensure backend is running
   - Check CORS configuration
   - Verify API URLs in components

3. **Mobile app connection errors**
   - For physical devices, use computer's IP instead of localhost
   - Check network permissions
   - Verify backend is accessible

4. **MongoDB connection issues**
   - Verify connection string
   - Check Atlas network access
   - Ensure credentials are correct

## 📊 Database Collections

- **Employe** - Employee records
- **Admin** - HR administrators
- **BAdmin** - BAdmin users
- **Conge** - Leave requests
- **Pointage** - Attendance records

## 🚀 Deployment

### Backend
- Deploy to Heroku, AWS, DigitalOcean, etc.
- Configure MongoDB Atlas
- Set environment variables

### Web Application
- Build: `npm run build`
- Deploy to Netlify, Vercel, AWS S3, etc.

### Mobile Application
- Build APK: `flutter build apk`
- Build iOS: `flutter build ios`
- Publish to Google Play / App Store

## 📝 Development Workflow

1. Start MongoDB (Atlas or local)
2. Start backend server (`cd Back-end && npm start`)
3. Start web app (`cd Front-end && npm start`)
4. Run mobile app (`cd flutter/flutter_application && flutter run`)

## 🤝 Contributing

This is a PFE (Final Year Project). For contributions:
1. Follow code style guidelines
2. Test all changes
3. Update documentation
4. Ensure all components work together

## 📄 License

This project is part of a PFE (Final Year Project) and is for educational purposes.

## 👥 Authors

- Project developed as part of PFE (Final Year Project)

## 📞 Support

For issues or questions:
1. Check individual component READMEs
2. Verify all services are running
3. Check network connectivity
4. Review error logs

## 🎯 Future Enhancements

Potential improvements:
- [ ] Password hashing and JWT authentication
- [ ] Email notifications
- [ ] File uploads (documents, avatars)
- [ ] Advanced reporting
- [ ] Real-time notifications
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Advanced search and filters
- [ ] Export functionality (PDF, Excel)
- [ ] Calendar integration

---

**Note**: Make sure all three components (Backend, Web, Mobile) are properly configured and running for full functionality. Refer to individual README files for detailed setup instructions.

