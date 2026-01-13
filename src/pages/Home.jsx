// src/pages/Home.jsx
import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { menuData } from '../data/menuData'; // Pour la section "Populaire"

// Configuration des animations au scroll
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const Home = () => {
  // On prend les 3 plats populaires pour la section d'accueil
  const popularDishes = menuData.filter(dish => dish.popular).slice(0, 3);

  return (
    <div>
      {/* === HERO SECTION === */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Image de fond sombre */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1920&q=80" 
            alt="Restaurant Ambiance" 
            className="w-full h-full object-cover scale-105" 
          />
           {/* Overlay noir pour la lisibilité */}
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        {/* Contenu Hero Animé */}
        <div className="relative z-10 container mx-auto px-4 text-center text-white pt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
          >
            Goûtez à <br /><span className="text-primary italic">l'Exceptionnel</span>.
          </motion.h1>
          <motion.p 
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.6 }}
            className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto"
          >
            Une cuisine de saison, passionnée et authentique dans un cadre chaleureux.
          </motion.p>
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 1 }}
             className="flex flex-col md:flex-row justify-center gap-4"
          >
            <Button to="/menu" variant="primary">Voir le Menu</Button>
            <Button to="/contact" variant="white">Réserver</Button>
          </motion.div>
        </div>
      </section>

      {/* === NOTRE HISTOIRE SECTION === */}
      <section className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-16">
            {/* Texte (Slide gauche) */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp}
              className="md:w-1/2"
            >
              <h4 className="text-primary uppercase tracking-wider font-semibold mb-2">Notre Histoire</h4>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-secondary mb-6">L'Art de la Table, <br/> depuis 1998.</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Niché au cœur du quartier historique, Le Gourmet est né d'une passion simple : réunir les gens autour de produits d'exception. Notre chef sélectionne chaque matin ses ingrédients auprès de producteurs locaux pour vous offrir une expérience culinaire sincère.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Plus qu'un restaurant, c'est une maison où chaque détail compte, de l'assiette au service.
              </p>
              <Button to="/contact" variant="outline">En savoir plus</Button>
            </motion.div>
            
            {/* Image (Slide droite avec rotation légère) */}
            <motion.div 
              initial={{ opacity: 0, x: 100, rotate: 3 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="md:w-1/2 relative"
            >
              <div className="absolute inset-0 border-4 border-primary translate-x-4 translate-y-4 z-0"></div>
              <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80" alt="Chef cooking" className="relative z-10 w-full h-[500px] object-cover shadow-xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* === NOS INCONTOURNABLES (Signature Dishes) === */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-secondary mb-4">Nos Incontournables</h2>
            <p className="text-gray-600 max-w-xl mx-auto">Les favoris de nos clients, des classiques revisités qui font notre réputation.</p>
          </motion.div>

          {/* Grille de plats avec animation en cascade (stagger) */}
          <motion.div 
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {popularDishes.map((dish) => (
              <motion.div variants={fadeInUp} key={dish.id} className="group">
                <div className="relative overflow-hidden rounded-t-lg h-64">
                  <img src={dish.image} alt={dish.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-sm">
                    Populaire
                  </div>
                </div>
                <div className="bg-background p-6 rounded-b-lg border border-t-0 border-gray-100">
                  <div className="flex justify-between items-baseline mb-2">
                     <h3 className="font-serif text-xl font-bold text-secondary group-hover:text-primary transition-colors">{dish.name}</h3>
                     <span className="text-primary font-bold text-lg">{dish.price}</span>
                  </div>
                  <p className="text-gray-600 text-sm">{dish.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          <div className="text-center mt-12">
            <Button to="/menu" variant="outline">Découvrir toute la carte</Button>
          </div>
        </div>
      </section>

       {/* === PREUVE SOCIALE / TEMOIGNAGES (Simple banner) === */}
       <section className="py-20 bg-secondary text-white text-center relative overflow-hidden">
           {/* Texture de fond subtile */}
           <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/food.png')]"></div>
           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="container mx-auto px-4 relative z-10">
             <p className="text-primary text-3xl mb-6">★★★★★</p>
             <blockquote className="font-serif text-2xl md:text-4xl italic max-w-3xl mx-auto mb-8 leading-relaxed">
               "Absolument divin. Le meilleur faux-filet que j'ai mangé à Paris. Le service est impeccable et l'ambiance feutrée. Un sans-faute."
             </blockquote>
             <p className="font-semibold uppercase tracking-wider">- Sophie M. (Avis Google)</p>
           </motion.div>
       </section>


       {/* === CALL TO ACTION FINAL === */}
       <section className="py-24 relative flex items-center">
         <div className="absolute inset-0 z-0">
            <img src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=1920&q=80" alt="Table dressée" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-secondary/80"></div>
         </div>
         
         <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="container mx-auto px-4 relative z-10 text-center text-white"
          >
            <h2 className="font-serif text-4xl md:text-6xl font-bold mb-6">Prêt pour l'expérience ?</h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">Réservez votre table pour le déjeuner ou le dîner. Nous avons hâte de vous recevoir.</p>
            <Button to="/contact" variant="primary" className="text-lg px-10 py-4">Réserver maintenant</Button>
         </motion.div>
       </section>
    </div>
  );
};

export default Home;