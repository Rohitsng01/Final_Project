# React Native CLI Food Delivery App - Complete Setup Guide

## 🚀 Project Overview

A modern, premium Food Delivery App built with **React Native CLI** (NOT Expo), inspired by Blinkit and Zepto. This is a pure React Native project with native Android and iOS support.

## ⚠️ IMPORTANT: React Native CLI vs Expo

This project uses **React Native CLI**, which means:
- ✅ Full native control with Android Studio & Xcode
- ✅ Access to all native modules
- ✅ Larger app size but more control
- ✅ Requires native development setup
- ❌ No Expo - using `react-native` command directly

---

## 📋 Prerequisites

### Required Software

1. **Node.js & npm** (v16+)
   - Download: https://nodejs.org/
   - Verify: `node --version` and `npm --version`

2. **Java Development Kit (JDK) 11+**
   - Download: https://www.oracle.com/java/technologies/javase-jdk11-downloads.html
   - Set `JAVA_HOME` environment variable

3. **Android Studio** (for Android development)
   - Download: https://developer.android.com/studio
   - Install Android SDK (API 31+)
   - Set `ANDROID_HOME` environment variable
   - Example: `C:\Users\YourName\AppData\Local\Android\Sdk`

4. **Xcode** (for iOS - macOS only)
   - Download from App Store
   - Install via: `xcode-select --install`
   - Version 14+ recommended

5. **React Native CLI**
   ```bash
   npm install -g react-native-cli
   ```

6. **Git** (for version control)
   - Download: https://git-scm.com/

### Environment Setup (Windows)

**Set ANDROID_HOME:**
1. Open Environment Variables
   - Press `Win + X` → System → Advanced System Settings
   - Click "Environment Variables"
   - Add new System Variable:
     - Name: `ANDROID_HOME`
     - Value: `C:\Users\YourName\AppData\Local\Android\Sdk`
   - Add to PATH: `%ANDROID_HOME%\platform-tools`

**Set JAVA_HOME:**
1. Add new System Variable:
   - Name: `JAVA_HOME`
   - Value: `C:\Program Files\Java\jdk-11.x.x` (your JDK path)

Restart your computer after setting environment variables.

### Environment Setup (macOS)

```bash
# Add to ~/.zshrc or ~/.bash_profile
export ANDROID_HOME=$HOME/Library/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools

# For Java
export JAVA_HOME=$(/usr/libexec/java_home)
```

---

## 🔧 Installation & Setup

### Step 1: Install Dependencies

```bash
cd app
npm install
```

**Wait for complete installation** - This may take 5-10 minutes.

### Step 2: Install CocoaPods (macOS/iOS only)

```bash
cd ios
pod install
cd ..
```

### Step 3: Configure Android (Windows/macOS/Linux)

Ensure Android emulator is working:
```bash
android -version  # Should show Android SDK tools
```

Or use Android Studio:
1. Open Android Studio
2. Tools → Device Manager
3. Create virtual device (Android 12+ recommended)
4. Start the emulator

### Step 4: Test Installation

```bash
# Start React Native server
npm start

# In another terminal, run Android
npm run android

# Or run iOS (macOS only)
npm run ios
```

---

## 📁 Project Structure

```
app/
├── index.js                         # ENTRY POINT (React Native CLI)
├── App.js                           # Main App component
├── package.json                     # Dependencies
├── metro.config.js                  # Bundler configuration
├── .babelrc                         # Babel configuration
├── app.json                         # App configuration
├── android/                         # Android native code
├── ios/                             # iOS native code
└── src/
    ├── apis/api.js                 # Axios setup
    ├── services/                   # API services
    ├── context/                    # State management
    ├── hooks/                      # Custom hooks
    ├── screens/                    # App screens
    ├── components/                 # Reusable components
    ├── navigation/                 # Navigation setup
    └── utils/                      # Colors, constants
```

---

## 🚀 Running the App

### Development Mode

**Start Metro Bundler (required in separate terminal):**
```bash
npm start

# Or with clean cache
npm start -- --reset-cache
```

### Android

**In another terminal:**
```bash
npm run android
```

Requirements:
- Android emulator running (or physical device connected with USB debugging)
- Emulator should be Android 8.0+ (API 26+)
- Sufficient storage (5GB minimum)

### iOS (macOS only)

**In another terminal:**
```bash
npm run ios
```

Requirements:
- Xcode installed
- iPhone Simulator or physical device
- CocoaPods installed

### On Physical Device

**Android:**
1. Enable USB Debugging
   - Settings → About Phone → Build Number (tap 7 times)
   - Settings → Developer Options → USB Debugging (enable)
2. Connect via USB
3. `npm run android`

**iOS:**
1. Connect via USB
2. Open Xcode: `open ios/FoodDelivery.xcworkspace`
3. Select device → Build & Run

---

## 🔴 Troubleshooting

### Issue: "Metro Bundler" not starting

```bash
npm start --reset-cache
```

### Issue: Android emulator not found

```bash
# List available emulators
emulator -list-avds

# Start emulator manually
emulator -avd YourEmulatorName

# Then run android app
npm run android
```

### Issue: "Java not found"

