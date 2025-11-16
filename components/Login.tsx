
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Icons } from './icons';

interface LoginProps {
  onSwitchToRegister: () => void;
}

const Login: React.FC<LoginProps> = ({ onSwitchToRegister }) => {
  const { login } = useAppContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = login(email, password);
    if (!success) {
      setError('Invalid email or password.');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="text-center mb-10">
        <Icons.Leaf className="mx-auto h-16 w-16 text-primary" />
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
          Welcome to KrishiSahay Global
        </h1>
        <p className="mt-4 text-lg text-text-secondary">
          Your unified agricultural ecosystem. Please sign in to continue.
        </p>
         <p className="mt-2 text-sm text-text-secondary">
          (Demo: <b>admin@example.com</b> / <b>admin</b> or <b>ramesh@example.com</b> / <b>password123</b>)
        </p>
      </div>
      <div className="w-full max-w-sm">
        <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg px-8 pt-6 pb-8 mb-4">
           {error && <p className="text-red-500 text-xs italic mb-4">{error}</p>}
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
              Email Address
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary"
              id="email"
              type="email"
              placeholder="email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
              Password
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:ring-2 focus:ring-primary"
              id="password"
              type="password"
              placeholder="******************"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="flex items-center justify-between">
            <button
              className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded-lg focus:outline-none focus:shadow-outline"
              type="submit"
            >
              Sign In
            </button>
          </div>
           <div className="text-center mt-4">
              <button
                type="button"
                onClick={onSwitchToRegister}
                className="inline-block align-baseline font-bold text-sm text-primary hover:text-primary-dark"
              >
                Don't have an account? Register
              </button>
            </div>
        </form>
        <p className="text-center text-gray-500 text-xs">
          &copy;2024 KrishiSahay Global. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Login;