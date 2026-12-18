import { OuterAtmosphere } from '@/components/layout/OuterAtmosphere';
import { SideMarqueeRail } from '@/components/layout/SideMarqueeRail';
import { GoldenNavbar } from '@/components/layout/GoldenNavbar';
import { HeroSection } from '@/components/hero/HeroSection';
import { ThreeDAnimationSection } from '@/components/three-d/ThreeDAnimationSection';
import { VideoProductionSection } from '@/components/video/VideoProductionSection';
import { WebDevelopmentSection } from '@/components/web/WebDevelopmentSection';
import { FoundersSection } from '@/components/founders/FoundersSection';

export default function HomePage() {
  return (
    <>
      <OuterAtmosphere />
      <GoldenNavbar />
      <SideMarqueeRail side="left" text="DESIGN • MOTION • DIGITAL EXPERIENCES" />
      <SideMarqueeRail side="right" text="BRAND • VIDEO • 3D • WEB • INTERACTIVE EXPERIENCES" />

      <main className="studio-page">
        <div className="deck-viewport">
          <HeroSection />
          <ThreeDAnimationSection />
          <VideoProductionSection />
          <WebDevelopmentSection />
          <FoundersSection />
        </div>
      </main>
    </>
  );
}
