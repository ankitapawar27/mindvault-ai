import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/landing/Hero";

export default function Home() {
  return (
    <div className="cosmic-bg min-h-screen">
      <Navbar />

      <main className="pt-20">
        <Hero />
      </main>
    </div>
  );
}