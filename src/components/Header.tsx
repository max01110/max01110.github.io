import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/content';
import { useEasterEggs } from '../easter-eggs/EasterEggs';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (v: boolean) => void;
}

type NavLink = { name: string; href: string; external?: boolean };

export default function Header({ darkMode, setDarkMode }: HeaderProps) {
  const { trigger } = useEasterEggs();
  const links: NavLink[] = [
    { name: 'about', href: '#about' },
    { name: 'education', href: '#education' },
    { name: 'publications', href: '#publications' },
    { name: 'projects', href: '#projects' },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-paper/80 dark:bg-charcoal-950/80 border-b border-stone-200/60 dark:border-stone-800/60">
      <div className="max-w-content mx-auto px-6 py-3.5">
        <nav className="flex items-center justify-between">
          <span className="font-mono text-sm text-stone-900 dark:text-stone-100">
            <span className="text-accent-500">~</span>
            <span className="text-stone-500 dark:text-stone-600">/</span>
            <span className="text-stone-800 dark:text-stone-200">
              {personalInfo.name.toLowerCase().replace(' ', '-')}
            </span>
            {/* Easter egg: the blinking terminal cursor launches Snake */}
            <motion.span
              className="text-accent-500 ml-0.5 cursor-pointer hover:text-amber-500 transition-colors"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'steps(2)' }}
              onClick={() => trigger('snake')}
            >
              _
            </motion.span>
          </span>

          <div className="flex items-center gap-5">
            {links.map((l) => (
              <a
                key={l.name}
                href={l.href}
                target={l.external ? '_blank' : undefined}
                rel={l.external ? 'noopener noreferrer' : undefined}
                className="nav-link hidden sm:block"
              >
                {l.name}
              </a>
            ))}

            <motion.button
              onClick={() => setDarkMode(!darkMode)}
              className="p-1.5 rounded-lg text-stone-500 hover:text-accent-500 dark:hover:text-accent-400 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
              aria-label="Toggle dark mode"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9, rotate: 20 }}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </motion.button>
          </div>
        </nav>
      </div>
    </header>
  );
}
