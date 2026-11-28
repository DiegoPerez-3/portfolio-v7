import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Character from './Character';
import Monogram from './Monogram';
import HeroOrbitBand from './HeroOrbitBand';
import ContactSection from './ContactSection';
import SplitText from './reactbits/SplitText';
import AnimatedContent from './reactbits/AnimatedContent';
import Magnet from './reactbits/Magnet';
import ScrollReveal from './reactbits/ScrollReveal';
import ScrollVelocity from './reactbits/ScrollVelocity';
import GlareHover from './reactbits/GlareHover';
import TiltedCard from './reactbits/TiltedCard';
import { useMotionPreference } from './reactbits/useMotionPreference';
import { profile, projects, commercialProjects, capabilities, experience, education, aiWorkflow, type Project } from '../data/portfolio';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger, useGSAP);

const compactQuery = '(max-width: 760px), (pointer: coarse)';
const subscribeCompact = (notify: () => void) => {
  const media = window.matchMedia(compactQuery);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
};
const compactSnapshot = () => window.matchMedia(compactQuery).matches;
const compactServerSnapshot = () => true;

export function Arrow({ diagonal = false, down = false }: { diagonal?: boolean; down?: boolean }) {
  return <svg className="o-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={down ? 'M12 4v16m-6-6 6 6 6-6' : diagonal ? 'M6 18 18 6M6 6h12v12' : 'M4 12h16m-6-6 6 6-6 6'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function Star({ className = '' }: { className?: string }) {
  return <svg className={`o-star ${className}`} viewBox="0 0 100 100" aria-hidden="true"><path d="m50 0 10 31 25-16-16 25 31 10-31 10 16 25-25-16-10 31-10-31-25 16 16-25L0 50l31-10L15 15l25 16Z" fill="currentColor" /></svg>;
}

function AliveText({ text, paused, letters = false }: { text: string; paused: boolean; letters?: boolean }) {
  return <SplitText text={text} tag="span" textAlign="left" splitType={letters ? 'chars' : 'words'} effect="wave" hoverEffect="wave" duration={.65} delay={letters ? 22 : 50} rootMargin="-30px" disabled={paused} />;
}

function Button({ href, children, paused = false, secondary = false, external = false }: { href: string; children: ReactNode; paused?: boolean; secondary?: boolean; external?: boolean }) {
  return <Magnet disabled={paused} padding={26} maxOffset={6} magnetStrength={4} wrapperClassName="o-magnet"><a className={`o-button ${secondary ? 'o-button-light' : ''}`} href={href} {...external ? { target: '_blank', rel: 'noreferrer' } : {}}>{children}<Arrow diagonal={external} /></a></Magnet>;
}

