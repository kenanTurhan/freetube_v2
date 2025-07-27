import { useAuth } from '../hooks/useAuth';

export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div>
      <h1>Bonjour {user?.username} 👋</h1>
      <p>Bienvenue sur le dashboard</p>

      <h2>Photo de profil</h2>
      {user?.profilePicture ? (
        <img
          src={`http://localhost:3000${user.profilePicture}`}
          alt="Photo de profil"
          style={{
            width: '150px',
            height: '150px',
            borderRadius: '50%',
            objectFit: 'cover',
            border: '2px solid #ccc',
          }}
        />
      ) : (
        <p>Aucune photo de profil</p>
      )}

      <br />
      <button onClick={logout}>Se déconnecter</button>
    </div>
  );
}
