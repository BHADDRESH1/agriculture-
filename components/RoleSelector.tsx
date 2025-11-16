import React from 'react';
import { useAppContext } from '../context/AppContext';
import { UserRole } from '../types';
import { Icons } from './icons';

const RoleSelector: React.FC = () => {
  // FIX: Use the existing `register` function from context.
  const { register } = useAppContext();

  const handleRoleSelect = (role: UserRole) => {
    // This provides demo functionality for the unused RoleSelector component.
    // It attempts to register a new user with a pre-filled email.
    // The register function handles alerts if the user already exists.
    const name = `${role} User`;
    const email = `${role.toLowerCase().replace(' ', '.')}@example.com`;
    register(name, email, 'password123', role);
  };

  const roles = [
    UserRole.FARMER,
    UserRole.BUYER,
    UserRole.LANDOWNER,
    UserRole.MACHINERY_OWNER,
    UserRole.SOIL_TECHNICIAN,
    UserRole.LOAN_PROVIDER,
    UserRole.DELIVERY_PARTNER,
    UserRole.ADMIN,
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="text-center mb-10">
        <Icons.Leaf className="mx-auto h-16 w-16 text-primary" />
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
          Welcome to KrishiSahay Global
        </h1>
        <p className="mt-4 text-lg text-text-secondary">
          Your unified agricultural ecosystem. Please select your role to continue.
        </p>
      </div>
      <div className="w-full max-w-md space-y-4">
        {roles.map((role) => (
          <button
            key={role}
            onClick={() => handleRoleSelect(role)}
            className="w-full bg-surface text-text-primary text-lg font-semibold py-4 px-6 rounded-lg shadow-md hover:shadow-lg hover:bg-primary hover:text-white transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            I am a {role}
          </button>
        ))}
      </div>
    </div>
  );
};

export default RoleSelector;