function Navigation({ paused, setPaused, reduced }: { paused: boolean; setPaused: (value: boolean) => void; reduced: boolean }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('inicio');
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const items = [{ id: 'proyectos', label: 'Proyectos' }, { id: 'sobre-mi', label: 'Sobre mí' }, { id: 'contacto', label: 'Contacto' }];

  useEffect(() => {
    const sections = ['inicio', ...items.map(item => item.id)].map(id => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-15% 0px -55% 0px' });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    nav.current?.querySelector<HTMLAnchorElement>('nav a')?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); } };
    const outside = (event: PointerEvent) => { if (!nav.current?.contains(event.target as Node)) setOpen(false); };
    const onResize = () => { if (window.innerWidth > 760) setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', outside);
    window.addEventListener('resize', onResize);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', outside); window.removeEventListener('resize', onResize); };
  }, [open]);

  return <header ref={nav} className={`o-header ${open ? 'is-open' : ''}`}>
    <a href="#inicio" className="o-brand" onClick={() => setOpen(false)} aria-label="Diego Pérez, inicio"><Monogram /><span className="o-brand-name">Diego Pérez</span></a>
    <nav id="main-navigation" className="o-nav" aria-label="Navegación principal" onBlur={event => { if (open && !event.currentTarget.contains(event.relatedTarget) && event.relatedTarget !== toggle.current) setOpen(false); }}>{items.map(item => <a href={`#${item.id}`} key={item.id} aria-current={active === item.id ? 'location' : undefined} onClick={() => setOpen(false)}>{item.label}<span aria-hidden="true">↗</span></a>)}</nav>
    <div className="o-header-actions"><button className="o-motion-button" disabled={reduced} onClick={() => setPaused(!paused)} aria-pressed={paused || reduced} aria-label={reduced ? 'Movimiento reducido activado' : paused ? 'Activar animaciones' : 'Pausar animaciones'} title={reduced ? 'Movimiento reducido' : paused ? 'Activar movimiento' : 'Pausar movimiento'}>{paused || reduced ? <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7 4 9 6-9 6Z" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg> : <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4v12M13 4v12" stroke="currentColor" strokeWidth="1.5" /></svg>}</button><a className="o-header-contact" href="#contacto" onClick={() => setOpen(false)}>Hablemos<Arrow diagonal /></a><button ref={toggle} className="o-menu-button" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}><span /><span /></button></div>
  </header>;
}

const introSelector = 'dialog.portfolio-intro';
const introOpen = () => document.querySelector<HTMLDialogElement>(introSelector)?.open ?? false;
const introServerSnapshot = () => true;
function subscribeIntro(notify: () => void) {
  const dialog = document.querySelector(introSelector);
  const observer = new MutationObserver(notify);
  if (dialog) observer.observe(dialog, { attributes: true, attributeFilter: ['open'] });
  return () => observer.disconnect();
}

function Hero({ paused: motionPaused, portrait }: { paused: boolean; portrait: string }) {
  const presenting = useSyncExternalStore(subscribeIntro, introOpen, introServerSnapshot);
  const paused = motionPaused || presenting;
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (paused || !ref.current) return;
    const media = gsap.matchMedia();
    media.add('(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      gsap.to('.o-hero-name', { y: 48, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: .5 } });
      gsap.to('.o-planet-ring', { rotate: -8, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: .8 } });
    });
    return () => media.revert();
  }, { scope: ref, dependencies: [paused], revertOnUpdate: true });

  return <section id="inicio" className="o-hero orbit-animated" ref={ref} aria-labelledby="hero-title">
    <div className="o-hero-inner"><h1 id="hero-title" className="o-hero-name"><SplitText text="DIEGO PÉREZ" tag="span" textAlign="center" effect="wave" hoverEffect="lift" trigger="load" duration={.85} delay={30} disabled={paused} /></h1>
      <div className="o-hero-copy"><AnimatedContent trigger="mount" disabled={paused} delay={.2} distance={22}><p className="o-eyebrow">FULL STACK, FULL CURIOSIDAD</p><h2>Las buenas ideas <br />merecen existir.</h2><p>Yo las ayudo a dar el salto. <br />Del primer boceto al último clic.</p><a className="o-link" href="#proyectos">Mirá lo que construyo<Arrow down /></a></AnimatedContent></div>
      <div className="o-hero-portrait"><div className="o-hero-disc" aria-hidden="true" /><div className="o-planet-ring" aria-hidden="true" /><AnimatedContent trigger="mount" disabled={paused} duration={1} distance={35} className="o-avatar-entry"><Character paused={paused} src={portrait} /></AnimatedContent><span className="o-hello-bubble o-float" aria-hidden="true">hola, mundo <span>✹</span></span><Star className="o-hero-star o-wobble" /><span className="o-orbit-dot" aria-hidden="true" /><HeroOrbitBand paused={paused} /></div>
      <div className="o-hero-side"><AnimatedContent trigger="mount" disabled={paused} delay={.3} distance={22}><div className="o-ideas-badge" aria-hidden="true"><Star /><span>IDEAS EN<br />MOVIMIENTO</span></div><p>De Argentina<br />a donde nos lleve<br /><strong>tu próxima idea.</strong></p><Button href="#contacto" paused={paused}>Creemos algo</Button><span className="o-available"><i />Disponible para nuevos proyectos</span></AnimatedContent></div>
    </div>
    <div className="o-hero-bottom"><span>ARGENTINA <span aria-hidden="true">↗</span> EL MUNDO</span><a href="#proyectos" className="o-discover">Un pequeño universo de ideas<Arrow down /></a><span className="o-gaze-hint">◉ <span>Mové el cursor. Te sigo.</span></span><span className="o-touch-hint">DISEÑO + DESARROLLO</span></div>
  </section>;
}

