// src/data/menuData.js

// Images placeholders (à remplacer par les tiennes plus tard dans assets/)
const img = {
    burger: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
    steak: "https://images.unsplash.com/photo-1600891964092-43fc78d33753?w=800&q=80",
    salmon: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80",
    salad: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
    choco: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80",
    tiramisu: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80"
};

export const menuData = [
    // ENTRÉES
    { id: 1, category: "Entrées", name: "Velouté de Saison", price: "12€", description: "Légumes du marché, crème d'Isigny, croûtons à l'ail.", image: img.salad, popular: false },
    { id: 2, category: "Entrées", name: "Œuf Parfait Bio", price: "14€", description: "Crème de champignons, noisettes torréfiées, huile de truffe.", image: img.salad, popular: true },
    
    // PLATS
    { id: 3, category: "Plats", name: "Le Signature Burger", price: "24€", description: "Bœuf Aubrac, cheddar affiné 18 mois, compotée d'oignons, sauce maison.", image: img.burger, popular: true },
    { id: 4, category: "Plats", name: "Faux-filet Maturé", price: "32€", description: "Environ 300g, pommes grenailles, beurre maître d'hôtel.", image: img.steak, popular: false },
    { id: 5, category: "Plats", name: "Pavé de Saumon", price: "26€", description: "Rôti sur peau, risotto crémeux aux asperges vertes.", image: img.salmon, popular: false },

    // DESSERTS
    { id: 6, category: "Desserts", name: "Mi-cuit Chocolat", price: "10€", description: "Chocolat Valrhona 70%, cœur coulant, glace vanille Bourbon.", image: img.choco, popular: true },
    { id: 7, category: "Desserts", name: "Tiramisu della Nonna", price: "9€", description: "Recette traditionnelle au café, mascarpone léger.", image: img.tiramisu, popular: false },
];

// On extrait les catégories uniques pour les filtres
export const categories = ["Tous", ...new Set(menuData.map(item => item.category))];