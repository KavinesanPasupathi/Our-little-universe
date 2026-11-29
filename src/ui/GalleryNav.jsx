import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import content from '../config/content';
import { useStory } from '../store/useStory';
import { sfx } from '../audio/audioManager';

export function changeGallery(i) {
  const s = useStory.getState(); if (i < 0 || i >= content.galleries.length || s.active) return;
  sfx.chime(); s.setGallery(i);
}
export default function GalleryNav() {
  const phase = useStory((s) => s.phase), gi = useStory((s) => s.galleryIndex), active = useStory((s) => s.active), go = useStory((s) => s.go);
  const last = gi === content.galleries.length - 1;
  return (
    <AnimatePresence>
      {phase === 'museum' && !active && (
        <motion.div className="gnav" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.3 }}>
          <p className="gtitle" key={gi}>{content.galleries[gi].title}</p>
          <p className="hint">{content.galleries[gi].type === 'reasons' ? 'Tap a card to read it up close' : 'Tap a picture to look closer'} · swipe to walk on</p>
          <div className="gnav-row">
            <button className="icon-btn" onClick={() => changeGallery(gi - 1)} disabled={gi === 0} aria-label="Previous gallery"><ChevronLeft /></button>
            <div className="dots">{content.galleries.map((_, i) => <button key={i} className={i === gi ? 'on' : ''} onClick={() => changeGallery(i)} aria-label={`Gallery ${i + 1}`} />)}</div>
            {last ? <button className="btn primary small" onClick={() => go('corridor')}>Continue ❤️</button>
              : <button className="icon-btn" onClick={() => changeGallery(gi + 1)} aria-label="Next gallery"><ChevronRight /></button>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