const projectArt = [
  { alt: 'Ilustración conceptual de una terminal de venta con tickets y sincronización.', line: 'El negocio sigue. Incluso sin internet.', variant: 'pos', meta: 'WINDOWS + WEB', icon: '↻' },
  { alt: 'Ilustración conceptual de un espacio de trabajo con documentos y tareas conectadas.', line: 'Menos herramientas sueltas. Más equipo.', variant: 'hub', meta: 'WORKSPACE COLABORATIVO', icon: '⌘' },
  { alt: 'Ilustración conceptual de un micrófono y una onda de voz con privacidad local.', line: 'Tu voz se vuelve texto. Y se queda con vos.', variant: 'voz', meta: 'DESKTOP + IA LOCAL', icon: '∿' },
];

function ProjectCard({ project, index, paused, image }: { project: Project; index: number; paused: boolean; image: string }) {
  const [expanded, setExpanded] = useState(false);
  const art = projectArt[index];
  return <article className={`o-project o-project-${art.variant}`} id={project.id} aria-labelledby={`${project.id}-title`}>
    <div className="o-project-top"><AnimatedContent className="o-project-art-entry" disabled={paused} distance={35} duration={.9}>
      <GlareHover className="o-project-art" borderRadius="28px" disabled={paused} glareColor="var(--ivory)" glareOpacity={.3} transitionDuration={650}><TiltedCard disabled={paused} rotateAmplitude={4} scaleOnHover={1.01}><button className="o-project-art-button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded} aria-controls={`${project.id}-details`} aria-describedby={`${project.id}-concept`}><span className="o-sr-only">{expanded ? 'Cerrar' : 'Ver'} caso de {project.name}. </span><span className="o-project-art-number">0{index + 1} / {project.theme}</span><div className="o-art-orbit" aria-hidden="true" /><img src={image} alt="" width="1254" height="1254" loading="lazy" decoding="async" className="o-product-image" /><span className="o-art-caption">{art.meta}<span className="o-art-arrow"><Arrow diagonal /></span></span></button></TiltedCard></GlareHover>
      <p className="o-concept-note" id={`${project.id}-concept`}><span className="o-sr-only">{art.alt} </span>Ilustración conceptual · no es una captura del producto</p>
    </AnimatedContent>
    <AnimatedContent className="o-project-copy" disabled={paused} distance={27} delay={.1}><div className="o-project-meta"><span>{project.kind}</span><span className="o-project-status"><i />{project.statusLabel}</span></div><h3 id={`${project.id}-title`}><AliveText text={project.name} paused={paused} letters /></h3><p className="o-project-line">{art.line}</p><p className="o-project-description">{project.summary}</p><ul className="o-tools" aria-label={`Tecnologías principales de ${project.name}`}>{project.stack.slice(0, 5).map(tool => <li key={tool}>{tool}</li>)}</ul><span className="o-project-theme"><span aria-hidden="true">{art.icon}</span> {project.theme} como punto de partida</span></AnimatedContent></div>
    <details className="o-case" open={expanded} onToggle={event => setExpanded(event.currentTarget.open)}><summary><span>{expanded ? 'Cerrar caso' : 'Conocer el proyecto'}<span className="o-summary-sub">Problema, decisiones y desarrollo</span></span><span className="o-plus" aria-hidden="true" /></summary><div id={`${project.id}-details`} className="o-case-content"><div className="o-case-intro"><span className="o-eyebrow">DE LA IDEA AL SISTEMA</span><h4>{project.theme},<br />desde la arquitectura.</h4><p className="o-case-state">{project.status}</p></div><div className="o-case-story"><div><h4>El problema</h4><p>{project.problem}</p></div><div><h4>La solución</h4><p>{project.solution}</p></div><div><h4>Mi participación</h4><p>{project.role}</p></div><div><h4>La decisión clave</h4><p>{project.decision}</p></div><div><h4>El desafío técnico</h4><p>{project.challenge}</p></div></div><div className="o-case-scope"><h4>Lo que incluye</h4><ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></div><div className="o-case-stack"><h4>Stack completo</h4><ul className="o-tools">{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>{project.evidence && <><h4 className="o-evidence-title">Implementación y calidad</h4><ul className="o-evidence">{project.evidence.map(item => <li key={item}>{item}</li>)}</ul></>}</div>{project.attribution && <p className="o-case-note">{project.attribution}</p>}{project.publicNote && <p className="o-case-note">{project.publicNote}</p>}</div></details>
  </article>;
}

function Work({ paused, images }: { paused: boolean; images: string[] }) {
  return <section id="proyectos" className="o-work o-section" aria-labelledby="work-title"><div className="o-container"><div className="o-work-heading"><div id="work-title"><p className="o-eyebrow"><span>01</span>IDEAS QUE YA TOMARON FORMA</p><SplitText tag="h2" text="Proyectos en mi órbita." textAlign="left" effect="rise" splitType="words" delay={60} duration={.7} disabled={paused} /></div><p>Tres productos. Tres desafíos reales.<br />Un mismo compromiso: hacer que todo funcione junto.</p></div><div className="o-projects">{projects.map((project, index) => <ProjectCard project={project} index={index} paused={paused} image={images[index]} key={project.id} />)}</div></div></section>;
}

function Commercial({ paused }: { paused: boolean }) {
  return <section className="o-commercial o-section" aria-labelledby="commercial-title"><div className="o-container o-commercial-grid"><AnimatedContent disabled={paused} distance={28}><p className="o-eyebrow">TAMBIÉN, DEL OTRO LADO DEL BRIEF</p><h2 id="commercial-title"><AliveText text="Ideas de otros." paused={paused} /><br /><span><AliveText text="El mismo cuidado." paused={paused} /></span></h2><p>Trabajo comercial junto a PixelForge y desde Delta Nube. Experiencias web pensadas para personas y negocios concretos.</p><div className="o-commercial-flower" aria-hidden="true"><Star /><span>hecho en equipo</span></div></AnimatedContent><div className="o-commercial-list">{commercialProjects.map((project, i) => <AnimatedContent key={project.title} disabled={paused} distance={22} delay={i * .035}><details className="o-commercial-item"><summary><span className="o-commercial-number">0{i + 1}</span><span><small>{project.clientType}</small><h3>{project.title}</h3></span><span className="o-plus" aria-hidden="true" /></summary><div className="o-commercial-details"><p>{project.description}</p><ul>{project.details.map(item => <li key={item}>{item}</li>)}</ul></div></details></AnimatedContent>)}</div></div></section>;
}

const capabilityLabels = ['Interfaces', 'Backend', 'Datos', 'Desktop', 'Calidad', 'Entrega'];
const capabilitySymbols = ['{ }', '↔', '⌘', '▱', '✓', '↗'];
function Capabilities({ paused }: { paused: boolean }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const selected = capabilities[active];
  return <section id="herramientas" className="o-capabilities o-section" aria-labelledby="capability-title"><div className="o-container"><div className="o-capability-heading"><div><p className="o-eyebrow"><span>02</span>DEL PRIMER BOCETO AL DEPLOY</p><h2 id="capability-title"><AliveText text="La interfaz es" paused={paused} /><br /><span><AliveText text="solo el comienzo." paused={paused} /></span></h2></div><p>Me gusta pensar el producto completo.<br />Y conectar cada pieza para que se sienta como una sola.</p></div><div className="o-capability-tabs" role="tablist" aria-label="Capas de desarrollo">{capabilities.map((item, i) => <button key={item.title} ref={el => { refs.current[i] = el; }} id={`cap-tab-${i}`} role="tab" aria-selected={i === active} aria-controls="capability-panel" tabIndex={active === i ? 0 : -1} onClick={() => setActive(i)} onKeyDown={event => { let next = i; if (event.key === 'ArrowRight') next = (i + 1) % capabilities.length; else if (event.key === 'ArrowLeft') next = (i + capabilities.length - 1) % capabilities.length; else if (event.key === 'Home') next = 0; else if (event.key === 'End') next = capabilities.length - 1; else return; event.preventDefault(); setActive(next); refs.current[next]?.focus(); }}><span className="o-capability-tab-number">0{i + 1}</span>{capabilityLabels[i]}</button>)}</div><div className="o-capability-panel" id="capability-panel" role="tabpanel" aria-labelledby={`cap-tab-${active}`} tabIndex={0}><div className={`o-capability-orbit o-capability-orbit-${active}`} aria-hidden="true"><div className="o-cap-ring o-cap-ring-a" /><div className="o-cap-ring o-cap-ring-b" /><Magnet disabled={paused} maxOffset={12} magnetStrength={4} padding={55} tilt={4} scale={1.04}><span className="o-cap-symbol" key={active}>{capabilitySymbols[active]}</span></Magnet><span className="o-cap-dot" /><Star /></div><AnimatedContent key={active} trigger="mount" disabled={paused} distance={12} duration={.25} className="o-capability-description"><span className="o-eyebrow">CAPA 0{active + 1} / 06</span><h3>{selected.title}</h3><p>{selected.statement}</p><ul className="o-tools">{selected.tools.map(tool => <li key={tool}>{tool}</li>)}</ul></AnimatedContent></div><p className="o-capability-foot">Herramientas distintas. Un producto que funciona de punta a punta.</p></div></section>;
}

function About({ paused, portrait }: { paused: boolean; portrait: string }) {
  return <section id="sobre-mi" className="o-about o-section" aria-labelledby="about-title"><div className="o-container"><div className="o-about-top"><TiltedCard className="o-about-art orbit-animated" bodyClassName="o-about-art-body" aria-hidden="true" disabled={paused} rotateAmplitude={5} scaleOnHover={1.015}><span className="o-about-circle" /><img src={portrait} width="1122" height="1402" alt="" loading="lazy" decoding="async" /><span className="o-about-sticker o-float">Siempre<br /><strong>curioso.</strong></span><Star className="o-about-star o-wobble" /><span className="o-about-location">ARGENTINA, CON VISTA AL MUNDO ↗</span></TiltedCard><div className="o-about-copy"><p className="o-eyebrow"><span>03</span>BASTANTE MÁS QUE CÓDIGO</p><h2 id="about-title"><AliveText text="No llegué hasta acá" paused={paused} /><br /><AliveText text="en línea recta." paused={paused} /></h2><ScrollReveal tag="p" className="o-about-lead" baseOpacity={.7} baseOffset={5} disabled={paused}>Y esa es una de las cosas que más me gusta de mi recorrido.</ScrollReveal><p>{profile.about}</p><div className="o-about-facts"><span>Base técnica</span><span>Curiosidad constante</span><span>Inglés fluido</span></div></div></div><div className="o-journey"><div className="o-journey-label"><h3>Hoy, construyendo.</h3><p>Dos espacios donde convierto ideas en trabajo concreto.</p></div><div className="o-timeline">{experience.map((item, index) => <AnimatedContent key={item.organization} disabled={paused} distance={24} delay={index * .05}><article className="o-timeline-item"><span className="o-timeline-dot" aria-hidden="true" /><p className="o-timeline-date">{item.date}</p><h4>{item.organization}</h4><p className="o-timeline-role">{item.role}</p><p>{item.description}</p><ul className="o-timeline-points">{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul></article></AnimatedContent>)}</div></div><div className="o-education"><h3>Aprender también<br />es parte del trabajo.</h3><div>{education.map(item => <details className="o-education-item" key={item.organization}><summary><span><strong>{item.role}</strong><small>{item.organization}</small></span><span className="o-plus" aria-hidden="true" /></summary><div><span className="o-education-date">{item.date}</span><p>{item.description}</p>{item.details.length > 0 && <ul>{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul>}</div></details>)}</div></div></div></section>;
}

function Workflow({ paused }: { paused: boolean }) {
  return <section className="o-workflow o-section" aria-labelledby="workflow-title"><div className="o-container"><div className="o-workflow-heading"><p className="o-eyebrow"><span>04</span>ASÍ TRABAJO</p><h2 id="workflow-title"><AliveText text="La IA acelera." paused={paused} /><br /><span><AliveText text="El criterio es mío." paused={paused} /></span></h2><p>{aiWorkflow.description}</p></div><div className="o-workflow-track" aria-label="Mi proceso de desarrollo">{aiWorkflow.steps.map((step, i) => <AnimatedContent key={step} disabled={paused} distance={22} delay={i * .05} className="o-workflow-step"><span className="o-workflow-step-number">0{i + 1}</span><h3>{step}</h3>{i < 4 && <Arrow />}</AnimatedContent>)}</div><div className="o-workflow-tools"><span>EN MI MESA DE TRABAJO</span><ul><li>OpenAI Codex</li><li>Antigravity</li><li>Agentes y subagentes</li><li>Validación iterativa</li></ul></div></div></section>;
}

export default function Portfolio({ images }: { images: { portrait: string; curious: string; wink: string; projects: string[] } }) {
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const reduced = useMotionPreference();
  const compact = useSyncExternalStore(subscribeCompact, compactSnapshot, compactServerSnapshot);
  const root = useRef<HTMLDivElement>(null);
  const still = paused || reduced || hidden;

  useEffect(() => {
    try { setPaused(localStorage.getItem('diego-v7-motion') === 'paused'); } catch { /* Storage is optional. */ }
    const onVisibility = () => setHidden(document.hidden);
    onVisibility(); document.addEventListener('visibilitychange', onVisibility);
    let refreshFrame = 0;
    const refresh = () => { cancelAnimationFrame(refreshFrame); refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh()); };
    document.addEventListener('toggle', refresh, true);
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { (entry.target as HTMLElement).dataset.visible = String(entry.isIntersecting); }), { rootMargin: '80px' });
    root.current?.querySelectorAll('.orbit-animated').forEach(element => observer.observe(element));
    return () => { cancelAnimationFrame(refreshFrame); observer.disconnect(); document.removeEventListener('visibilitychange', onVisibility); document.removeEventListener('toggle', refresh, true); };
  }, []);

  function changePaused(value: boolean) { setPaused(value); try { localStorage.setItem('diego-v7-motion', value ? 'paused' : 'active'); } catch { /* Motion still works without persistence. */ } }

  return <div ref={root} className={`orbit-portfolio ${still ? 'o-motion-paused' : ''}`} data-motion={still ? 'paused' : 'active'}>
    <a className="o-skip-link" href="#contenido">Saltar al contenido</a><Navigation paused={paused} setPaused={changePaused} reduced={reduced} />
    <main id="contenido"><Hero paused={still} portrait={images.portrait} />
      <div className={`o-stack-ribbon ${compact ? 'is-static' : ''}`}><ScrollVelocity texts={['Ideas claras · Productos completos ·']} separator="✳" velocity={24} fontSize="clamp(22px, 3vw, 43px)" gap={30} pauseOnHover disabled={still || compact} /></div>
      <section className="o-intro o-section" aria-label="Mi enfoque"><div className="o-container o-intro-grid"><AnimatedContent disabled={still} distance={20}><p className="o-eyebrow">HOLA, SOY DIEGO.</p><div className="o-intro-signature" aria-hidden="true"><Star /><span>pensar · construir · mejorar</span></div></AnimatedContent><div><ScrollReveal tag="p" className="o-manifesto" baseOpacity={.7} baseOffset={8} disabled={still}>Construyo productos que se ven bien. Y que funcionan todavía mejor.</ScrollReveal><p className="o-intro-body">{profile.bio} Me involucro en cada capa para que la experiencia tenga sentido de principio a fin.</p></div></div></section>
      <Work paused={still} images={images.projects} /><Commercial paused={still} /><Capabilities paused={still} /><About paused={still} portrait={images.curious} /><Workflow paused={still} /><ContactSection paused={still} portraitSrc={images.portrait} winkSrc={images.wink} />
    </main><footer className="o-footer"><a href="#inicio" className="o-footer-brand" aria-label="Diego Pérez, volver al inicio"><Monogram /></a><p>Diseñado y construido por Diego Pérez.<br /><span>Hecho con curiosidad, desde Argentina.</span></p><span className="o-footer-year">© {new Date().getFullYear()}</span><a href="#inicio" className="o-back-top">Volver arriba<Arrow /></a></footer>
  </div>;
}