Verify Java installation:
```bash
java -version
echo %JAVA_HOME%  # Windows
echo $JAVA_HOME   # macOS/Linux
```

If not set, download JDK 11+ from Oracle.

### Issue: Android SDK not found

```bash
# In Android Studio
Tools → SDK Manager
Install needed SDK (API 31+)
```

### Issue: CocoaPods error (iOS)

```bash
cd ios
rm -rf Pods
rm Podfile.lock
pod install
cd ..
```

### Issue: Port 8081 already in use

```bash
npm start -- --port 8082
```

### Issue: Build failed - Clean and rebuild

```bash
# Android
cd android
./gradlew clean
cd ..
npm run android

# iOS
cd ios
xcodebuild clean
pod install
cd ..
npm run ios
```

---

## 📦 Key Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react-native | 0.72.12 | Core framework |
| @react-navigation | ^6.1.9 | Navigation |
| axios | ^1.6.1 | HTTP client |
| react-native-linear-gradient | ^2.8.2 | Gradient backgrounds |
| react-native-vector-icons | ^9.2.0 | Icons (no Expo) |
| @react-native-async-storage | ^1.20.0 | Local storage |

---

## ✅ Verify Installation

1. **Run the app:**
   ```bash
   npm start
   npm run android  # or npm run ios
   ```

2. **Expected output:**
   - App loads with FoodDelivery splash screen
   - Auto-animating logo appears
   - Redirects to Login or Home screen

3. **Test screens:**
   - Register new account
   - Login
   - Browse home screen
   - Add items to cart
   - View orders

---

## 🔄 Native Module Installation (if needed)

If you need to add native packages:

```bash
npm install react-native-package-name

# For Android
cd android
./gradlew clean
cd ..

# For iOS (macOS)
cd ios
pod install
cd ..

# Rebuild
npm run android
# or
npm run ios
```

---

## 📱 Device Testing

### Android Device Requirements
- Android 8.0+ (API 26)
- 500MB free storage
- USB debugging enabled

### iOS Device Requirements
- iOS 13.0+
- Xcode installed
- Apple Developer Account (optional for physical device)

---

## 🏗️ Building for Production

### Android APK

```bash
cd android
./gradlew assembleRelease
cd ..

# APK location:
# android/app/build/outputs/apk/release/app-release.apk
```

### Android Google Play (AAB)

```bash
cd android
./gradlew bundleRelease
cd ..

# Bundle location:
# android/app/build/outputs/bundle/release/app-release.aab
```

### iOS App

```bash
cd ios
xcodebuild -workspace FoodDelivery.xcworkspace \
  -scheme FoodDelivery \
  -configuration Release \
  -destination generic/platform=iOS \
  archive -archivePath build/FoodDelivery.xcarchive

cd ..
```

---

## 🧪 Testing

### Run Tests
```bash
npm test
```

### Debug on Android
```bash
adb logcat
```

### Debug on iOS
```bash
xcrun simctl console booted
```

---

## 📊 Project Configuration Files

### metro.config.js
- Configures React Native bundler
- Specifies source file extensions
- Custom project root

### .babelrc
- Babel transpilation config
- Uses `metro-react-native-babel-preset`

### app.json
- App name and display name
- Version information

### android/app/build.gradle
- Android-specific build config
- Target SDK, min SDK
- Signing config for releases

### ios/Podfile
- iOS CocoaPods dependencies
- Platform requirements
- Pod source repositories

---

## 🎓 Learning Resources

- **React Native Docs**: https://reactnative.dev/docs
- **React Navigation**: https://reactnavigation.org/
- **Android Development**: https://developer.android.com/docs
- **iOS Development**: https://developer.apple.com/documentation/
- **Troubleshooting**: https://reactnative.dev/docs/troubleshooting

---

## ⚡ Performance Tips

1. **Use `--dev=false` for faster Android builds**
   ```bash
   npm start -- --dev=false
   ```

2. **ProfileNamed debugging in Android logcat**
   ```bash
   adb logcat *:S ReactNative:V ReactNativeJS:V
   ```

3. **Reduce bundle size**
   - Remove unused dependencies
   - Use React.memo for components
   - Code splitting with lazy loading

---

## 🚀 Next Steps

1. ✅ Complete setup
2. ✅ Test app on emulator/device
3. Customize colors and branding
4. Connect to your backend API
5. Add additional features
6. Build for production
7. Deploy to app stores

---

## 📞 Common Commands

```bash
# Development
npm start                          # Start bundler
npm run android                    # Run Android app
npm run ios                        # Run iOS app

# Cleaning
npm start -- --reset-cache        # Clear bundler cache
cd android && ./gradlew clean     # Clean Android build
cd ios && rm -rf Pods Podfile.lock && pod install

# Production
npm run build:android             # Build Android APK
npm run build:ios                 # Build iOS app

# Debugging
adb logcat                        # Android logs
xcrun simctl console booted       # iOS logs
```

---

## ✨ You're All Set!

Your React Native CLI food delivery app is ready for development. Start with `npm start` and choose your platform.

**Happy coding!** 🚀

---

**Note**: This is pure React Native CLI, NOT Expo. Ensure you have all native tools installed before starting development.
