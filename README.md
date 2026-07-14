# 🤝 Volunteer Collaboration System (VCS) – React Native Frontend

<p align="center">
  <img src="assets/vcs icon.png" alt="VCS Logo" width="120" height="120">
</p>

<p align="center">
  <img src="assets/vcs-banner.png" alt="Volunteer Collaboration System Banner" width="100%">
</p>

<p align="center">
  <strong>A modern cross-platform mobile application built with React Native for connecting Volunteers, Organizations, and Administrators.</strong>
</p>

<p align="center">
  <a href="https://vcs-front-end.vercel.app/" target="_blank">
    <img src="https://img.shields.io/badge/Try%20Web%20Version-Vercel-black?style=for-the-badge&logo=vercel&logoColor=white" alt="Try Web Version" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React%20Native-0.7x-61DAFB?style=for-the-badge&logo=react" />
  <img src="https://img.shields.io/badge/Expo-Latest-000020?style=for-the-badge&logo=expo" />
  <img src="https://img.shields.io/badge/Platform-Android%20%7C%20iOS-success?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Status-Active-6C63FF?style=for-the-badge" />
</p>

---

## 📱 About

**Volunteer Collaboration System (VCS)** is a cross-platform mobile application developed using **React Native** and **Expo**.

It provides a unified platform where:

- 👥 Volunteers can discover and participate in events.
- 🏢 Organizations can create and manage volunteer opportunities.
- 🛡️ Administrators can oversee the entire platform.

This repository contains **only the React Native frontend**.

---

## ✨ Features

- 📱 Cross-platform (Android & iOS)
- 🔐 Multi-role Authentication (Volunteer, Organization, Admin)
- 👤 Volunteer Portal (Apply to opportunities, manage profile, track applications)
- 🏢 Organization Dashboard (Create opportunities, manage applications, view volunteer profiles)
- 🛡️ Admin Dashboard (Manage all users, organizations, opportunities, and platform settings)
- 🎨 Modern Responsive UI with dynamic theme settings
- ⚡ Fast Navigation with React Navigation Stack
- 🔄 Seamless REST API Integration using Axios

---

## 🛠 Tech Stack

- React Native
- Expo
- React Navigation
- Axios
- Context API
- JavaScript

---

## 🚀 Backend Repository

The backend for this project is available here:

**👉 https://github.com/AbdulRehman-Siddiqui/vcs-backend**

---

## 📂 Project Structure

```text
.
├── assets/         # App assets including branding images, icons, and APK releases
├── components/     # Reusable UI components (Buttons, InputFields, Cards, etc.)
├── screens/        # Screen components categorized by user role (auth, volunteer, organization, admin)
├── navigation/     # Navigation stacks and configuration
├── context/        # Global state management using Context API (Auth, Theme)
├── api/            # API client configurations and network requests
└── App.js          # Entry point of the application
```

---

## ⚙️ Getting Started

### Prerequisites
Make sure you have Node.js and the Expo CLI / Expo Go app installed.

### Installation
Clone the repository:
```bash
git clone https://github.com/AbdulRehman-Siddiqui/VCS-frontEnd.git
```

Navigate to the project folder and install dependencies:
```bash
npm install
```

### Running the App
Start the Expo development server:
```bash
npx expo start
```

Use the development server to run on:
- 📱 Android Emulator / Device (via scanning QR code in Expo Go)
- 🍎 iOS Simulator / Device (via scanning QR code in Expo Go)
- 🌐 Web browser

---

## 📦 Releases

### Android App (APK)
You can download and install the compiled APK directly from this repository:
👉 **[Download VCS Release 1.0 APK](assets/realese/VCS%20realese%201.0.apk)**

---

## 📸 Preview

The application supports both Android and iOS with a consistent and polished user experience.

> Showcase image is located at:
```text
assets/vcs-banner.png
```

---

## 👨‍💻 Author

**Abdul Rehman Siddiqui**

- GitHub: https://github.com/AbdulRehman-Siddiqui

---

<p align="center">
Made with ❤️ using React Native & Expo
</p>
