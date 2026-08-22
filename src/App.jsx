import React from 'react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Projects from './components/Projects';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="portfolio-root">
      {/* Editorial Texture Overlay */}
      <div className="noise-overlay" />

      {/* Floating Custom Cursor */}
      <CustomCursor />

      {/* Main Navigation */}
      <Navbar />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Creative Statement Intro */}
        <Intro />

        {/* Selected Projects Showcase */}
        <Projects />

        {/* About Editorial Section */}
        <About />

        {/* Experience Timeline */}
        <Experience />

        {/* Animated Skills Marquee */}
        <Skills />

        {/* Services & Capabilities */}
        <Services />

        {/* Contact CTA */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
