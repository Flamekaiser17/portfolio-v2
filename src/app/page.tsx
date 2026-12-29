"use client";

import dynamic from "next/dynamic";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { BackToTop } from "@/components/layout/back-to-top";
import { LoadingScreen } from "@/components/loading-screen";
import { Hero } from "@/components/sections/hero";
import { ScaleTransition } from "@/components/sections/scale-transition";
import { About } from "@/components/sections/about";
import { TechStack } from "@/components/sections/tech-stack";
import { Projects } from "@/components/sections/projects";
import { Engineering } from "@/components/sections/engineering";
import { Experience } from "@/components/sections/experience";
import { Certifications } from "@/components/sections/certifications";
import { Timeline } from "@/components/sections/timeline";
import { Learning } from "@/components/sections/learning";
import { Contact } from "@/components/sections/contact";

const CommandMenu = dynamic(
  () => import("@/components/command-menu").then((mod) => mod.CommandMenu),
  { ssr: false }
);

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <Header />
      <CommandMenu />

      <main>
        <Hero />
        <ScaleTransition />
        <About />
        <TechStack />
        <Projects />
        <Engineering />
        <Experience />
        <Certifications />
        <Timeline />
        <Learning />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
