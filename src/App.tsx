import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BentoGrid } from './components/BentoGrid';
import { Contact } from './components/Contact';
import { About } from './components/About';

function App() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased selection:bg-accent/30 selection:text-white">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-20 space-y-24">
        <Hero />
        <About />
        <BentoGrid />
        <Contact />
      </div>

      <footer className="py-10 text-center text-sm text-foreground/40 border-t border-white/5">
        &copy; {new Date().getFullYear()} Portfolio. Built with React & Framer Motion.
      </footer>
    </main>
  );
}

export default App;
