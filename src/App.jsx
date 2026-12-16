import { BrowserRouter } from 'react-router-dom';
import GridOverlay from './components/GridOverlay';
import GrainOverlay from './components/GrainOverlay';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';

export default function App() {
  return (
    <BrowserRouter>
      <GridOverlay />
      <GrainOverlay />
      <CustomCursor />
      <Navbar onOpenMobileMenu={() => {}} />
      <main style={{ position: 'relative', zIndex: 2, minHeight: '100vh', padding: '140px 40px' }}>
        <h1 className="h1-hero">
          Impasto<span className="serif-italic">°</span>
        </h1>
      </main>
    </BrowserRouter>
  );
}
