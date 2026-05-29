import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import OutputCard from "@/components/OutputCard";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[92vw] max-w-[65rem] h-56 sm:h-64 md:h-72 bg-purple-500/20 blur-3xl rounded-full -translate-y-3/4 pointer-events-none" />
      <Navbar />
      <Hero />

      <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-10 sm:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <OutputCard
            title="viral"
            content="Your viral post will show here."
            action="Copy"
          />
          <OutputCard
            title="funny"
            content="Your funny post will show here."
            action="Copy"
          />
          <OutputCard
            title="founder"
            content="Your founder post will show here."
            action="Copy"
          />
          <OutputCard
            title="thread"
            content="Your thread post will show here."
            action="Copy"
          />
        </div>
      </section>
    </main>
  );
}
