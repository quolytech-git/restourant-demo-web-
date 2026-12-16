import HeroSection from '../sections/HeroSection';
import ManifestoSection from '../sections/ManifestoSection';
import MethodSection from '../sections/MethodSection';

export default function HomePage() {
  return (
    <main style={{ position: 'relative', zIndex: 2 }}>
      <HeroSection />
      <ManifestoSection />
      <MethodSection />
    </main>
  );
}
