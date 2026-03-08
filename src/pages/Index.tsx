/* Página principal - invitación de boda */
import WeddingNavbar from "@/components/WeddingNavbar";
import HeroSection from "@/components/HeroSection";
import DateSection from "@/components/DateSection";
import AboutCouple from "@/components/AboutCouple";
import LoveTimeline from "@/components/LoveTimeline";
import PhotoGallery from "@/components/PhotoGallery";
import LoveQuote from "@/components/LoveQuote";
import RsvpSection from "@/components/RsvpSection";
import EventInfo from "@/components/EventInfo";
import BlogSection from "@/components/BlogSection";
import MapSection from "@/components/MapSection";
import WeddingFooter from "@/components/WeddingFooter";

const Index = () => {
  return (
    <main className="overflow-x-hidden">
      <WeddingNavbar />
      <HeroSection />
      <DateSection />
      <AboutCouple />
      <LoveTimeline />
      <PhotoGallery />
      <LoveQuote />
      <RsvpSection />
      <EventInfo />
      <BlogSection />
      <MapSection />
      <WeddingFooter />
    </main>
  );
};

export default Index;
