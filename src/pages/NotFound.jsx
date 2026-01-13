import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const NotFound = () => {
  return (
    <div className="h-screen flex flex-col justify-center items-center bg-secondary text-white text-center px-4">
      <h1 className="font-serif text-9xl font-bold text-primary leading-none">404</h1>
      <h2 className="font-serif text-4xl font-bold mb-6">Oups ! Le chef a brûlé cette page.</h2>
      <p className="text-xl text-gray-300 mb-10 max-w-md">
        La page que vous recherchez n'existe pas ou a été déplacée. Retournons en cuisine.
      </p>
      <Button to="/" variant="primary">Retour à l'accueil</Button>
    </div>
  );
};

export default NotFound;