import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Specialties } from "@/components/Specialties";
import { AboutSection } from "@/components/AboutSection";
import { Differentials } from "@/components/Differentials";
import { GooglePresenceSection } from "@/components/GooglePresenceSection";
import { PatientsSection } from "@/components/PatientsSection";
import { BookingCta } from "@/components/BookingCta";
import { LocationContact } from "@/components/LocationContact";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Specialties />
        <AboutSection />
        <Differentials />
        <GooglePresenceSection />
        <PatientsSection />
        <BookingCta />
        <LocationContact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
