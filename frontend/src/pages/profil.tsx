import { useState } from 'react';
import { useProfile } from '../hooks/useProfile';

export default function Profil() {
  const {
    updateEmail,
    updateUsername,
    updatePassword,
    loading,
  } = useProfile();

  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleUpdate = async (type: 'email' | 'username' | 'password') => {
    try {
      if (type === 'email') {
        await updateEmail(email);
        setMessage("Email mis à jour.");
      } else if (type === 'username') {
        await updateUsername(username);
        setMessage("Nom d'utilisateur mis à jour.");
      } else if (type === 'password') {
        await updatePassword(password);
        setMessage("Mot de passe mis à jour.");
      }
    } catch (err: any) {
      setMessage(err.message || 'Erreur lors de la mise à jour');
    }
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h1>Profil</h1>

      <div>
        <h3>Modifier l'email</h3>
        <input
          type="email"
          placeholder="Nouvel email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button disabled={loading} onClick={() => handleUpdate('email')}>
          Modifier l'email
        </button>
      </div>

      <div>
        <h3>Modifier le nom d'utilisateur</h3>
        <input
          type="text"
          placeholder="Nouveau nom d'utilisateur"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button disabled={loading} onClick={() => handleUpdate('username')}>
          Modifier le nom d'utilisateur
        </button>
      </div>

      <div>
        <h3>Modifier le mot de passe</h3>
        <input
          type="password"
          placeholder="Nouveau mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button disabled={loading} onClick={() => handleUpdate('password')}>
          Modifier le mot de passe
        </button>
      </div>

      {message && <p>{message}</p>}
    </div>
  );
}
