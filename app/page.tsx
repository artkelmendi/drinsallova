import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Anatomy from "@/components/Anatomy";
import Marquee from "@/components/Marquee";
import Projects from "@/components/Projects";
import Studio from "@/components/Studio";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Preloader />
      <Nav />
      <Hero />
      <Anatomy />
      <Marquee />
      <Projects />
      <Studio />
      <Contact />
    </main>
  );
}
