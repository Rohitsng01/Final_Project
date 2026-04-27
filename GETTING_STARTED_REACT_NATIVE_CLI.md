# 🚀 React Native Food Delivery App - Getting Started (CORRECTED)

**IMPORTANT:** This project uses **React Native CLI**, NOT Expo. See [SETUP_GUIDE_REACT_NATIVE_CLI.md](app/SETUP_GUIDE_REACT_NATIVE_CLI.md) for complete setup instructions.

---

## ✅ What You Have

- **Frontend**: React Native CLI App (Android/iOS)
- **Backend**: Node.js Express API (already deployed)
- **Database**: MongoDB Atlas (cloud)
- **API URL**: https://food-backned.onrender.com/api

---

## ⏱️ Total Setup Time: ~30 minutes

---

## Phase 1: Backend Status Check (2 minutes)

Your backend is **ALREADY DEPLOYED** and running:
- API Base URL: https://food-backned.onrender.com/api
- Status: Active ✅

### Verify Backend Connection

```bash
# In any terminal
curl https://food-backned.onrender.com/api/health

# Or test in browser
https://food-backned.onrender.com/api/auth/test
```

---

## Phase 2: React Native App Setup (15 minutes)

### Prerequisites
- Windows, macOS, or Linux
- Node.js 16+ and npm
- Java JDK 11+ (for Android)
- Android Studio (for Android) or Xcode (for iOS)
- USB cable or emulator setup

### Quick Start

1. **Navigate to app folder:**
   ```bash
   cd app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm start
   ```

4. **In another terminal, run on device/emulator:**
   ```bash
   npm run android
   # OR
   npm run ios
   ```

### Detailed Setup

Follow the comprehensive guide: [SETUP_GUIDE_REACT_NATIVE_CLI.md](app/SETUP_GUIDE_REACT_NATIVE_CLI.md)

This includes:
- Environment variable setup
- Android/iOS configuration
- Troubleshooting common issues
- Building for production

---

## Phase 3: Test the App (3 minutes)

1. App should load with **FoodDelivery splash screen**
2. Auto-animated logo appears
3. Redirects to **Login screen**

### Create Test Account

1. Tap **"Register"**
2. Fill in details:
   - Name: Test User
   - Email: test@example.com  
   - Password: Test@123456
   - Phone: 9876543210
3. Tap **"Register"**
4. Auto-login to **Home screen**

### Test Features

- **Browse restaurants** & food items
- **Add to cart** functionality
- **View cart** with total
- **Place order** 
- **Track orders** (Orders screen)
- **Manage profile** (Profile screen)

---

## Phase 4: Data Seeding (Optional - 5 minutes)

To populate the app with sample restaurants and food items:

```bash
# From root folder
node seed/seed.js
```

Verify in MongoDB Atlas:
1. Log in to https://cloud.mongodb.com/
2. Your cluster → Collections
3. Should see: `restaurants`, `fooditems`, `users`, `orders`

---

## 🔧 Backend Configuration

Backend is **pre-configured** with:
- ✅ MongoDB Atlas connection
- ✅ JWT authentication
- ✅ API routes for all features
- ✅ Multer file uploads
- ✅ Payment processing ready

**Backend folder** (for reference only - already deployed):
```
backend/
├── config/db.js           # MongoDB connection
├── models/               # Data schemas
├── controllers/          # API logic
├── routes/              # REST endpoints
├── middleware/          # Auth, upload, role check
└── server.js            # Express setup
```

---

## 📱 Project Structure

```
Final_Project/
├── app/                          # React Native App
│   ├── SETUP_GUIDE_REACT_NATIVE_CLI.md    # Complete setup
│   ├── package.json
│   ├── index.js                 # Entry point (RN CLI)
│   ├── App.js                   # Main component
│   ├── metro.config.js          # Bundler config  
│   ├── android/                 # Android native
│   ├── ios/                     # iOS native
│   └── src/
│       ├── apis/               # API client
│       ├── services/           # API services
│       ├── context/            # State management
│       ├── screens/            # UI screens
│       ├── components/         # UI components
│       ├── navigation/         # Navigation setup
│       └── utils/              # Utilities
│
├── backend/                      # Node.js API (deployed)
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── config/                 # DB config
│   └── server.js
│
└── docs/
    ├── API_DOCUMENTATION.md    # REST API docs
    └── QUICK_REFERENCE.md
```

---

## 📝 Key Files to Review

1. **[app/SETUP_GUIDE_REACT_NATIVE_CLI.md](app/SETUP_GUIDE_REACT_NATIVE_CLI.md)** 
   - Complete React Native CLI setup
   - Environment configuration
   - Troubleshooting

2. **[app/src/apis/api.js](app/src/apis/api.js)**
   - Axios setup with JWT interceptors
   - Base URL: https://food-backned.onrender.com/api

3. **[MONGODB_SETUP.md](MONGODB_SETUP.md)**
   - MongoDB Atlas configuration

4. **[backend/README.md](backend/README.md)**
   - Backend API documentation

---

## 🧪 Testing the Connection

### 1. Verify Backend API

```bash
# Test API health
curl https://food-backned.onrender.com/api/health

# Expected response
{"status":"OK","timestamp":"2024-01-15T10:30:00Z"}
```

### 2. Test Login

```bash
curl -X POST https://food-backned.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test@123456"}'
```

### 3. Test in App

1. Start app: `npm start && npm run android`
2. Tap "Register"
3. Create account
4. Login
5. Check Home screen loads

---

## 💾 MongoDB Atlas Setup (If Starting Fresh)

Already configured, but if needed:

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Create database user
4. Whitelist IP (0.0.0.0/0 for development)
5. Get connection string
6. Update `backend/config/db.js` with connection string
7. Seed data: `node seed/seed.js`

---

## 🚀 Next Steps

1. ✅ Complete setup from [SETUP_GUIDE_REACT_NATIVE_CLI.md](app/SETUP_GUIDE_REACT_NATIVE_CLI.md)
2. ✅ Run app on emulator/device
3. ✅ Test all screens
4. Customize UI/colors as needed
5. Add additional features
6. Build APK/IPA for stores

---

## ❓ Common Issues

### "Metro Bundler not starting"
```bash
npm start --reset-cache
```

### "Android emulator not found"
```bash
emulator -list-avds          # List emulators
emulator -avd EmulatorName   # Start emulator
npm run android              # Run app
```

### "Java not found"
- Download JDK 11+ from Oracle
- Set `JAVA_HOME` environment variable
- Restart terminal

### "Gradle build failed"
```bash
cd android && ./gradlew clean && cd ..
npm run android
```

See [SETUP_GUIDE_REACT_NATIVE_CLI.md](app/SETUP_GUIDE_REACT_NATIVE_CLI.md) for more troubleshooting.

---

## 📞 Quick Reference

| Task | Command |
|------|---------|
| Install deps | `cd app && npm install` |
| Start server | `npm start` |
| Run Android | `npm run android` |
| Run iOS | `npm run ios` |
| Clean build | `npm start --reset-cache` |
| Seed data | `node seed/seed.js` (from root) |
| Check API | `curl https://food-backned.onrender.com/api/health` |

---

## ✨ You're Ready!

Your food delivery app is ready to develop. The backend is live, MongoDB is configured, and React Native CLI is set up.

**Start with:** 
```bash
cd app
npm install
npm start
npm run android  # or npm run ios
```

**Full setup guide:** [SETUP_GUIDE_REACT_NATIVE_CLI.md](app/SETUP_GUIDE_REACT_NATIVE_CLI.md)

**Happy coding!** 🚀
