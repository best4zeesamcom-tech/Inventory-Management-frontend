import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const GoogleAuthButton = () => {
  const navigate = useNavigate();

  return (
    <GoogleOAuthProvider clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID}>
      <GoogleLogin
        onSuccess={async (credentialResponse) => {
          try {
            // Verify the credential with your backend
            const response = await axios.post('/api/auth/google', {
              credential: credentialResponse.credential
            });
            
            // Save the token and redirect
            localStorage.setItem('token', response.data.token);
            navigate('/dashboard');
          } catch (error) {
            console.error('Google login error:', error);
          }
        }}
        onError={() => {
          console.log('Login Failed');
        }}
      />
    </GoogleOAuthProvider>
  );
};

export default GoogleAuthButton;