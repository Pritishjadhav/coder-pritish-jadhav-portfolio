import React, { useEffect, Suspense, lazy } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import FloatingButtons from './components/FloatingButtons/FloatingButtons';
import { VirtualMouseProvider } from './components/VirtualTrackpad/VirtualMouseContext';

import './App.css';

const About = lazy(() => import('./components/About/About'));
const Experience = lazy(() => import('./components/Experience/Experience'));
const Education = lazy(() => import('./components/Education/Education'));
const Skills = lazy(() => import('./components/Skills/Skills'));
const Contact = lazy(() => import('./components/Contact/Contact'));
const Footer = lazy(() => import('./components/Footer/Footer'));
const VirtualTrackpad = lazy(() => import('./components/VirtualTrackpad/VirtualTrackpad'));

const SectionFallback = ({ id }) => (
  <section id={id} style={{ minHeight: '100vh', background: '#050508' }} aria-hidden="true" />
);

function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';

    // Preload below-the-fold chunks on first scroll or pointer interaction
    let warmed = false;
    const warmChunks = () => {
      if (warmed) return;
      warmed = true;
      import('./components/About/About');
      import('./components/Experience/Experience');
      import('./components/Education/Education');
      import('./components/Skills/Skills');
      import('./components/Contact/Contact');
      import('./components/Footer/Footer');
    };

    window.addEventListener('scroll', warmChunks, { passive: true, once: true });
    window.addEventListener('pointerdown', warmChunks, { passive: true, once: true });
    return () => {
      window.removeEventListener('scroll', warmChunks);
      window.removeEventListener('pointerdown', warmChunks);
    };
  }, []);

  return (
    <VirtualMouseProvider>
      <div className="App">
        <Navbar />
        <main>
          <Hero />
          <Suspense fallback={<SectionFallback id="about" />}>
            <About />
          </Suspense>
          <Suspense fallback={<SectionFallback id="experience" />}>
            <Experience />
          </Suspense>
          <Suspense fallback={<SectionFallback id="education" />}>
            <Education />
          </Suspense>
          <Suspense fallback={<SectionFallback id="skills" />}>
            <Skills />
          </Suspense>
          <Suspense fallback={<SectionFallback id="contact" />}>
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={<footer style={{ minHeight: '420px', background: '#050505' }} aria-hidden="true" />}>
          <Footer />
        </Suspense>
        <FloatingButtons />
        <Suspense fallback={null}>
          <VirtualTrackpad />
        </Suspense>
      </div>
    </VirtualMouseProvider>
  );
}

export default App;
