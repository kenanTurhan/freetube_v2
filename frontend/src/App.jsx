import { Routes, Route, Navigate } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";
import { useAuth } from "./hooks/useAuth";
import Profil from './pages/Profile';
import { GoogleOAuthProvider } from '@react-oauth/google';

export default function App() {
  
  const { isAuthenticated } = useAuth();

  return (
    <GoogleOAuthProvider clientId="719226682161-5k7349b59vf5q5kedk79u6gbn1s0r95r.apps.googleusercontent.com">

      <>
        {isAuthenticated && <Navbar />}

        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profil />} />
        </Routes>
      </>
    </GoogleOAuthProvider>
  );
}