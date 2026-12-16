import HeroSection from '../sections/HeroSection';
import ManifestoSection from '../sections/ManifestoSection';
import MethodSection from '../sections/MethodSection';
import SignaturesSection from '../sections/SignaturesSection';
import RoomSection from '../sections/RoomSection';
import NumbersSection from '../sections/NumbersSection';

export default function HomePage() {
  return (
    <main style={{ position: 'relative', zIndex: 2 }}>
      <HeroSection />
      <ManifestoSection />
      <MethodSection />
      <SignaturesSection />
      <RoomSection />
      <NumbersSection />
    </main>
  );
}
