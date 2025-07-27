import { useCallback, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
//import { jwtDecode } from 'jwt-decode';


type JwtPayload = {
  sub: string;
  username: string;
  isadmin: boolean;
};

export type User = {
  uuid: string;
  username: string;
  email: string;
  nom: string;
  prenom: string;
  rank: number;
  isadmin: boolean;
  connectedAt: string;
  profilePicture?: string;
};


export function useAuth() {
  const navigate = useNavigate();
  const [token, setTokenState] = useState<string | null>(localStorage.getItem('token'));
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (!token) {
      localStorage.removeItem('user');
      setUser(null);
    }
  }, [token]);

  const login = useCallback(async (usernameOrEmail: string, password: string) => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usernameOrEmail, password }), // 👈 username ici
      });

      if (!res.ok) {
        throw new Error('Identifiants invalides');
      }

      const data = await res.json();

      localStorage.setItem('token', data.access_token);
      localStorage.setItem('user', JSON.stringify(data));
      localStorage.setItem('token', data.access_token);
      localStorage.setItem('user', JSON.stringify(data));
      setTokenState(data.access_token); // 👈 doit être APPELÉ après le localStorage

// Recharge la page après connexion pour forcer la Navbar à s'afficher
window.location.href = '/dashboard';
    } catch (err) {
      throw new Error('Identifiants invalides');
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  const register = useCallback(
    async (email: string, password: string, username: string, nom: string, prenom: string) => {
      setLoading(true);
      try {
        const res = await fetch('http://localhost:3000/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password, username, nom, prenom }),
        });

        if (!res.ok) {
          const errorData = await res.json();
          throw new Error(errorData.message || 'Erreur lors de l’inscription');
        }

        navigate('/login');
      } catch (err) {
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [navigate]
  );

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setTokenState(null);
    setUser(null);
  window.location.href = '/login';
  }, [navigate]);

  const isAuthenticated = !!token;

  //google
  const loginWithGoogle = useCallback(async (googleToken: string) => {
  setLoading(true);
  try {
    const res = await fetch('http://localhost:3000/auth/google', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ credential: googleToken }),
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || 'Erreur lors de la connexion Google');
    }

    const data = await res.json();

    localStorage.setItem('token', data.access_token);
    localStorage.setItem('user', JSON.stringify(data.user));

    // Actualiser la page ou mettre à jour le state
    setTokenState(data.access_token);
    setUser(data.user);

    navigate('/dashboard');
  } catch (err: any) {
    console.error('Erreur login Google:', err.message);
    throw err;
  } finally {
    setLoading(false);
  }
}, [navigate]);


  return {
    token,
    user,
    isAuthenticated,
    login,
    register,
    logout,
    loading,
    setUser,
    loginWithGoogle,
  };
}
