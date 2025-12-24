# Employee Management Mobile App

A Flutter mobile application for employee management, leave requests, and notifications. This app provides employees with a convenient way to manage their leave requests, view notifications, and access their profile settings.

## 📱 Features

- **User Authentication**: Secure login system for employees
- **Home Dashboard**: Welcome screen with quick actions and recent activity
- **Leave Request Management**: Submit and track leave requests with:
  - Multiple leave types (Annual, Sick, Personal, Emergency)
  - Date picker for start and end dates
  - Reason submission
  - Request status tracking
- **Notifications**: View and manage notifications with:
  - Different notification types (Success, Warning, Error, Info)
  - Mark as read functionality
  - Visual indicators for unread notifications
- **Settings**: Customize app settings including:
  - Account settings
  - Notification preferences
  - Language settings
  - Theme preferences (Dark/Light mode)
- **Profile Management**: Access user profile information

## 🛠️ Technologies Used

- **Flutter**: Cross-platform mobile development framework
- **Dart**: Programming language
- **HTTP**: For API communication with backend
- **Provider**: State management
- **Shared Preferences**: Local data storage

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- [Flutter SDK](https://flutter.dev/docs/get-started/install) (3.3.4 or higher)
- [Dart SDK](https://dart.dev/get-dart) (comes with Flutter)
- [Android Studio](https://developer.android.com/studio) or [VS Code](https://code.visualstudio.com/) with Flutter extensions
- An Android emulator, iOS simulator, or physical device
- Backend server running (see Back-end README)

## 🚀 Getting Started

### 1. Clone the Repository

```bash
cd flutter/flutter_application
```

### 2. Install Dependencies

```bash
flutter pub get
```

### 3. Configure Backend URL

Make sure your backend server is running. The app is configured to connect to:
- Default: `http://localhost:5000`

If your backend is running on a different URL or port, update the API endpoints in:
- `lib/login.dart`
- `lib/leave_request.dart`

### 4. Run the Application

#### For Android:
```bash
flutter run
```

#### For iOS (macOS only):
```bash
flutter run
```

#### For Web:
```bash
flutter run -d chrome
```

#### For Windows:
```bash
flutter run -d windows
```

## 📁 Project Structure

```
lib/
├── main.dart              # Application entry point
├── login.dart            # Login/authentication screen
├── home.dart             # Main home screen with navigation
├── leave_request.dart    # Leave request submission form
├── notifications.dart    # Notifications list and management
├── settingpage.dart      # Settings page
└── Provider/
    └── provider.dart     # State management provider
```

## 🔌 API Endpoints

The app communicates with the following backend endpoints:

### Authentication
- `POST /employe/login` - Employee login
  - Request body: `{ "Mail": "email@example.com", "Motdepasse": "password" }`
  - Response: `{ "success": true, "employe": {...} }`

### Leave Requests
- `POST /Conge` - Submit leave request
  - Request body: 
    ```json
    {
      "DateDebut": "DD/MM/YYYY",
      "DateFin": "DD/MM/YYYY",
      "Type": "Annual|Sick|Personal|Emergency",
      "Raison": "Reason for leave",
      "Status": "Pending"
    }
    ```

## 📱 Screenshots

### Home Screen
- Welcome dashboard with quick action cards
- Recent activity feed
- Easy navigation to all features

### Leave Request
- Intuitive form with date pickers
- Multiple leave type options
- Validation and error handling

### Notifications
- Clean notification list
- Color-coded notification types
- Mark as read functionality

### Settings
- Account management
- Notification preferences
- Theme customization

## 🎨 UI/UX Features

- **Material Design**: Modern, clean interface following Material Design guidelines
- **Responsive Layout**: Adapts to different screen sizes
- **Bottom Navigation**: Easy access to main features
- **Drawer Menu**: Quick access to profile and settings
- **Loading States**: Visual feedback during API calls
- **Error Handling**: User-friendly error messages

## 🔧 Configuration

### Assets
The app uses the following assets (located in `assets/`):
- `logo.jpg` - Application logo
- `imaxeam.jpg` - Company logo/header image

### Dependencies
Key dependencies in `pubspec.yaml`:
- `flutter`: SDK
- `http: ^1.2.1` - HTTP client
- `provider: ^6.1.2` - State management
- `shared_preferences: ^2.2.3` - Local storage
- `cupertino_icons: ^1.0.6` - iOS-style icons

## 🐛 Troubleshooting

### Common Issues

1. **Backend Connection Error**
   - Ensure the backend server is running on `http://localhost:5000`
   - For physical devices, use your computer's IP address instead of `localhost`
   - Check network permissions in `android/app/src/main/AndroidManifest.xml`

2. **Build Errors**
   - Run `flutter clean` and then `flutter pub get`
   - Ensure all dependencies are properly installed

3. **Asset Loading Issues**
   - Verify assets are listed in `pubspec.yaml`
   - Run `flutter pub get` after adding new assets

## 📝 Development Notes

- The app uses stateful widgets for local state management
- Provider pattern is available for global state (if needed)
- All API calls include proper error handling
- Form validation is implemented for user inputs

## 🔐 Security Considerations

- Passwords are sent over HTTP (consider HTTPS for production)
- No sensitive data is stored locally (except user preferences)
- Session management should be implemented for production use

## 🚀 Building for Production

### Android APK
```bash
flutter build apk --release
```

### Android App Bundle
```bash
flutter build appbundle --release
```

### iOS
```bash
flutter build ios --release
```

### Web
```bash
flutter build web --release
```

## 📄 License

This project is part of a PFE (Final Year Project) and is for educational purposes.

## 👥 Contributors

- Project developed as part of PFE (Final Year Project)

## 📞 Support

For issues or questions, please refer to the main project documentation or contact the development team.

---

**Note**: Make sure the backend server is running before using the app. The app requires an active connection to the backend API for full functionality.
