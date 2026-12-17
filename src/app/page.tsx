import { OuterAtmosphere } from '@/components/layout/OuterAtmosphere';
import { SideMarqueeRail } from '@/components/layout/SideMarqueeRail';
import { HeroSection } from '@/components/hero/HeroSection';

export default function HomePage() {
  return (
    <>
      <OuterAtmosphere />
      <SideMarqueeRail side="left" text="DESIGN • MOTION • DIGITAL EXPERIENCES" />
      <SideMarqueeRail side="right" text="BRAND • VIDEO • 3D • WEB • INTERACTIVE EXPERIENCES" />

      <main className="studio-page">
        <div className="deck-viewport">
          <HeroSection />
        </div>
      </main>
    </>
  );
}
