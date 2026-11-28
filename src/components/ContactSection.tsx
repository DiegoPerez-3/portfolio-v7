import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import { profile } from '../data/portfolio';
import AnimatedContent from './reactbits/AnimatedContent';
import Magnet from './reactbits/Magnet';
import SplitText from './reactbits/SplitText';
import ContactPortrait from './ContactPortrait';
import '../styles/contact.css';

type ContactSectionProps = { paused: boolean; portraitSrc?: string; winkSrc?: string };
type CopyState = 'idle' | 'copying' | 'copied' | 'error';

function ContactArrow({ diagonal = true }: { diagonal?: boolean }) {
  return (
    <svg className="contact-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {diagonal ? <path d="M5 19 19 5M5 5h14v14" /> : <path d="M4 12h16m-6-6 6 6-6 6" />}
    </svg>
  );
}

export default function ContactSection({ paused, portraitSrc = `${import.meta.env.BASE_URL}images/diego-character.png`, winkSrc }: ContactSectionProps) {
  const [hydrated, setHydrated] = useState(false);
  const [name, setName] = useState('');
  const [idea, setIdea] = useState('');
  const [prepared, setPrepared] = useState('');
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const [status, setStatus] = useState('');
  const [ctaActive, setCtaActive] = useState(false);
  const [ctaFocused, setCtaFocused] = useState(false);
  const ideaRef = useRef<HTMLTextAreaElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const revision = useRef(0);

  useEffect(() => { setHydrated(true); }, []);

  useEffect(() => {
    if (prepared) messageRef.current?.focus({ preventScroll: true });
  }, [prepared]);

  const clearPrepared = () => {
    revision.current += 1;
    setPrepared('');
    setCopyState('idle');
    setStatus('');
  };

  const prepareMessage = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanIdea = idea.trim();
    if (!cleanIdea) {
      ideaRef.current?.setCustomValidity('Contame un poco sobre tu idea.');
      ideaRef.current?.reportValidity();
      return;
    }
    const greeting = name.trim() ? `Hola Diego, soy ${name.trim()}.` : 'Hola Diego.';
    revision.current += 1;
    setPrepared(`${greeting}\n\n${cleanIdea}\n\n¿Podemos conversar sobre el proyecto?`);
    setCopyState('idle');
    setStatus('Mensaje preparado. Podés copiarlo y pegarlo en LinkedIn.');
  };

  const selectMessage = () => {
    messageRef.current?.focus({ preventScroll: true });
    messageRef.current?.select();
  };

  const copyMessage = async () => {
    const currentRevision = revision.current;
    setCopyState('copying');
    setStatus('Copiando mensaje…');
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(prepared);
      if (currentRevision !== revision.current) return;
      setCopyState('copied');
      setStatus('Mensaje copiado. Abrí LinkedIn y pegalo para enviarlo.');
    } catch {
      if (currentRevision !== revision.current) return;
      setCopyState('error');
      selectMessage();
      setStatus('No se pudo copiar automáticamente. Seleccioná el texto del mensaje y copialo manualmente.');
    }
  };

  return (
    <section id="contacto" className="contact-section orbit-animated" aria-labelledby="contact-title" data-paused={paused}>
      <div className="contact-shell">
        <div className="contact-main">
          <div className="contact-copy">
            <h2 id="contact-title" className="contact-title">
              <span className="contact-title-line"><SplitText text="Todo empieza" tag="span" splitType="words" textAlign="left" effect="rise" delay={75} duration={.8} rootMargin="-30px" disabled={paused} /></span>
              <span className="contact-title-line">
                <SplitText text="con un" tag="span" splitType="words" textAlign="left" effect="rise" delay={75} duration={.8} rootMargin="-30px" disabled={paused} />
                {' '}<span className="contact-title-accent"><SplitText text="hola." tag="span" splitType="chars" textAlign="left" effect="wave" delay={35} duration={.8} rootMargin="-30px" disabled={paused} /></span>
              </span>
            </h2>

            <AnimatedContent disabled={paused} distance={24} delay={.12}>
              <p className="contact-intro">Una idea que te da vueltas.<br />Un equipo al que sumarme.<br />Una buena conversación.</p>
              <div className="contact-actions">
                <Magnet disabled={paused} padding={45} magnetStrength={3} maxOffset={8} wrapperClassName="contact-magnet" onActiveChange={setCtaActive}>
                  <a className="contact-primary" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Hablemos en LinkedIn (abre en una nueva pestaña)" onFocus={() => setCtaFocused(true)} onBlur={() => setCtaFocused(false)}>
                    Hablemos en LinkedIn <ContactArrow />
                  </a>
                </Magnet>
                <a className="contact-secondary" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="Explorar GitHub (abre en una nueva pestaña)">
                  Explorar GitHub <ContactArrow />
                </a>
              </div>
              <p className="contact-direct-note">{profile.contactNote}</p>
            </AnimatedContent>
          </div>

          <AnimatedContent disabled={paused} direction="horizontal" distance={30} delay={.16} className="contact-aside">
            <ContactPortrait paused={paused} portraitSrc={portraitSrc} winkSrc={winkSrc} invited={ctaActive || ctaFocused} />
          </AnimatedContent>
        </div>

        <div className="contact-meta">
          <p className="contact-availability"><span className="contact-signal" aria-hidden="true" />{profile.availability}</p>
          <p className="contact-location">Desde {profile.location}, sin fronteras.<span>{profile.languages.join(' · ')}</span></p>
        </div>

        <AnimatedContent disabled={paused} distance={18} className="contact-composer-wrap">
          <details className="contact-composer">
            <summary>
              <span>¿Empezamos con unas líneas?</span>
              <span className="contact-summary-action">Preparar un mensaje <span className="contact-plus" aria-hidden="true">+</span></span>
            </summary>
            <div className="contact-composer-body">
              <div className="contact-form-intro">
                <h3>El primer hola,{' '}<br />un poco más fácil.</h3>
                <p>Este formulario prepara un mensaje en tu navegador. No lo envía ni guarda tus datos. Después podés copiarlo y enviarlo por LinkedIn.</p>
              </div>
              <form className="contact-form" onSubmit={prepareMessage}>
                <div className="contact-field">
                  <label htmlFor="contact-name">Tu nombre <span>(opcional)</span></label>
                  <input id="contact-name" disabled={!hydrated} name={hydrated ? 'name' : undefined} autoComplete="given-name" maxLength={80} value={name} placeholder="¿Cómo te llamás?" onChange={(event) => { setName(event.target.value); clearPrepared(); }} />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-idea">¿Qué tenés en mente? <span>(obligatorio)</span></label>
                  <textarea ref={ideaRef} id="contact-idea" disabled={!hydrated} name={hydrated ? 'idea' : undefined} rows={4} required maxLength={2000} value={idea} aria-describedby="contact-idea-hint" placeholder="Contame sobre tu proyecto, tu equipo o la oportunidad…" onChange={(event) => { event.target.setCustomValidity(''); setIdea(event.target.value); clearPrepared(); }} />
                  <span id="contact-idea-hint" className="contact-field-hint">{idea.length}/2000 caracteres</span>
                </div>
                <button className="contact-prepare" type="submit" disabled={!hydrated}>Preparar mensaje <ContactArrow diagonal={false} /></button>
                <noscript><p>El preparador requiere JavaScript. También podés usar el enlace directo a LinkedIn de esta sección.</p></noscript>

                {prepared && (
                  <div className="contact-prepared">
                    <label htmlFor="contact-prepared-message">Tu mensaje, listo para copiar</label>
                    <textarea ref={messageRef} id="contact-prepared-message" rows={7} readOnly value={prepared} aria-describedby="contact-copy-status" />
                    <div className="contact-prepared-actions">
                      <button className="contact-copy-button" type="button" onClick={copyMessage} disabled={copyState === 'copying'}>
                        {copyState === 'copying' ? 'Copiando…' : copyState === 'copied' ? 'Copiado ✓' : 'Copiar mensaje'}
                      </button>
                      {copyState === 'error' && <button className="contact-manual-copy" type="button" onClick={selectMessage}>Seleccionar texto</button>}
                      <a className="contact-open-linkedin" href={profile.linkedin} target="_blank" rel="noopener noreferrer">Abrir LinkedIn <ContactArrow /></a>
                    </div>
                  </div>
                )}
                <p className="contact-status" id="contact-copy-status" aria-live="polite" role="status">{status}</p>
              </form>
            </div>
          </details>
        </AnimatedContent>
      </div>
    </section>
  );
}



