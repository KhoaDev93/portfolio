import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Contact } from "@/components/sections/contact";
import { resolveAvatar } from "@/lib/avatar";

export default function HomePage() {
  const { src: avatarSrc } = resolveAvatar();

  return (
    <>
      <Navbar avatarSrc={avatarSrc} />
      <main id="main" className="grow">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
