import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Showcase from "@/components/Showcase";
import Download from "@/components/Download";
import OpenSource from "@/components/OpenSource";
import Roadmap from "@/components/Roadmap";
import Faq from "@/components/Faq";
import Keyboard from "@/components/Keyboard";
import WhatsNew from "@/components/WhatsNew";
import Footer from "@/components/Footer";
import { FaqJsonLd } from "@/components/JsonLd";

export default function Home() {
  return (
    <>
      <FaqJsonLd />
      <Nav />
      <main className="flex-1">
        <Hero />
        <Features />
        <Showcase />
        <Keyboard />
        <WhatsNew />
        <Download />
        <OpenSource />
        <Roadmap />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
