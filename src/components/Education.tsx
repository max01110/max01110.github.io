import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { education } from '../data/content';

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="education" className="py-10 border-t border-stone-200 dark:border-stone-800/60" ref={ref}>
      <motion.h2
        initial={{ opacity: 0, x: -15 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="section-title"
      >
        Education
      </motion.h2>

      <div className="divide-y divide-stone-100 dark:divide-stone-800/60">
        {education.map((entry, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.1 + idx * 0.1 }}
            className="py-5 flex gap-5"
          >
            {entry.logo && (
              <img
                src={entry.logo}
                alt={`${entry.university} crest`}
                className="hidden sm:block flex-shrink-0 h-16 w-auto mt-0.5 dark:invert dark:hue-rotate-180"
              />
            )}

            <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-stone-900 dark:text-white text-lg leading-snug">
                  {entry.degree}
                </h3>

                <p className="text-base text-stone-700 dark:text-stone-300 font-medium mt-0.5">
                  {entry.specialization}
                </p>

                {entry.minor && (
                  <p className="text-sm text-stone-600 dark:text-stone-400 mt-0.5">
                    Minor in {entry.minor}
                  </p>
                )}

                {entry.supervisor && (
                  <p className="text-sm text-stone-600 dark:text-stone-400 mt-1.5">
                    Supervised by{' '}
                    {entry.supervisorUrl ? (
                      <a href={entry.supervisorUrl} target="_blank" rel="noopener noreferrer">
                        {entry.supervisor}
                      </a>
                    ) : (
                      entry.supervisor
                    )}
                  </p>
                )}

                {entry.lab && (
                  <p className="text-sm text-stone-600 dark:text-stone-400 mt-0.5">
                    {entry.labUrl ? (
                      <a href={entry.labUrl} target="_blank" rel="noopener noreferrer">
                        {entry.lab}
                      </a>
                    ) : (
                      entry.lab
                    )}
                  </p>
                )}


                <p className="text-sm text-stone-500 dark:text-stone-500 mt-2 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                  {entry.university}
                  {entry.department && <span className="text-stone-400 dark:text-stone-600">/</span>}
                  {entry.department && <span>{entry.department}</span>}
                  <span className="text-stone-400 dark:text-stone-600">·</span>
                  {entry.location}
                </p>
              </div>

              <div className="flex-shrink-0">
                <span className="font-mono text-xs text-stone-500 dark:text-stone-500">
                  {entry.period}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
