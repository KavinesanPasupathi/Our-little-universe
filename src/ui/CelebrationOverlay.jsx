import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import content from '../config/content';
import { useStory } from '../store/useStory';

export default function CelebrationOverlay() {
  const phase = useStory((s) => s.phase), go = useStory((s) => s.go);
  const [step, setStep] = useState(-1); // 0..2 = lines, 3 = replay button
  const C = content.celebration;
  useEffect(() => {
    if (phase !== 'celebration') { setStep(-1); return; }
    const t = [4500, 10000, 14500, 18500].map((ms, i) => setTimeout(() => setStep(i), ms));
    return () => t.forEach(clearTimeout);
  }, [phase]);
  if (phase !== 'celebration') return null;
  return (
    <div className="celebration">
      <motion.h2 className="c-title" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2, duration: 1.6 }}>{C.title}</motion.h2>
      <div className="c-lines">
        <AnimatePresence mode="wait">
          {step >= 0 && step <= 2 && <motion.p key={step} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.7 } }} transition={{ duration: 1.2 }}>{C.lines[step]}</motion.p>}
        </AnimatePresence>
      </div>
      {step >= 3 && <motion.button className="btn primary" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => go('entrance')}>{C.replay}</motion.button>}
    </div>
  );
}
