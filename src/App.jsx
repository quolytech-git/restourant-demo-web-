import GridOverlay from './components/GridOverlay';
import GrainOverlay from './components/GrainOverlay';
import CustomCursor from './components/CustomCursor';

export default function App() {
  return (
    <>
      <GridOverlay />
      <GrainOverlay />
      <CustomCursor />
      <main style={{ position: 'relative', zIndex: 2, minHeight: '100vh', padding: '40px' }}>
        <h1 className="h1-hero">
          Impasto<span className="serif-italic">°</span>
        </h1>
      </main>
    </>
  );
}
