// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-secondary text-white pt-16 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 text-center md:text-left">
        
        {/* Colonne 1 : Marque */}
        <div>
           <h3 className="font-serif text-3xl font-bold mb-4">Le Gourmet<span className="text-primary">.</span></h3>
           <p className="text-gray-300 pr-4">Cuisine authentique et ambiance chaleureuse au cœur de la ville. Venez partager notre passion.</p>
        </div>

        {/* Colonne 2 : Liens */}
        <div>
          <h4 className="text-lg font-semibold mb-4 uppercase tracking-wider">Navigation</h4>
          <ul className="space-y-2">
            <li><Link to="/" className="text-gray-300 hover:text-primary transition">Accueil</Link></li>
            <li><Link to="/menu" className="text-gray-300 hover:text-primary transition">Notre Carte</Link></li>
            <li><Link to="/contact" className="text-gray-300 hover:text-primary transition">Contact & Réservation</Link></li>
             <li><Link to="/mentions-legales" className="text-gray-300 hover:text-primary transition">Mentions Légales</Link></li>
          </ul>
        </div>

        {/* Colonne 3 : Infos & Horaires */}
        <div>
           <h4 className="text-lg font-semibold mb-4 uppercase tracking-wider">Nous trouver</h4>
           <p className="text-gray-300">12 Rue de la Gastronomie<br />75000 Paris</p>
           <p className="text-primary font-bold text-lg mt-4">+33 1 23 45 67 89</p>
           
           <div className="mt-6">
             <h5 className="text-sm font-semibold uppercase mb-2">Horaires</h5>
             <p className="text-sm text-gray-300">Mar - Dim : 12h-14h30 / 19h-22h30<br/>Fermé le Lundi</p>
           </div>
        </div>
      </div>

      {/* Bas du footer */}
      <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
        <p className="text-gray-400 text-sm mb-4 md:mb-0">© 2024 Le Gourmet. Tous droits réservés.</p>
        <div className="flex space-x-6">
          <a href="#" className="text-gray-400 hover:text-primary text-xl transition"><FaFacebookF /></a>
          <a href="#" className="text-gray-400 hover:text-primary text-xl transition"><FaInstagram /></a>
          <a href="#" className="text-gray-400 hover:text-primary text-xl transition"><FaTwitter /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;