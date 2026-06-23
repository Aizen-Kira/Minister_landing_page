import { AboutStrip } from '@/components/sections/AboutStrip';
import { Achievements } from '@/components/sections/Achievements';
import { AppointmentCTA } from '@/components/sections/AppointmentCTA';
import { GovernmentSchemes } from '@/components/sections/GovernmentSchemes';
import { Hero } from '@/components/sections/Hero';
import { StatsBar } from '@/components/sections/StatsBar';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { ErrorBoundary } from '@/components/ErrorBoundary';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <ErrorBoundary><Hero /></ErrorBoundary>
        <ErrorBoundary><StatsBar /></ErrorBoundary>
        <ErrorBoundary><AboutStrip /></ErrorBoundary>
        <ErrorBoundary><Achievements /></ErrorBoundary>
        <ErrorBoundary><GovernmentSchemes /></ErrorBoundary>
        <ErrorBoundary><AppointmentCTA /></ErrorBoundary>
      </main>
      <Footer />
    </>
  );
}
