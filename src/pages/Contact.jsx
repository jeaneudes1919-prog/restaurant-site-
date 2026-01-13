// src/pages/Contact.jsx
import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { FaPhoneAlt, FaMapMarkerAlt, FaClock, FaEnvelope } from 'react-icons/fa';

// Petit composant pour les boîtes d'info
const InfoBox = ({ icon, title, content, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: delay, duration: 0.5 }}
    className="bg-white p-8 text-center border border-gray-100 shadow-sm rounded-sm hover:shadow-md transition-all"
  >
    <div className="text-primary text-3xl mb-4 flex justify-center">{icon}</div>
    <h3 className="font-serif text-xl font-bold text-secondary mb-3">{title}</h3>
    <div className="text-gray-600 leading-relaxed">{content}</div>
  </motion.div>
);

const Contact = () => {
  return (
    <div className="pt-28 pb-20 bg-background">
      {/* En-tête */}
      <div className="container mx-auto px-4 text-center mb-20">
        <motion.h1 
           initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
           className="font-serif text-5xl md:text-6xl font-bold text-secondary mb-4"
        >
          Contactez-nous<span className="text-primary">.</span>
        </motion.h1>
        <p className="text-gray-600 max-w-2xl mx-auto">Pour une réservation ou une question, notre équipe est à votre écoute.</p>
      </div>

      <div className="container mx-auto px-4">
        {/* Grille d'informations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
           <InfoBox icon={<FaMapMarkerAlt />} title="Adresse" content={<p>12 Rue de la Gastronomie<br/>75000 Paris, France</p>} delay={0.1} />
           <InfoBox icon={<FaPhoneAlt />} title="Téléphone" content={<p>+33 1 23 45 67 89<br/><span className="text-sm italic text-gray-400">(Appel local)</span></p>} delay={0.2} />
           <InfoBox icon={<FaEnvelope />} title="Email" content={<p>bonjour@legourmet.com<br/>presse@legourmet.com</p>} delay={0.3} />
           <InfoBox icon={<FaClock />} title="Horaires" content={<p>Mar-Dim: 12h-14h30 / 19h-22h30<br/><span className="text-primary">Fermé le Lundi</span></p>} delay={0.4} />
        </div>

        {/* Section Formulaire & Map */}
        <div className="flex flex-col lg:flex-row gap-12 bg-white shadow-xl rounded-lg overflow-hidden">
            
            {/* Formulaire Visuel (Statique) */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="lg:w-1/2 p-10 md:p-16 bg-secondary text-white"
            >
               <h2 className="font-serif text-3xl font-bold mb-8">Envoyer un message</h2>
               <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                        <label className="block text-sm font-semibold uppercase tracking-wider mb-2 ml-1">Nom</label>
                        <input type="text" placeholder="Votre nom" className="w-full bg-white/10 border border-white/20 p-4 rounded-sm text-white placeholder-gray-400 focus:outline-none focus:border-primary transition" />
                     </div>
                     <div>
                        <label className="block text-sm font-semibold uppercase tracking-wider mb-2 ml-1">Email</label>
                        <input type="email" placeholder="votre@email.com" className="w-full bg-white/10 border border-white/20 p-4 rounded-sm text-white placeholder-gray-400 focus:outline-none focus:border-primary transition" />
                     </div>
                  </div>
                  <div>
                      <label className="block text-sm font-semibold uppercase tracking-wider mb-2 ml-1">Sujet</label>
                      <select className="w-full bg-white/10 border border-white/20 p-4 rounded-sm text-white focus:outline-none focus:border-primary transition">
                        <option className="text-secondary">Réservation de groupe</option>
                        <option className="text-secondary">Privatisation</option>
                        <option className="text-secondary">Autre demande</option>
                      </select>
                  </div>
                   <div>
                        <label className="block text-sm font-semibold uppercase tracking-wider mb-2 ml-1">Message</label>
                        <textarea rows="4" placeholder="Comment pouvons-nous vous aider ?" className="w-full bg-white/10 border border-white/20 p-4 rounded-sm text-white placeholder-gray-400 focus:outline-none focus:border-primary transition resize-none"></textarea>
                     </div>
                     <Button variant="primary" className="w-full py-4 text-lg mt-4">Envoyer le message</Button>
                     <p className="text-xs text-gray-400 text-center mt-4">* Ce formulaire est une démo visuelle (site statique).</p>
               </form>
            </motion.div>

            {/* Google Maps (Iframe Iframe Grayscale pour le style) */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="lg:w-1/2 min-h-[400px] lg:min-h-full relative grayscale-[50%] contrast-[0.9]"
            >
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9916256937604!2d2.3470350156743895!3d48.85837007928747!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e671e1d8c00001%3A0x123456789abcdef!2sParis%2C%20France!5e0!3m2!1sen!2sus!4v1625000000000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0, position: 'absolute', inset: 0 }} 
                allowFullScreen="" 
                loading="lazy"
                title="Google Maps"
              ></iframe>
            </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;