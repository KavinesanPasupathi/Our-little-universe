import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { audio } from '../audio/audioManager';
import { useStory } from '../store/useStory';
export default function MusicToggle() {
  const phase = useStory((s) => s.phase); const [on, setOn] = useState(audio.isEnabled());
  if (phase === 'loading') return null;
  const flip = () => { audio.setEnabled(!on); setOn(!on); };
  return <button className="icon-btn corner right" onClick={flip} aria-label={on ? 'Turn sound off' : 'Turn sound on'} aria-pressed={on}>{on ? <Volume2 /> : <VolumeX />}</button>;
}
