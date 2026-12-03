import { useState, useEffect } from 'react';
import Header from './components/Header';
import About from './components/About';
import Education from './components/Education';
import Publications from './components/Publications';
import Projects from './components/Projects';
import Footer from './components/Footer';
import AnimatedBackground from './components/AnimatedBackground';
import { EasterEggProvider } from './easter-eggs/EasterEggs';

const darkQuery = '(prefers-color-scheme: dark)';

function App() {
  // Start from the visitor's browser/OS colour scheme
  const [darkMode, setDarkMode] = useState(() => window.matchMedia(darkQuery).matches);

  // Follow the system setting if it changes while the page is open
  useEffect(() => {
    const mq = window.matchMedia(darkQuery);
    const onChange = (e: MediaQueryListEvent) => setDarkMode(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', darkMode);
    root.style.colorScheme = darkMode ? 'dark' : 'light';
  }, [darkMode]);

  return (
    <EasterEggProvider>
      <div className="min-h-screen relative overflow-x-hidden">
        <AnimatedBackground />
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />

        <main className="max-w-content mx-auto px-6 py-8 relative z-10">
          <About />
          <Education />
          <Publications />
          <Projects />
        </main>

        <Footer />
      </div>
    </EasterEggProvider>
  );
}

export default App;
