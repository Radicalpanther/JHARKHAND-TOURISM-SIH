import HeroSection from '../components/hero/HeroSection';
import ReelsSection from '../components/reels/ReelsSection';
import JharkhandMapSection from '../components/map/JharkhandMapSection';
import HighlightsSlider from '../components/carousel/HighlightsSlider';
import BentoGallery from '../components/gallery/BentoGallery';
import CraftsSection from '../components/crafts/CraftsSection';
import CuratedTips from '../components/tips/CuratedTips';
import ImpactStats from '../components/stats/ImpactStats';
import CTASection from '../components/cta/CTASection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ReelsSection />
      <JharkhandMapSection />
      <HighlightsSlider />
      <BentoGallery />
      <CraftsSection />
      <CuratedTips />
      <ImpactStats />
      <CTASection />
    </>
  );
}
