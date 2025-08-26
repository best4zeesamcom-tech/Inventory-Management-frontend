import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App'
import './index.css';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { Provider } from 'react-redux';
import store from './redux/store';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <GoogleOAuthProvider clientId='125188779163-ca14rgmh276je1esnh09bqijla9kdl05.apps.googleusercontent.com'>
        <App />
      </GoogleOAuthProvider>
    </Provider>
  </StrictMode>
);
