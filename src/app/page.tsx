import Hero from "@/components/hero";
import Summary from "@/components/summary";
import Stats from "@/components/stats";
import Experience from "@/components/experience";
import Skills from "@/components/skills";
import Education from "@/components/education";
import Footer from "@/components/footer";
import ProgressBar from "@/components/progress-bar";

export default function Home() {
  return (
    <>
      <ProgressBar />
      <div className="relative z-[1] min-h-screen bg-bg text-foreground antialiased">
        <main className="mx-auto max-w-3xl px-6 py-8 sm:px-8">
          <Hero />
          <Summary />
          <Stats />
          <Experience />
          <Skills />
          <Education />
          <Footer />
        </main>
      </div>
    </>
  );
}
