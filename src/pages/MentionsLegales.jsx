import React from 'react';

const MentionsLegales = () => {
  return (
    <div className="pt-28 pb-20 bg-background min-h-screen">
      <div className="container mx-auto px-4 max-w-3xl bg-white p-10 shadow-sm">
        <h1 className="font-serif text-4xl font-bold text-secondary mb-8">Mentions Légales</h1>
        
        <div className="space-y-6 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-secondary mb-2">1. Éditeur du site</h2>
            <p>Le site Le Gourmet est édité par la société [Nom de la Société], SARL au capital de [Montant] €, immatriculée au RCS de [Ville] sous le numéro [Numéro RCS].</p>
            <p>Siège social : 12 Rue de la Gastronomie, 75000 Paris.</p>
            <p>Directeur de la publication : [Nom du Directeur]</p>
          </section>
          
          <section>
            <h2 className="text-xl font-bold text-secondary mb-2">2. Hébergement</h2>
            <p>Le site est hébergé par [Nom de l'hébergeur], [Adresse de l'hébergeur].</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secondary mb-2">3. Propriété intellectuelle</h2>
            <p>L'ensemble de ce site relève de la législation française et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques (sauf images Unsplash libres de droit utilisées pour la démo).</p>
          </section>
           {/* Ajouter d'autres sections si nécessaire (RGPD, etc.) */}
        </div>
      </div>
    </div>
  );
};

export default MentionsLegales;