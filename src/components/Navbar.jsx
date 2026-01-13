// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Vérifier si nous sommes sur l'accueil
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Logique de couleur dynamique
  // Si on a scrollé OU si on n'est PAS sur l'accueil => la navbar doit être blanche avec texte sombre
  const isLightNavbar = scrolled || !isHomePage;

  const links = [
    { name: 'Accueil', path: '/' },
    { name: 'La Carte', path: '/menu' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isLightNavbar ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center">
           <span className={`font-serif text-2xl md:text-3xl font-bold tracking-tighter transition-colors duration-300 ${isLightNavbar ? 'text-secondary' : 'text-white'}`}>
             Le Gourmet<span className="text-primary">.</span>
           </span>
        </Link>

        {/* Menu Desktop */}
        <div className="hidden md:flex space-x-8 items-center">
          {links.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className={`text-sm font-semibold uppercase tracking-wider hover:text-primary transition-colors relative group ${isLightNavbar ? 'text-secondary' : 'text-white/90'}`}
            >
              {link.name}
              <span className={`absolute -bottom-2 left-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full ${location.pathname === link.path ? 'w-full' : 'w-0'}`}></span>
            </Link>
          ))}
           <Link to="/contact" className={`px-6 py-2 text-sm font-bold uppercase tracking-wider border-2 transition-all hover:bg-primary hover:border-primary hover:text-white ${isLightNavbar ? 'border-secondary text-secondary' : 'border-white text-white'}`}>
              Réserver
           </Link>
        </div>

        {/* Bouton Mobile Burger */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden z-50">
          {isOpen ? <HiX size={28} className="text-secondary" /> : <HiMenuAlt3 size={28} className={isLightNavbar ? 'text-secondary' : 'text-white'} />}
        </button>
      </div>

      {/* Menu Mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 bg-white flex flex-col justify-center items-center z-40 md:hidden"
          >
            <ul className="space-y-8 text-center font-serif text-2xl text-secondary">
              {links.map((link) => (
                <motion.li key={link.path} whileHover={{ scale: 1.1 }}>
                  <Link to={link.path} onClick={() => setIsOpen(false)}>
                    {link.name}
                  </Link>
                </motion.li>
              ))}
               <li className="pt-8">
                  <Link to="/contact" onClick={() => setIsOpen(false)} className="inline-block bg-primary text-white text-lg px-8 py-3 rounded-sm font-sans uppercase font-bold">
                      Réserver une table
                  </Link>
               </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;