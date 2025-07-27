import { useState } from 'react';
import { useAuth } from './useAuth';
import type { User } from './useAuth'; // ✅ important pour que TypeScript sache ce qu’est un User complet

export function useProfile() {
  const { token, user, setUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const updateField = async (field: 'email' | 'username' | 'password', value: string) => {
    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const res = await fetch(`http://localhost:3000/users/${field}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          [field === 'password' ? 'password' : field]: value,
        }),
      });

      if (!res.ok) {
        const resData = await res.json();
        throw new Error(resData.message || `Erreur lors de la mise à jour de ${field}`);
      }

      await res.json(); // On ne récupère pas forcément un user mis à jour du backend

      // Si c’est un champ modifiable localement
      if (field !== 'password' && user) {
        const updatedUser: User = {
          ...user,
          [field]: value,
        };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        setUser(updatedUser);
      }

      setMessage(`${field === 'password' ? 'Mot de passe' : field} mis à jour ✅`);
    } catch (err: any) {
      setError(err.message || 'Erreur inconnue');
    } finally {
      setLoading(false);
    }
  };
  const updateProfilePicture = async (file: File) => {
    setLoading(true);
    setMessage(null);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('http://localhost:3000/users/pp', {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Erreur lors de l’upload de la photo');
      }

      // Mise à jour du user avec la nouvelle photo
      if (data.user) {
        localStorage.setItem('user', JSON.stringify(data.user));
        setUser(data.user);
        setMessage('Photo de profil mise à jour ✅');
      }
    } catch (err: any) {
      setError(err.message || 'Erreur inconnue');
    } finally {
      setLoading(false);
    }
  };



  return {
    user,
    loading,
    message,
    error,
    updateEmail: (email: string) => updateField('email', email),
    updateUsername: (username: string) => updateField('username', username),
    updatePassword: (password: string) => updateField('password', password),
    updateProfilePicture,
  };
}
