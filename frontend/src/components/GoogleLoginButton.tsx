import { useEffect } from 'react';
import { useAuth } from './/../hooks/useAuth';

declare global {
  interface Window {
    google: any;
  }
}

export function GoogleLoginButton() {
  const { loginWithGoogle } = useAuth();

  useEffect(() => {
    if (!window.google) {
      // Charger le script Google Identity Services
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);

      script.onload = () => {
        initializeGoogleSignIn();
      };
    } else {
      initializeGoogleSignIn();
    }

    function initializeGoogleSignIn() {
      window.google.accounts.id.initialize({
        client_id: '719226682161-5k7349b59vf5q5kedk79u6gbn1s0r95r.apps.googleusercontent.com',
        callback: async (response: any) => {
          try {
            await loginWithGoogle(response.credential);
            console.log('Connexion Google réussie');
          } catch (e) {
            console.error('Erreur lors de la connexion Google', e);
          }
        },
      });

      window.google.accounts.id.renderButton(
        document.getElementById('googleSignInDiv'),
        { theme: 'outline', size: 'large' }
      );
    }
  }, [loginWithGoogle]);

  return <div id="googleSignInDiv"></div>;
}
