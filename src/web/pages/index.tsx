import { useEffect } from "react";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { HowItWorks } from "../components/HowItWorks";
import { Approach } from "../components/Approach";
import { Areas } from "../components/Areas";
import { LatestArticles } from "../components/LatestArticles";
import { FAQ } from "../components/FAQ";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";
import { homeMeta } from "../lib/pages";
import { usePageMeta } from "../lib/seo";

export default function Index() {
  usePageMeta(homeMeta);
  // Coming from another page with a link like "/#contato": scroll once the sections exist.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView(), 50);
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <HowItWorks />
      <Approach />
      <Areas />
      <LatestArticles />
      <FAQ />
      <Contact />
      <Footer />
    </>
  );
}
