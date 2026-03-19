import React from 'react';
import Header from './components/Header';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Objectives from './sections/Objectives';

import Speakers from './sections/Speakers';
import Gallery from './sections/Gallery';
import Impact from './sections/Impact';
import Registration from './sections/Registration';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import SmoothScroll from './components/SmoothScroll';

function App() {
  return (
    <SmoothScroll>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Hero />
          <About />
          <Experience />
          <Objectives />

          <Speakers />
          <Gallery />
          <Impact />
          <Registration />
          <Contact />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}

export default App;
