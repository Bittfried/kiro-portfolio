"use client";

import { useState } from "react";
import NeuralBackground from "@/components/NeuralBackground";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Stack from "@/components/Stack";
import Training from "@/components/Training";
import About from "@/components/About";
import ScrollTop from "@/components/ScrollTop";
import EmailModal from "@/components/EmailModal";

export default function Home() {
  const [emailOpen, setEmailOpen] = useState(false);

  return (
    <>
      <NeuralBackground />

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header />

      <main id="main">
        <Hero onOpenEmail={() => setEmailOpen(true)} />
        <Projects />
        <Achievements />
        <Stack />
        <Training />
        <About />
      </main>

      <ScrollTop />
      <EmailModal open={emailOpen} onClose={() => setEmailOpen(false)} />
    </>
  );
}
