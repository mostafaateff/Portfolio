import { motion, Variants } from 'framer-motion';
import { useScramble } from '../../hooks/useScramble';
import { useMagnetic } from '../../hooks/useMagnetic';
import { personal } from '../../data';
import './Hero.css';

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: 'circOut' } },
};
const fadeRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  show: { opacity: 1, x: 0, transition: { duration: 1, ease: 'circOut', delay: 0.5 } },
};

function MagBtn({ href, children, primary }: { href: string; children: React.ReactNode; primary?: boolean }) {
  const mag = useMagnetic(0.3);
  return (
    <motion.a href={href} className={primary ? 'btn-primary' : 'btn-outline'}
      ref={mag.ref as any} onMouseMove={mag.onMouseMove as any} onMouseLeave={mag.onMouseLeave}
      whileTap={{ scale: 0.97 }}>
      {children}
    </motion.a>
  );
}

export default function Hero() {
  const firstName = useScramble('Mostafa', 400);
  const lastName  = useScramble('Atef.', 800);

  return (
    <section id="hero" className="hero">
      <div className="hero-grid-bg" />
      <div className="hero-orb" />
      <div className="hero-orb-2" />

      <div className="hero-content">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div className="hero-eyebrow" variants={fadeUp}>
            <span className="eyebrow-dot" />
            {personal.location} — Available for work
          </motion.div>
          <motion.h1 className="hero-name" variants={fadeUp}>
            {firstName}<br />
            <span className="name-last">{lastName}</span>
          </motion.h1>
          <motion.div className="hero-desc-row" variants={fadeUp}>
            <p className="hero-title">Frontend<br />Developer<br />React Specialist</p>
            <p className="hero-desc">
              I craft scalable, performant interfaces with Next.js, TypeScript,
              and modern state management. Clean code. Thoughtful architecture. No shortcuts.
            </p>
          </motion.div>
          <motion.div className="hero-actions" variants={fadeUp}>
            <MagBtn href="#projects" primary>View my work →</MagBtn>
            <MagBtn href="#contact">Let's talk</MagBtn>
          </motion.div>
        </motion.div>

        <motion.div className="hero-stats" variants={fadeRight} initial="hidden" animate="show">
          {personal.stats.map(s => (
            <div key={s.label} className="stat">
              <span className="stat-num">{s.num}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div className="hero-scroll" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1 }}>
        <motion.div className="scroll-line"
          animate={{ scaleY: [0,1,0], y: [0,0,20] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }} />
        <span>scroll</span>
      </motion.div>

      <motion.div className="hero-deco" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 1.4, ease: 'circOut' }}>
        {'{ }'}
      </motion.div>
    </section>
  );
}
