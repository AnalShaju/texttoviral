import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[92vw] h-56 sm:h-64 md:h-72 bg-purple-500/20 blur-3xl rounded-full -translate-y-3/4 pointer-events-none" />
      <Navbar />
      <Hero />
      <Footer />
    </main>
  );
}
