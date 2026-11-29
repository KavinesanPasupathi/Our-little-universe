import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import content from '../config/content';
import { useStory } from '../store/useStory';
import { sfx } from '../audio/audioManager';
import YesNo from './YesNo';

export default function ProposalOverlay() {
  const phase = useStory((s) => s.phase), go = useStory((s) => s.go);
  const [step, setStep] = useState(-1); // 0 intro, 1 saving, 2 (pause), 3 question
  useEffect(() => {
    if (phase !== 'proposal') { setStep(-1); return; }
    const t = [setTimeout(() => setStep(0), 1500), setTimeout(() => setStep(1), 6800), setTimeout(() => setStep(2), 11200), setTimeout(() => setStep(3), 13000)];
    return () => t.forEach(clearTimeout);
  }, [phase]);
  const P = content.proposal;
  return (
    <div className="proposal">
      <AnimatePresence mode="wait">
        {phase === 'proposal' && (step === 0 || step === 1) && (
          <motion.p key={step} className="p-line" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.8 } }} transition={{ duration: 1.4 }}>
            {step === 0 ? P.intro : P.saving}
          </motion.p>
        )}
        {phase === 'proposal' && step === 3 && (
          <motion.div key="q" className="p-q" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4 }}>
            <h2>{P.question}</h2>
            <YesNo onYes={() => { sfx.celebrate(); go('celebration', 1000); }} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
