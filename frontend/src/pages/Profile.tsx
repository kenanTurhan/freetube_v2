import { useEffect, useState } from 'react';
import { useProfile } from '../hooks/useProfile';
import './profil.css';

export default function Profile() {
  const {
    user,
    updateEmail,
    updateUsername,
    updatePassword,
    updateProfilePicture,
    loading,
    message,
    error,
  } = useProfile();

  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  useEffect(() => {
    if (user) {
      setEmail(user.email);
      setUsername(user.username);
    }
  }, [user]);

  const handleUpdateEmail = async () => {
    await updateEmail(email);
  };

  const handleUpdateUsername = async () => {
    await updateUsername(username);
  };

  const handleUpdatePassword = async () => {
    await updatePassword(newPassword);
    setNewPassword('');
  };


const handleUploadProfilePicture = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const formData = new FormData();
  formData.append('file', file);

  try {
    const token = localStorage.getItem('access_token');
    const res = await fetch('http://localhost:3000/users/pp', {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token || ''}`,
      },
      body: formData,
    });

    const data = await res.json();
    if (res.ok) {
      localStorage.setItem('user', JSON.stringify(data.user));
      window.location.reload(); // ou setUser(data.user) si tu utilises un contexte
    } else {
      console.error('Erreur lors du changement de photo', data);
    }
  } catch (err) {
    console.error('Erreur réseau:', err);
  }
};

  return (
    <div  className="profile-container">  
      <h2>Mon profil</h2>

      <div>
        <label>Email :</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
        <button onClick={handleUpdateEmail} disabled={loading}>
          Modifier l’email
        </button>
      </div>

      <div>
        <label>Nom d’utilisateur :</label>
        <input value={username} onChange={(e) => setUsername(e.target.value)} />
        <button onClick={handleUpdateUsername} disabled={loading}>
          Modifier le nom
        </button>
      </div>

      <div>
        <label>Nouveau mot de passe :</label>
        <input
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <button onClick={handleUpdatePassword} disabled={loading || newPassword.length < 8}>
          Changer le mot de passe
        </button>
      </div>

<div>
  <h3>Photo de profil</h3>
  {user?.profilePicture ? (
    <img
      src={user.profilePicture}
      alt="Photo de profil"
      style={{ width: 100, height: 100, borderRadius: '50%' }}
    />
  ) : (
    <p>Aucune photo de profil</p>
  )}

  <input
    type="file"
    accept="image/*"
    onChange={(e) => {
      const file = e.target.files?.[0];
      if (file) {
        setSelectedFile(file);
      }
    }}
  />
  <button
    onClick={() => selectedFile && updateProfilePicture(selectedFile)}
    disabled={!selectedFile || loading}
  >
    Mettre à jour la photo
  </button>
</div>


      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}
