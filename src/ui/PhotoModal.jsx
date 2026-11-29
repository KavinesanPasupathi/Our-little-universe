import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import content, { itemInfo } from '../config/content';
import { useStory } from '../store/useStory';
import { sfx } from '../audio/audioManager';

export default function PhotoModal() {
  const active = useStory((s) => s.active), setActive = useStory((s) => s.setActive);
  const g = active && content.galleries[active.g], item = g && g.items[active.i], info = itemInfo(g, item);
  const move = (d) => { const n = active.i + d; if (n >= 0 && n < g.items.length) { sfx.pop(); setActive({ g: active.g, i: n }); } };
  return (
    <AnimatePresence>
      {active && (
        <motion.div className="modal" key="modal" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }} transition={{ delay: 0.7, duration: 0.5 }} role="dialog" aria-label="Memory">
          <button className="icon-btn close" onClick={() => setActive(null)} aria-label="Close and return to the gallery"><X /></button>
          <p className="m-title">{info.title}</p>
          <p className="m-text">{info.message}</p>
          <div className="m-nav">
            <button className="icon-btn" onClick={() => move(-1)} disabled={active.i === 0} aria-label="Previous"><ChevronLeft /></button>
            <button className="btn ghost small" onClick={() => setActive(null)}>Back to the gallery</button>
            <button className="icon-btn" onClick={() => move(1)} disabled={active.i === g.items.length - 1} aria-label="Next"><ChevronRight /></button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
