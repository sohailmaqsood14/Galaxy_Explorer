import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

import StarfieldBackground from './components/StarfieldBackground';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Planets from './pages/Planets';
import Galaxies from './pages/Galaxies';
import Missions from './pages/Missions';

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
      offset: 60,
    });
  }, []);

  return (
    <Router>
      <div className="min-h-screen flex flex-col relative">
        <StarfieldBackground />
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/planets" element={<Planets />} />
            <Route path="/galaxies" element={<Galaxies />} />
            <Route path="/missions" element={<Missions />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
