import { useState } from 'react';
import { motion } from 'framer-motion';
import content from '../config/content';
import { useStory } from '../store/useStory';
import { sfx } from '../audio/audioManager';

// The playful YES / NO. Each NO makes YES bigger and NO smaller & wobbly, but NO always stays tappable.
export default function YesNo({ onYes }) {
  const n = useStory((s) => s.noCount), bump = useStory((s) => s.bumpNo);
  const [off, setOff] = useState({ x: 0, y: 0 });
  const msgs = content.proposal.noMessages;
  const yes = Math.min(1 + n * 0.28, 2.2), no = Math.max(1 - n * 0.07, 0.62);
  const onNo = () => { sfx.pop(); bump(); const r = n >= 1 ? 1 : 0.3; setOff({ x: (Math.random() - 0.5) * 80 * r, y: (Math.random() - 0.5) * 36 * r }); };
  return (
    <div className="yesno">
      <div className="no-msg" aria-live="polite">{n > 0 && <motion.p key={n} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>{msgs[(n - 1) % msgs.length]}</motion.p>}</div>
      <div className="yn-row" style={{ gap: 18 + (yes - 1) * 46 }}>
        <motion.button className="btn yes" animate={{ scale: yes }} whileTap={{ scale: yes * 0.95 }} onClick={onYes}>YES ❤️</motion.button>
        <motion.button className="btn no" animate={{ scale: no, x: off.x, y: off.y }} transition={{ type: 'spring', stiffness: 260, damping: 14 }} onClick={onNo}>NO 🙈</motion.button>
      </div>
    </div>
  );
}
