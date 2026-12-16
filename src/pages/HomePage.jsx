import HeroSection from '../sections/HeroSection';
import ManifestoSection from '../sections/ManifestoSection';

export default function HomePage() {
  return (
    <main style={{ position: 'relative', zIndex: 2 }}>
      <HeroSection />
      <ManifestoSection />
    </main>
  );
}
