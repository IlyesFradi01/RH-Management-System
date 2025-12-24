# Employee Management System - Web Application

A modern React-based web application for managing employees, leave requests, and administrative tasks. This application provides HR administrators with a comprehensive dashboard to manage the workforce efficiently.

## 🌐 Features

### Authentication
- **Employee Login**: Secure login for employees
- **Admin Login**: Separate login system for HR administrators
- **Session Management**: Protected routes with authentication

### Dashboard
- **Statistics Overview**: 
  - Total employees count
  - Total administrators count
  - Total leave requests
  - Pending leave requests
- **Recent Employees**: Display of recently added employees
- **Quick Actions**: Fast access to common tasks

### Employee Management
- **Employee List**: View all employees with details
- **Add Employee**: Create new employee records
- **Update Employee**: Edit existing employee information
- **Employee Details**: View comprehensive employee profiles

### Leave Request Management
- **Leave Request Inbox**: View all submitted leave requests
- **Request Status**: Track pending, approved, and rejected requests
- **Request Processing**: Approve or reject leave requests

### Admin Management
- **Add Admin**: Create new HR administrator accounts
- **Admin Management**: Manage administrative users

## 🛠️ Technologies Used

- **React 18.2.0**: UI library
- **React Router DOM 6.22.3**: Client-side routing
- **Axios 1.6.8**: HTTP client for API calls
- **PrimeReact 10.6.5**: UI component library
- **Font Awesome**: Icon library
- **React Modal**: Modal dialogs
- **CSS3**: Styling and animations

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js) or [yarn](https://yarnpkg.com/)
- Backend server running (see Back-end README)
- Modern web browser (Chrome, Firefox, Safari, Edge)

## 🚀 Getting Started

### 1. Navigate to Front-end Directory

```bash
cd Front-end
```

### 2. Install Dependencies

```bash
npm install
```

or

```bash
yarn install
```

### 3. Configure Backend URL

The application is configured to connect to the backend at:
- Default: `http://localhost:5000`

If your backend is running on a different URL, update the API endpoints in the component files:
- `src/components/Login.js`
- `src/components/Dashboard.js`
- `src/components/Employeelist.js`
- `src/components/CongeList.js`
- And other components making API calls

### 4. Start the Development Server

```bash
npm start
```

The application will open in your browser at [http://localhost:3000](http://localhost:3000).

The page will reload automatically when you make changes to the code.

## 📁 Project Structure

```
src/
├── App.js                 # Main application component with routing
├── App.css                # Global application styles
├── index.js               # Application entry point
├── index.css              # Global styles
├── components/
│   ├── Login.js           # Employee login component
│   ├── AdminLogin.js      # Admin login component
│   ├── Dashboard.js       # Dashboard with statistics
│   ├── Dashboard.css      # Dashboard styles
│   ├── Employeelist.js    # Employee list component
│   ├── AddEm.js           # Add employee form
│   ├── UpdateEmploye.js   # Update employee form
│   ├── CongeList.js       # Leave requests list
│   ├── AddRH.js           # Add admin form
│   ├── nav.js             # Navigation sidebar
│   ├── Sidebar.css        # Sidebar styles
│   ├── footer.js          # Footer component
│   └── PrivateComponents.js # Protected route wrapper
└── Assets/
    ├── email.png          # Email icon
    ├── password.png       # Password icon
    └── imaxeamofficialpage_cover.jpg # Cover image
```

## 🔌 API Endpoints

The application communicates with the following backend endpoints:

### Authentication
- `POST /employe/login` - Employee login
- `POST /Admin/login` - Admin login
- `POST /Badmin/login` - Badmin login

### Employees
- `GET /Employe` - Get all employees
- `POST /addem` - Add new employee
- `PUT /update/:id` - Update employee
- `DELETE /delete/:id` - Delete employee

### Leave Requests (Congés)
- `GET /Conge` - Get all leave requests
- `POST /Conge` - Create leave request
- `PUT /Conge/:id` - Update leave request status

### Administrators
- `POST /addrh` - Add new HR admin
- `GET /Admin` - Get all admins

## 🎨 Available Routes

### Public Routes
- `/login` - Employee login page
- `/Adminlogin` - Admin login page

### Protected Routes (Require Authentication)
- `/` or `/dashboard` - Dashboard with statistics
- `/employee` - Employee list
- `/addem` - Add new employee
- `/update/:id` - Update employee (dynamic route)
- `/boite` - Leave requests inbox
- `/addrh` - Add new admin
- `/logout` - Logout (clears session)

## 🎯 Key Features Explained

### Dashboard
- Real-time statistics from the database
- Quick action buttons for common tasks
- Recent employees display
- Visual cards with gradient backgrounds

### Employee Management
- Full CRUD operations (Create, Read, Update, Delete)
- Search and filter capabilities
- Responsive table layout
- Modal forms for adding/editing

### Leave Request Management
- View all leave requests in one place
- Filter by status (Pending, Approved, Rejected)
- Process requests with approve/reject actions
- Display employee information with each request

### Authentication & Security
- Protected routes using `PrivateComponents`
- Local storage for session management
- Automatic redirect to login if not authenticated
- Separate login flows for employees and admins

## 🔧 Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm test`
Launches the test runner in interactive watch mode

### `npm run build`
Builds the app for production to the `build` folder. The build is optimized and minified for best performance.

### `npm run eject`
**Note: This is a one-way operation!** Ejects from Create React App to get full control over configuration.

## 🎨 Styling

The application uses:
- **Custom CSS**: Component-specific stylesheets
- **CSS Modules**: Scoped styling (where applicable)
- **Responsive Design**: Mobile-friendly layouts
- **Modern UI**: Clean, professional interface
- **Gradient Cards**: Visual appeal for statistics

## 🐛 Troubleshooting

### Common Issues

1. **Backend Connection Error**
   - Ensure backend server is running on `http://localhost:5000`
   - Check CORS configuration in backend
   - Verify API endpoints match backend routes

2. **Port Already in Use**
   - Change the port: `PORT=3001 npm start`
   - Or kill the process using port 3000

3. **Module Not Found**
   - Delete `node_modules` and `package-lock.json`
   - Run `npm install` again

4. **Build Errors**
   - Clear cache: `npm cache clean --force`
   - Delete `node_modules` and reinstall
   - Check Node.js version compatibility

## 🔐 Security Considerations

- Authentication tokens stored in localStorage
- Protected routes prevent unauthorized access
- Input validation on forms
- CORS configured on backend
- **Note**: For production, implement:
  - HTTPS
  - Secure token storage (consider httpOnly cookies)
  - Input sanitization
  - Rate limiting

## 🚀 Building for Production

### Create Production Build

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

### Deploy to Production

The `build` folder contains static files that can be deployed to:
- **Netlify**: Drag and drop the build folder
- **Vercel**: Connect your repository
- **AWS S3**: Upload build folder contents
- **Apache/Nginx**: Serve the build folder

### Environment Variables

Create a `.env` file for environment-specific configuration:

```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ENV=development
```

Access in code: `process.env.REACT_APP_API_URL`

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔄 State Management

Currently using:
- **Local State**: React hooks (useState, useEffect)
- **Local Storage**: For authentication tokens
- **Context API**: Can be added for global state if needed

## 📄 License

This project is part of a PFE (Final Year Project) and is for educational purposes.

## 👥 Contributors

- Project developed as part of PFE (Final Year Project)

## 📞 Support

For issues or questions:
1. Check the backend server is running
2. Verify API endpoints are correct
3. Check browser console for errors
4. Review network tab for API call failures

---

**Note**: Make sure the backend server is running before using the application. The app requires an active connection to the backend API for full functionality.

## 🎓 Learning Resources

- [React Documentation](https://react.dev/)
- [React Router Documentation](https://reactrouter.com/)
- [Axios Documentation](https://axios-http.com/)
- [PrimeReact Documentation](https://primereact.org/)
