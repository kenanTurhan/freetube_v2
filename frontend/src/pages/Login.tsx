import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Link } from 'react-router-dom';
import './Login.css';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import { GoogleLoginButton } from '../components/GoogleLoginButton';

export default function Login() {
  const { login, loading } = useAuth();
  const [usernameOrEmail, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(usernameOrEmail, password);
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2 className="login-title">Connexion</h2>
        <input
          className="login-input"
          placeholder="Email"
          value={usernameOrEmail}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="login-input"
          placeholder="Mot de passe"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="login-button" type="submit" disabled={loading}>
          {loading ? 'Connexion...' : 'Se connecter'}
        </button>

        <p className="login-link">
          Pas de compte ? <Link to="/register">Inscrivez-vous ici</Link>
        </p>
            <div>
      <h2>Connexion avec Google</h2>
      
      <GoogleLoginButton />
    </div>

      </form>
    </div>
  );
}
