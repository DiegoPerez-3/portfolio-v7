import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Character from './Character';
import Monogram from './Monogram';
import SplitText from './reactbits/SplitText';
import Magnet from './reactbits/Magnet';
import AnimatedContent from './reactbits/AnimatedContent';
import { useMotionPreference } from './reactbits/useMotionPreference';

const variants = [
  { id: 'mandarina', number: '01', name: 'Mandarina', note: 'Cálido, curioso, con carácter.', color: '#f7773b' },
  { id: 'orbita', number: '02', name: 'Órbita', note: 'Un pequeño universo de ideas.', color: '#b7a1e6' },
  { id: 'playground', number: '03', name: 'Playground', note: 'Color afuera. Ideas adentro.', color: '#3554dc' },
] as const;
type Variant = typeof variants[number]['id'];
const links = { github: 'https://github.com/DiegoPerez-3', linkedin: 'https://www.linkedin.com/in/diego-javier-perez-84575a350/' };

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="arrow"><path d={diagonal ? 'M6 18 18 6M6 6h12v12' : 'M4 12h16m-6-6 6 6-6 6'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function Spark({ className = '' }: { className?: string }) {
  return <svg className={`spark ${className}`} viewBox="0 0 100 100" aria-hidden="true"><path d="m50 0 10 31 25-16-16 25 31 10-31 10 16 25-25-16-10 31-10-31-25 16 16-25L0 50l31-10L15 15l25 16Z" fill="currentColor" /></svg>;
}

function ContactButton({ children = 'Hablemos', secondary = false, paused = false }: { children?: string; secondary?: boolean; paused?: boolean }) {
  return <Magnet disabled={paused} maxOffset={7} magnetStrength={4} padding={26} wrapperClassName="cta-magnet"><a href={secondary ? links.github : links.linkedin} target="_blank" rel="noreferrer" className={`cta ${secondary ? 'cta-secondary' : ''}`}>{children}<Arrow diagonal /></a></Magnet>;
}

function Header({ paused }: { paused: boolean }) {
  return <header className="site-header"><a className="wordmark" href="#hero" aria-label="Diego Pérez, inicio"><Monogram /><span className="wordmark-name">Diego Pérez</span></a><nav aria-label="Enlaces de Diego"><a href={links.github} target="_blank" rel="noreferrer">Mi trabajo <Arrow diagonal /></a><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a></nav><ContactButton paused={paused} /></header>;
}

function Availability() {
  return <span className="availability"><i aria-hidden="true" />Disponible para nuevos proyectos</span>;
}

function Mandarina({ paused }: { paused: boolean }) {
  return <div className="mandarina-main">
    <div className="mandarina-copy">
      <AnimatedContent trigger="mount" disabled={paused} distance={20}><p className="eyebrow"><span className="tiny-sun" aria-hidden="true">✳</span> DESARROLLADOR & CREADOR DIGITAL</p></AnimatedContent>
      <h1><SplitText text="Ideas con" tag="span" textAlign="left" effect="wave" hoverEffect="wave" trigger="load" duration={.85} delay={35} disabled={paused} /><span className="headline-accent"><SplitText text="carácter." tag="span" textAlign="left" effect="wave" hoverEffect="wave" trigger="load" duration={.85} delay={35} disabled={paused} /><svg viewBox="0 0 480 25" aria-hidden="true"><path d="M4 16C95 2 295-1 474 12M35 23C169 12 339 12 433 19" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" /></svg></span></h1>
      <AnimatedContent trigger="mount" disabled={paused} delay={.25} distance={24}>
        <p className="intro">Soy <strong>Diego Pérez.</strong> Conecto diseño y desarrollo para transformar buenas ideas en productos que se sienten bien.</p>
        <div className="actions"><ContactButton paused={paused}>Démosle forma</ContactButton><a className="text-link" href={links.github} target="_blank" rel="noreferrer">Explorar mi trabajo <Arrow /></a></div>
        <Availability />
      </AnimatedContent>
    </div>
    <div className="portrait-scene mandarina-scene">
      <div className="orange-blob" aria-hidden="true" />
      <div className="orbit-outline" aria-hidden="true" />
      <Spark className="mandarina-spark drift" />
      <AnimatedContent className="portrait-wrap" trigger="mount" disabled={paused} distance={35} duration={1.1}><Character paused={paused} /></AnimatedContent>
      <div className="code-sticker floaty" aria-hidden="true"><span>&lt;/&gt;</span><small>hecho con curiosidad</small></div>
      <div className="handwritten hello-note" aria-hidden="true">¡Ese de ahí soy yo!<svg viewBox="0 0 100 80"><path d="M85 5C20 1 80 67 12 62m0 0 14-10M12 62l16 9" /></svg></div>
      <span className="portrait-caption">UN POCO DE CÓDIGO. MUCHO DE MÍ.</span>
    </div>
  </div>;
}

function Orbita({ paused }: { paused: boolean }) {
  return <div className="orbita-main">
    <h1 className="orbit-name"><SplitText text="DIEGO PÉREZ" tag="span" textAlign="center" effect="pop" hoverEffect="lift" trigger="load" duration={.95} delay={40} disabled={paused} /></h1>
    <div className="orbit-copy"><AnimatedContent trigger="mount" disabled={paused} delay={.35} distance={22}><span className="small-tag">FULL STACK, FULL CURIOSIDAD</span><h2>Las buenas ideas <br />merecen existir<span>.</span></h2><p>Yo las ayudo a dar el salto. <br />Del primer boceto al último clic.</p><a href={links.github} className="text-link" target="_blank" rel="noreferrer">Mirá lo que construyo <Arrow diagonal /></a></AnimatedContent></div>
    <div className="portrait-scene orbita-scene"><div className="mint-planet" aria-hidden="true" /><div className="planet-ring" aria-hidden="true" /><AnimatedContent className="portrait-wrap" trigger="mount" disabled={paused} distance={40} duration={1.1}><Character paused={paused} /></AnimatedContent><span className="hello-bubble floaty" aria-hidden="true">hola, mundo<span>✹</span></span><Spark className="orbit-spark drift" /><span className="little-orbit-dot" aria-hidden="true" /></div>
    <div className="orbit-side"><AnimatedContent trigger="mount" disabled={paused} delay={.45} distance={22}><div className="orbit-badge" aria-hidden="true"><Spark /><span>IDEAS EN<br />MOVIMIENTO</span></div><p>De Argentina<br />a donde nos lleve<br /><strong>tu próxima idea.</strong></p><ContactButton paused={paused}>Creemos algo</ContactButton><Availability /></AnimatedContent></div>
  </div>;
}

function Playground({ paused }: { paused: boolean }) {
  return <div className="playground-main">
    <div className="portrait-scene playground-scene"><div className="coral-shape" aria-hidden="true" /><svg className="scribble" viewBox="0 0 500 550" fill="none" aria-hidden="true"><path d="M40 400C-30 60 420-30 458 174c42 222-126 399-298 333-107-41-178-320 15-391" stroke="currentColor" strokeWidth="2" /></svg><AnimatedContent className="portrait-wrap" trigger="mount" disabled={paused} distance={40} duration={1.1}><Character paused={paused} /></AnimatedContent><span className="name-sticker floaty">Hola, soy <strong>Diego.</strong><span aria-hidden="true">↗</span></span><Spark className="play-spark drift" /><span className="play-caption">CURIOSO POR NATURALEZA.</span></div>
    <div className="playground-copy"><AnimatedContent trigger="mount" disabled={paused} distance={20}><p className="eyebrow">CÓDIGO + DISEÑO + UN POCO DE MAGIA</p></AnimatedContent><h1><SplitText text="Lo imagino." tag="span" textAlign="left" effect="skew" hoverEffect="wave" trigger="load" duration={.8} delay={30} disabled={paused} /><span className="play-line"><SplitText text="Lo construyo." tag="span" textAlign="left" effect="skew" hoverEffect="wave" trigger="load" duration={.8} delay={30} disabled={paused} /></span><SplitText text="Lo hago vivir." tag="span" textAlign="left" effect="skew" hoverEffect="wave" trigger="load" duration={.8} delay={30} disabled={paused} /></h1><AnimatedContent trigger="mount" disabled={paused} distance={20} delay={.25}><p className="intro">Soy Diego Pérez, desarrollador full stack.<br />Hago productos digitales con cabeza,<br className="desktop-break" /> corazón y personalidad.</p><div className="actions"><ContactButton paused={paused}>Hagamos algo bueno</ContactButton><a href={links.github} className="round-link" aria-label="Ver proyectos en GitHub" target="_blank" rel="noreferrer"><Arrow diagonal /></a></div><Availability /></AnimatedContent></div>
  </div>;
}

export default function HeroLab() {
  const [active, setActive] = useState<Variant>('mandarina');
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const reduceMotion = useMotionPreference();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = variants.find(variant => variant.id === active)!;
  const still = paused || reduceMotion || hidden;

  useEffect(() => {
    const fromURL = () => { const value = new URL(window.location.href).searchParams.get('v'); if (variants.some(v => v.id === value)) setActive(value as Variant); else setActive('mandarina'); };
    const onVisibility = () => setHidden(document.hidden);
    fromURL(); onVisibility();
    window.addEventListener('popstate', fromURL);
    document.addEventListener('visibilitychange', onVisibility);
    return () => { window.removeEventListener('popstate', fromURL); document.removeEventListener('visibilitychange', onVisibility); };
  }, []);

  function selectVariant(id: Variant) {
    if (id === active) return;
    setActive(id);
    const url = new URL(window.location.href); url.searchParams.set('v', id); window.history.pushState({}, '', url);
  }

  return <div className={`hero-lab ${still ? 'motion-paused' : ''}`} style={{ '--variant-swatch': current.color } as CSSProperties}>
    <a href="#hero" className="skip-link">Saltar al hero</a>
    <div className="concept-bar"><div className="lab-label"><span className="lab-dot" />Diego<span className="lab-slash">/</span><span>Hero explorations</span></div><div className="variant-tabs" role="tablist" aria-label="Elegí una variante del hero">{variants.map((variant, index) => <button key={variant.id} ref={el => { tabRefs.current[index] = el; }} id={`tab-${variant.id}`} role="tab" aria-selected={active === variant.id} aria-controls="hero" tabIndex={active === variant.id ? 0 : -1} onClick={() => selectVariant(variant.id)} onKeyDown={event => { let next = index; if (event.key === 'ArrowRight') next = (index + 1) % 3; else if (event.key === 'ArrowLeft') next = (index + 2) % 3; else if (event.key === 'Home') next = 0; else if (event.key === 'End') next = 2; else return; event.preventDefault(); selectVariant(variants[next].id); tabRefs.current[next]?.focus(); }}><span className="tab-number">{variant.number}</span>{variant.name}</button>)}</div><button className="motion-toggle" onClick={() => setPaused(!paused)} aria-pressed={still} disabled={reduceMotion} aria-label={reduceMotion ? 'Movimiento reducido' : paused ? 'Activar animaciones' : 'Pausar animaciones'}><span aria-hidden="true">{still ? '▷' : 'Ⅱ'}</span><span>{reduceMotion ? 'Movimiento reducido' : paused ? 'Activar movimiento' : 'Pausar movimiento'}</span></button></div>
    <main><section id="hero" role="tabpanel" aria-labelledby={`tab-${active}`} tabIndex={0} className={`hero hero-${active}`} data-still={still ? 'true' : 'false'} key={active}>
      <Header paused={still} />
      {active === 'mandarina' ? <Mandarina paused={still} /> : active === 'orbita' ? <Orbita paused={still} /> : <Playground paused={still} />}
      <footer className="hero-footer"><span>ARGENTINA <span aria-hidden="true">↗</span> EL MUNDO</span><span className="footer-note">{current.note}</span><span className="pointer-hint"><span className="hint-eye" aria-hidden="true">◉</span> Mové el cursor. Te sigo.</span><span className="mobile-hint">DISEÑO + DESARROLLO</span></footer>
    </section></main>
    <p className="lab-caption">Tres formas de empezar una historia. <span>El mismo Diego en todas.</span><a href="https://reactbits.dev/" target="_blank" rel="noreferrer">Movimiento con React Bits <Arrow diagonal /></a></p>
  </div>;
}





