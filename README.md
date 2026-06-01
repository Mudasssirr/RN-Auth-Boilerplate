# React Native Auth Boilerplate (with Redux Toolkit & Node.js Integration)

A production-ready, clean, and modern React Native authentication boilerplate. This project comes pre-configured with complete authentication flows, global state management using Redux Toolkit, persistent storage, and seamless API integration designed to connect with a Node.js backend. 

Simply clone, install dependencies, configure your API URL, and you are ready to build!

---

## Features

* **Complete Auth Flow:** Out-of-the-box support for Login, Signup, OTP Verification, and Resend OTP.
* **Global State Management:** Powered by `@reduxjs/toolkit` for clean, scalable, and predictable state architecture.
* **State Persistence:** Integrated with `redux-persist` and `AsyncStorage` so users stay logged in even after closing the app.

---

## Packages Used

Here are the core dependencies driving this boilerplate:

* **State Management:** `@reduxjs/toolkit` (^2.12.0), `react-redux` (^9.3.0), `redux-persist` (^6.0.0)
* **Storage:** `@react-native-async-storage/async-storage` (^3.1.1)
* **Navigation:** `@react-navigation/native` (^7.2.4), `@react-navigation/native-stack` (^7.15.1), `react-native-screens` (^4.25.2)
* **Networking:** `axios` (^1.16.1)
* **UI/UX & Safety:** `react-native-safe-area-context` (^5.8.0), `react-native-flash-message` (^0.4.2)
* **Core:** `react` (19.2.3), `react-native` (0.85.3)

---

## 📋 Prerequisites

Before running the React Native app, ensure you have the following installed and configured:

1.  **Running Node.js Backend:** * **CRITICAL:** You must have your Node.js authentication backend running locally or hosted.
2.  **Node.js** (LTS Version recommended) & npm/yarn.
3.  **React Native Environment Setup:** Properly configured Android Studio (for Android Emulator) and/or Xcode (for iOS Simulator).
    * The backend must support the following API endpoints:
        * `POST /signup` (User registration)
        * `POST /login` (User authentication)
        * `POST /verify-otp` (OTP verification)
        * `POST /resend-otp` (OTP resend request)

---

## ⚙️ Installation & Setup Guide

Follow these simple steps to get your mobile application up and running.

### 1. Clone the Repository

git clone <your-repository-url>
cd RNAuth

### 2. Install Dependencies

npm install

### 3. Configure API Endpoint (config/apiConfig.tsx)

export const BASE_URL = 'http://<YOUR_LOCAL_IP_ADDRESS>:<PORT>/api';

### 4. Run the project

npm start
npm run android
