import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#070b1a]">
      <Navbar />

      <main className="pt-20">
        <div className="cosmic-bg">
          <Hero />
        </div>

        <Features />

        <HowItWorks />
      </main>

      <Footer />
    </div>
  );
}