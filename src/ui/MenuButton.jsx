import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useStory } from '../store/useStory';
// Always-available escape hatch: restart, or jump ahead. She can never get stuck.
export default function MenuButton() {
  const phase = useStory((s) => s.phase), go = useStory((s) => s.go); const [open, setOpen] = useState(false);
  if (phase === 'loading') return null;
  const pick = (p) => { setOpen(false); if (p !== phase) go(p); };
  return (
    <>
      <button className="icon-btn corner left" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      {open && (
        <div className="menu" role="menu">
          <button role="menuitem" onClick={() => pick('entrance')}>↺ Start the story again</button>
          <button role="menuitem" onClick={() => pick('museum')}>Visit the museum</button>
          <button role="menuitem" onClick={() => pick('proposal')}>Skip to the proposal room</button>
        </div>
      )}
    </>
  );
}
