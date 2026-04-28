import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Program from './components/Program';
import Levels from './components/Levels';
import HowItWorks from './components/HowItWorks';
import EduControl from './components/EduControl';
import Benefits from './components/Benefits';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Program />
      <Levels />
      <HowItWorks />
      <EduControl />
      <Benefits />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
