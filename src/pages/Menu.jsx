// src/pages/Menu.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { menuData, categories } from '../data/menuData';

// Composant interne pour une carte de plat
const MenuItem = ({ dish }) => (
  <motion.div 
    layout // Permet à Framer Motion d'animer le changement de position quand on filtre
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.9 }}
    transition={{ duration: 0.4 }}
    className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 group flex flex-col md:flex-row"
  >
    {/* Image du plat */}
    <div className="md:w-1/3 h-48 md:h-auto overflow-hidden relative">
      <img src={dish.image} alt={dish.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
       {dish.popular && (
          <div className="absolute top-2 left-2 bg-accent text-secondary text-[10px] font-bold uppercase tracking-wider py-1 px-2 rounded-sm">
            Favori
          </div>
        )}
    </div>
    {/* Détails */}
    <div className="p-6 md:w-2/3 flex flex-col justify-center relative">
      <div className="flex justify-between items-baseline mb-2">
         <h3 className="font-serif text-2xl font-bold text-secondary">{dish.name}</h3>
         <span className="text-primary font-bold text-xl block ml-4 relative before:absolute before:w-full before:h-[2px] before:bg-primary/20 before:bottom-0">{dish.price}</span>
      </div>
      <span className="text-xs text-primary font-semibold uppercase tracking-widest mb-3 inline-block">{dish.category}</span>
      <p className="text-gray-600 italic">{dish.description}</p>
      {/* Pointillés décoratifs entre le plat et le prix */}
      <div className="hidden md:block absolute left-0 right-0 top-1/2 border-b-2 border-dotted border-gray-200 -z-10 mx-6 translate-y-[-50%]"></div>
    </div>
  </motion.div>
);

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('Tous');

  // Filtrer les plats selon la catégorie active
  const filteredMenu = activeCategory === 'Tous' 
    ? menuData 
    : menuData.filter(item => item.category === activeCategory);

  return (
    <div className="bg-background min-h-screen pt-28 pb-20">
       {/* En-tête de page */}
      <div className="container mx-auto px-4 text-center mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          className="font-serif text-5xl md:text-6xl font-bold text-secondary mb-4"
        >
          Notre Carte<span className="text-primary">.</span>
        </motion.h1>
        <p className="text-gray-600 max-w-2xl mx-auto">Des produits frais, de saison, travaillés avec amour. Nos plats peuvent varier selon le marché du jour.</p>
      </div>

      {/* Filtres de Catégories */}
      <div className="container mx-auto px-4 mb-12">
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 text-sm font-semibold uppercase tracking-wider rounded-full transition-all 
                ${activeCategory === category 
                  ? 'bg-primary text-white shadow-md scale-105' 
                  : 'bg-white text-secondary border border-gray-200 hover:border-primary hover:text-primary'}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Grille des Plats (avec animation de transition) */}
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div layout className="grid grid-cols-1 gap-6">
          <AnimatePresence>
            {filteredMenu.map((dish) => (
              <MenuItem key={dish.id} dish={dish} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredMenu.length === 0 && (
           <p className="text-center text-gray-500 mt-10">Aucun plat trouvé dans cette catégorie.</p>
        )}
      </div>
    </div>
  );
};

export default Menu;