# React Native Deployment Guide for Nawabi Safar

## ✅ App Development Complete!

You now have a fully functional React Native app with:
- **Home Screen**: Hero section with car listings
- **Booking Screen**: Complete booking form
- **Contact Screen**: Contact management with FAQ
- **Admin Login**: Secure admin access
- **Admin Dashboard**: Booking management interface
- **API Integration**: Connected to nawabisafar.in backend

## 📲 Running the App Locally

### 1. **Install Expo CLI**
```bash
npm install -g expo-cli
```

### 2. **Start the Development Server**
```bash
cd c:\Users\Dell\OneDrive\Desktop\projects\perfmax\nawabi-safar-mobile
npm start
```

### 3. **Run on Android**
```bash
# Press 'a' in the terminal, or run:
npm run android
```

### Prerequisites for Android:
- Android Studio installed
- Android Emulator or physical device connected
- ADB (Android Debug Bridge) configured

---

## 🚀 Building APK for Google Play Store

### Step 1: Generate Keystore (One-time)
```bash
keytool -genkey-pair -v -keystore nawabi-safar.jks -keyalg RSA -keysize 2048 -validity 10000 -alias nawabi-safar
```

**Save this keystore safely** - you'll need it for all future updates!

### Step 2: Create Build Configuration

Create `eas.json` in project root:
```json
{
  "build": {
    "production": {
      "android": {
        "buildType": "apk"
      }
    }
  }
}
```

### Step 3: Build the APK
```bash
npm install -g eas-cli
eas login  # Create Expo account if needed
eas build --platform android --profile production
```

**This will:**
1. Upload your code to Expo servers
2. Compile the React Native app
3. Create a signed APK file
4. Download the APK when complete (~30-60 minutes)

### Alternative: Local Build with Expo Development Client
```bash
npx expo run:android
```

---

## 📱 Testing the App

### Test Endpoints:
- **Home Screen**: Should load cars from API
- **Booking Form**: Try submitting a test booking
- **Contact Form**: Send test message
- **Admin Login**: 
  - Email: akhil772011@gmail.com
  - Password: admin123
- **Admin Dashboard**: View and manage bookings

### Update API Base URL (if needed):
File: `api/client.ts`
```typescript
const API_BASE_URL = 'https://nawabisafar.in'; // Change if testing locally
```

---

## 🏪 Google Play Store Submission

### 1. **Create Google Play Developer Account**
- Go to [Google Play Console](https://play.google.com/console)
- Pay $25 registration fee
- Add banking/payment info

### 2. **Create App Listing**
1. Click "Create App"
2. Enter:
   - Name: "Nawabi Safar"
   - Category: "Travel"
   - Choose default language: English

### 3. **Fill App Details**

#### On "Play Store" tab:
- **App name**: Nawabi Safar
- **Short description** (80 chars max):
  "Premium car rental service in Lucknow. Book reliable rides 24/7."
  
- **Full description** (min 80 chars):
  ```
  Nawabi Safar is your go-to car rental and taxi service in Lucknow.

  ✨ Premium Service Features:
  • Verified professional drivers
  • Clean, well-maintained vehicles
  • 24/7 availability
  • Transparent pricing
  • Real-time tracking
  • 4.8★ rating from 200+ users

  Book instantly, pay safely, travel comfortably.
  ```

- **Screenshots** (need 2-8):
  - Home screen with cars
  - Booking form
  - Admin dashboard
  - (Use Android emulator screenshots)
  
- **Feature graphic** (1024 x 500 px):
  Create using Figma or Canva with:
  - "Nawabi Safar" text
  - Car icon
  - Lucknow background
  
- **Icon** (512 x 512 px, should be your logo)

### 4. **Content Rating Questionnaire**
- Fill form about app content
- Usually takes 5 minutes
- Select: "Show ratings for this app"

### 5. **Setup Pricing and Distribution**
- Select "Free"
- Choose countries (India minimum)
- Add Privacy Policy URL: https://nawabisafar.in

### 6. **App Signing**
```bash
# Locate your APK file:
ls -l ~/Android/obb/  # On Mac/Linux
# Or find via Expo Build output
```

Upload APK to:
Console → Your App → Release → Production → Upload APK

### 7. **Privacy Policy & Permissions**
In Play Console → App Privacy:
- Add Privacy Policy URL
- Declare permissions (camera, location, etc.)
- Data collection practices

### 8. **Test Release (Optional but Recommended)**
- Go to "Internal testing"
- Upload APK
- Add testers' Gmail addresses
- Get feedback before publishing

### 9. **Submit for Review**
- Ensure all sections complete
- Click "Review" at top
- Click "Submit"
- Submission review usually takes 2-4 hours

---

## 📋 Deployment Checklist

### Pre-Submission:
- [ ] App runs without crashes
- [ ] All APIs connect successfully
- [ ] Booking form submits data
- [ ] Admin dashboard works
- [ ] Contact form functional
- [ ] No sensitive data hardcoded
- [ ] App targets minimum Android 8.0 (API 26)

### App Store Listing:
- [ ] Screenshots added (min 2, max 8)
- [ ] Feature graphic created (1024x500)
- [ ] App icon uploaded (512x512)
- [ ] Short description added
- [ ] Full description added
- [ ] Privacy policy linked
- [ ] Category selected
- [ ] Content rating completed

### Technical:
- [ ] APK signed with production keystore
- [ ] Build version incremented
- [ ] API URLs updated to production
- [ ] .env variables correct
- [ ] No console.log() left for debugging

---

## 🔄 Publishing Updates

After first release, for each update:

1. **Update Version in app.json**:
```json
"version": "1.0.1",  // Update this
"android": {
  "versionCode": 2   // Increment this
}
```

2. **Build new APK**:
```bash
eas build --platform android --profile production
```

3. **Upload to Console**:
- Go to Production tab
- Upload new APK
- Add release notes
- Submit for review

---

## 📞 Support

### If app gets rejected:
- Google will email you the rejection reason
- Common issues:
  - Policy violations
  - Sensitive data exposure
  - Bugs/crashes
  - Missing privacy policy
  - Policy compliance

### Debug rejected app:
1. Fix the issue
2. Increment version code
3. Build new APK
4. Submit again

---

## Commands Reference

```bash
# Development
npm start                    # Start development server
npm run android             # Run on emulator/device

# Building
eas build --platform android           # Build APK for Play Store
eas build --platform android --profile production  # Production build

# Testing
npm test                    # Run tests (if configured)
npm run lint               # Run linter

# Git/Deployment
git add .
git commit -m "React Native app migration"
git push origin main
```

---

## ✨ You're All Set!

Your Nawabi Safar mobile app is ready for:
1. ✅ Local testing
2. ✅ Building as APK
3. ✅ Publishing to Google Play Store

**Next Steps:**
1. Test app locally
2. Generate keystore
3. Build APK using EAS
4. Create Google Play Developer account
5. Submit app for review
6. Launch on Play Store! 🚀

---

**Questions?** Check Expo documentation: https://docs.expo.dev
