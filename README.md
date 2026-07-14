# VCS Mobile App (React Native + Expo)

Frontend for the Volunteer Collaboration System. Connects to your Express + MongoDB backend.

## What you need first
- Node.js installed
- Expo Go app on your phone (from Play Store / App Store)
- Your backend running (see backend steps below)
- Phone and computer on the SAME WiFi

## Backend steps (do this first)
1. Open the backend folder.
2. Run: `npm install`
3. Create your admin account once: `node seedAdmin.js`
   (Login printed in the terminal. Default: admin@vcs.com / admin123)
4. Start the backend: `npm run dev`

## App setup
1. Open this app folder.
2. Run: `npm install`
3. Find your computer's WiFi IP:
   - Windows: open cmd, run `ipconfig`, copy the "IPv4 Address" (like 192.168.1.10)
4. Open `config.js` and put your IP in API_URL, for example:
   `export const API_URL = 'http://192.168.1.10:5000';`
5. Run: `npm start`
6. Scan the QR code with Expo Go on your phone.

## Logging in
- Volunteer / Organization: register inside the app.
- Admin: use the account from seedAdmin.js (no admin registration by design).

## If images do not load
Make sure API_URL has your correct IP. Images are served from the backend
uploads folder using that same address.

## If the app cannot connect
- Confirm backend is running and shows "Db is connected".
- Confirm phone and PC are on the same WiFi.
- On Windows, allow Node through the firewall if it asks.
