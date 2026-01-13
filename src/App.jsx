// src/App.jsx
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useLayoutEffect } from 'react';

// Import des composants structurels
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Import des pages
import Home from './pages/Home';
import Menu from './pages/Menu';
import Contact from './pages/Contact';
import MentionsLegales from './pages/MentionsLegales';
import NotFound from './pages/NotFound';

// Petit utilitaire pour remonter en haut de page à chaque changement de route
const ScrollToTop = () => {
  const location = useLocation();
  useLayoutEffect(() => {
    document.documentElement.scrollTo(0, 0);
  }, [location.pathname]);
  return null;
};

function App() {
  return (
    <Router>
       {/* Remonte en haut lors de la navigation */}
      <ScrollToTop />
      
      <div className="flex flex-col min-h-screen font-sans">
        {/* Navbar Fixe au dessus de tout */}
        <Navbar />
        
        {/* Le contenu principal s'étend pour remplir l'espace */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/mentions-legales" element={<MentionsLegales />} />
            {/* La route 404 attrape tout ce qui ne matche pas au dessus */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        {/* Footer en bas */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;