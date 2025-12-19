import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { GoogleOAuthProvider } from '@react-oauth/google';
import { UserProvider } from './pages/context/UserContext.jsx';
console.log("CLIENT ID:", import.meta.env.VITE_REACT_API_CLIENTID);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={import.meta.env.VITE_REACT_API_CLIENTID}>
    <UserProvider>
    <App />
    </UserProvider>
    </GoogleOAuthProvider>
    
  </StrictMode>,
)

/*import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { GoogleOAuthProvider } from '@react-oauth/google';
import { UserProvider } from './pages/context/UserContext.jsx';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

if (!GOOGLE_CLIENT_ID) {
  console.error("❌ Google Client ID missing. Check .env file.");
}
console.log("CLIENT ID:", import.meta.env.VITE_REACT_API_CLIENTID);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <UserProvider>
        <App />
      </UserProvider>
    </GoogleOAuthProvider>
  </StrictMode>
);*/
