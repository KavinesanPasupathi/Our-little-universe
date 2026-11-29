import { AnimatePresence, motion } from 'framer-motion';
import content from '../config/content';
import { useStory } from '../store/useStory';
export default function CorridorText() {
  const phase = useStory((s) => s.phase), step = useStory((s) => s.corridorStep);
  return (
    <div className="corridor-text" aria-live="polite">
      <AnimatePresence mode="wait">
        {phase === 'corridor' && step >= 0 && (
          <motion.p key={step} initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -10, transition: { duration: 0.6 } }} transition={{ duration: 1.2 }}>
            {content.corridorMessages[step]}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
