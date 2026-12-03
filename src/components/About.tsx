import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Github, Linkedin, Mail, GraduationCap } from 'lucide-react';
import { personalInfo, bio } from '../data/content';
import { useEasterEggs } from '../easter-eggs/EasterEggs';

// Turns the bio string into paragraphs, converting [text](url) into links.
function parseBio(text: string) {
  return text.split('\n\n').map((paragraph, pi) => {
    const parts = paragraph.split(/(\[.*?\]\(.*?\))/g);
    return (
      <p key={pi} className="text-stone-600 dark:text-stone-400 leading-relaxed mb-4 last:mb-0">
        {parts.map((part, i) => {
          const match = part.match(/\[(.*?)\]\((.*?)\)/);
          if (match) {
            return (
              <a key={i} href={match[2]} target="_blank" rel="noopener noreferrer">
                {match[1]}
              </a>
            );
          }
          return part;
        })}
      </p>
    );
  });
}

// Easter egg: the first "x" in the name launches Rocket Jump
function SecretName({ name, onSecret }: { name: string; onSecret: () => void }) {
  const i = name.indexOf('x');
  if (i === -1) return <>{name}</>;
  return (
    <>
      {name.slice(0, i)}
      <span
        onClick={onSecret}
        className="cursor-pointer transition-colors duration-300 hover:text-accent-500"
      >
        {name[i]}
      </span>
      {name.slice(i + 1)}
    </>
  );
}

const socialLinks = [
  { href: `mailto:${personalInfo.email}`, icon: Mail, label: 'Email' },
  { href: personalInfo.github, icon: Github, label: 'GitHub' },
  { href: personalInfo.linkedin, icon: Linkedin, label: 'LinkedIn' },
  { href: personalInfo.googleScholar, icon: GraduationCap, label: 'Google Scholar' },
].filter((link) => link.href);

export default function About() {
  const { trigger } = useEasterEggs();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="pt-16 pb-12" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="flex flex-col md:flex-row gap-10 items-start"
      >
        <motion.img
          src="/images/profile.jpg"
          alt={personalInfo.name}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex-shrink-0 mx-auto md:mx-0 w-48 h-48 rounded-full object-cover border-2 border-stone-200 dark:border-stone-700 shadow-xl"
        />

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="flex-1 min-w-0"
        >
          <h1 className="text-3xl font-bold tracking-tight text-stone-900 dark:text-white mb-5">
            <SecretName name={personalInfo.name} onSecret={() => trigger('doodle')} />
          </h1>

          <div className="mb-6 text-[0.95rem]">{parseBio(bio)}</div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="flex items-center gap-3"
          >
            {socialLinks.map(({ href, icon: Icon, label }) => {
              const external = !href.startsWith('mailto:');
              return (
                <motion.a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  title={label}
                  aria-label={label}
                  className="p-2 rounded-lg text-stone-500 hover:text-accent-500 dark:hover:text-accent-400 hover:bg-accent-500/10 transition-all no-underline"
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              );
            })}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
