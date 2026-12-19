import Header from './components/Header';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import About from './components/sections/About';
import Projects from './components/sections/Projects';
import Resume from './components/sections/Resume';
import Contact from './components/sections/Contact';
import useReveal from './hooks/useReveal';
import useInPageLinks from './hooks/useInPageLinks';

export default function App() {
  useReveal();
  useInPageLinks();

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <About />
        <Projects />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
