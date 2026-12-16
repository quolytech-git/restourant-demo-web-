import { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import GridOverlay from './components/GridOverlay';
import GrainOverlay from './components/GrainOverlay';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import MobileDrawer from './components/MobileDrawer';
import Footer from './components/Footer';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <BrowserRouter>
      <GridOverlay />
      <GrainOverlay />
      <CustomCursor />
      <Navbar onOpenMobileMenu={() => setMobileMenuOpen(true)} />
      <MobileDrawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
      <main style={{ position: 'relative', zIndex: 2, minHeight: '60vh', padding: '140px 40px' }}>
        <h1 className="h1-hero">
          Impasto<span className="serif-italic">°</span>
        </h1>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
