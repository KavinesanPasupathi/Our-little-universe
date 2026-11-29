import { useStory } from '../store/useStory';
export default function Fade() { const f = useStory((s) => s.fading); return <div className={'fade' + (f ? ' on' : '')} aria-hidden="true" />; }
