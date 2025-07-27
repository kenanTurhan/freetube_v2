// components/LoginForm.tsx
import React, { useState } from 'react';
import { useLogin } from '../hooks/useLogin';
import { useNavigate } from 'react-router-dom';

export const LoginForm = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const { login, error, loading } = useLogin();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const success = await login({
      username: identifier,
      password: password,
    });

    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-900 via-blue-800 to-blue-600 text-white flex items-center justify-center relative overflow-hidden">
      {/* Éléments de décor optionnels (planètes, étoiles) */}
      <div className="absolute top-10 left-10 w-16 h-16 bg-gray-300 rounded-full opacity-30" />
      <div className="absolute top-20 right-20 w-12 h-12 bg-white rounded-full opacity-10" />
      <div className="absolute bottom-16 left-20 w-8 h-8 bg-gray-100 rounded-full opacity-20" />
      <div className="absolute bottom-10 right-10 w-10 h-10 bg-white rounded-full opacity-20" />

      {/* Formulaire de connexion */}
      <form
        onSubmit={handleSubmit}
        className="bg-white text-black p-8 rounded-lg shadow-lg w-full max-w-sm relative z-10"
      >
        {/* Globe décoratif */}
        <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-green-500 border-4 border-white p-4 rounded-full text-white text-2xl shadow-md">
          🌍
        </div>

        <h2 className="text-2xl font-bold mb-6 text-center mt-4">Connexion</h2>

        <input
          type="text"
          placeholder="Email ou nom d'utilisateur"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          className="w-full p-3 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700 transition duration-200"
          disabled={loading}
        >
          {loading ? 'Connexion...' : 'Se connecter'}
        </button>

        <p className="text-center text-sm mt-4 text-gray-600 hover:underline cursor-pointer">
          Je suis déjà citoyen
        </p>
      </form>
    </div>
  );
};
