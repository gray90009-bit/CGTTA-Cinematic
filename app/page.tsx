import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import AboutSection from '@/components/AboutSection';
import EventsSection from '@/components/EventsSection';
import LeadershipSection from '@/components/LeadershipSection';
import GallerySection from '@/components/GallerySection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <AboutSection />
      <EventsSection />
      <LeadershipSection />
      <Marquee inverted />
      <GallerySection />
    </>
  );
}
