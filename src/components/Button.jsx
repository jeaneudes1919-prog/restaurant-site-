// src/components/Button.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Button = ({ children, to, variant = 'primary', className = '' }) => {
  // Styles de base
  const baseStyle = "inline-block px-8 py-3 text-sm font-semibold tracking-wider uppercase transition-all duration-300 rounded-sm";
  
  // Variantes de couleurs
  const variants = {
    primary: "bg-primary text-white hover:bg-secondary",
    outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white",
    white: "bg-white text-secondary hover:bg-primary hover:text-white"
  };

  // Animation au survol (le petit "pop")
  const hoverAnimation = {
    scale: 1.05,
    transition: { type: "spring", stiffness: 400, damping: 10 }
  };

  const Component = to ? Link : motion.button;

  return (
    <Component 
      to={to} 
      className={`${baseStyle} ${variants[variant]} ${className}`}
      whileHover={!to ? hoverAnimation : {}} // Applique l'anim si c'est un bouton, Link gère différemment
    >
      {/* Si c'est un Link, on enveloppe le texte dans un motion.span pour l'anim */}
      {to ? <motion.span whileHover={hoverAnimation} className="block">{children}</motion.span> : children}
    </Component>
  );
};

export default Button;