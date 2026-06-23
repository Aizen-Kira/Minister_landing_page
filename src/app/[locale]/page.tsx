import { AboutStrip } from '@/components/sections/AboutStrip';
import { Achievements } from '@/components/sections/Achievements';
import { AppointmentCTA } from '@/components/sections/AppointmentCTA';
import { GovernmentSchemes } from '@/components/sections/GovernmentSchemes';
import { Hero } from '@/components/sections/Hero';
import { NewsUpdates } from '@/components/sections/NewsUpdates';
import { PhotoGallery } from '@/components/sections/PhotoGallery';
import { StatsBar } from '@/components/sections/StatsBar';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <AboutStrip />
        <Achievements />
        <GovernmentSchemes />
        <NewsUpdates />
        <PhotoGallery />
        <AppointmentCTA />
      </main>
      <Footer />
    </>
  );
}
