
import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import OceanDivider from './components/OceanDivider';

import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Research from './sections/Research';
import Contact from './sections/Contact';

import './App.css';
import './styles/sculpture.css';

function App() {
  return (
    <>

      <AnimatedBackground />

      <Navbar />

      <main className="main-container">

        <Hero />

        <OceanDivider />

        <About />

        <OceanDivider />

        <Skills />

        <OceanDivider />

        <Projects />

        <OceanDivider />

        <Research />

        <OceanDivider />

        <Contact />

      </main>

      <footer className="footer">

        <div className="footer-content">

          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} HS Tejaswini.
            All rights reserved.
          </p>

          <p className="footer-credit">
            Designed & Developed by HS Tejaswini
          </p>

        </div>

      </footer>

    </>
  );
}

export default App;
