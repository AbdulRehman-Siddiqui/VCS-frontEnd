// Set this to true to use your local development server, or false to use the Render production backend.
const USE_LOCAL = false;

// CHANGE THIS to your computer's WiFi IP address for local development.
// On Windows run "ipconfig" and copy the IPv4 Address (looks like 192.168.x.x)
// Your phone and computer must be on the same WiFi network.
// Do NOT use localhost or 127.0.0.1 - the phone cannot reach those.
const LOCAL_API_URL = 'http://192.168.1.7:5000';
const PROD_API_URL = 'https://vcs-backend-vun3.onrender.com';

export const API_URL = process.env.NODE_ENV === 'production'
  ? PROD_API_URL
  : (USE_LOCAL ? LOCAL_API_URL : PROD_API_URL);
