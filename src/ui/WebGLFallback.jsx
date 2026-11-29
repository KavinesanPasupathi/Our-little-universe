import { useState } from 'react';
import content, { assetUrl, itemInfo } from '../config/content';
import YesNo from './YesNo';
// A simple, pretty 2D version of the whole story for devices without WebGL.
export default function WebGLFallback() {
  const [yes, setYes] = useState(false); const C = content.celebration;
  return (
    <div className="fallback">
      <header><h1>Welcome to Our Little Universe ❤️</h1><p>A little world I created just for you.</p><p className="her-name">{content.herName}</p></header>
      {content.galleries.map((g, gi) => (
        <section key={gi}>
          <h2>{g.title}</h2>
          {g.items.map((it, i) => { const info = itemInfo(g, it); return (
            <figure key={i}>
              {(g.type === 'photos' || (g.type === 'dreams' && it.src)) && <img src={assetUrl(it.src)} alt={info.title} loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none'; }} />}
              <figcaption><b>{info.title}</b><br />{info.message}</figcaption>
            </figure>); })}
        </section>
      ))}
      <section className="fb-end">
        {content.corridorMessages.map((m, i) => <p key={i} className="p-line">{m}</p>)}
        {!yes ? (<><h2>{content.proposal.question}</h2><YesNo onYes={() => setYes(true)} /></>) : (<><h2 className="c-title">{C.title}</h2>{C.lines.map((l, i) => <p key={i} className="p-line">{l}</p>)}<button className="btn primary" onClick={() => { setYes(false); window.scrollTo(0, 0); }}>{C.replay}</button></>)}
      </section>
    </div>
  );
}
