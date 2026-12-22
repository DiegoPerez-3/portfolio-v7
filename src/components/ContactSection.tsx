import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import { links, type Translate } from '../data/portfolio';
import AnimatedContent from './reactbits/AnimatedContent';
import Magnet from './reactbits/Magnet';
import SplitText from './reactbits/SplitText';
import ContactPortrait from './ContactPortrait';
import '../styles/contact.css';

type ContactSectionProps = { t: Translate; paused: boolean; portraitSrc?: string; winkSrc?: string };
type CopyState = 'idle' | 'copying' | 'copied' | 'error';

function ContactArrow({ diagonal = true }: { diagonal?: boolean }) {
  return (
    <svg className="contact-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {diagonal ? <path d="M5 19 19 5M5 5h14v14" /> : <path d="M4 12h16m-6-6 6 6-6 6" />}
    </svg>
  );
}

export default function ContactSection({
  t,
  paused,
  portraitSrc = `${import.meta.env.BASE_URL}images/diego-character.png`,
  winkSrc,
}: ContactSectionProps) {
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

  useEffect(() => {
    setHydrated(true);
  }, []);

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
      ideaRef.current?.setCustomValidity(
        t('Contame un poco sobre tu idea.', 'Please tell me a little about the opportunity.'),
      );
      ideaRef.current?.reportValidity();
      return;
    }
    const greeting = name.trim()
      ? t(`Hola Diego, soy ${name.trim()}.`, `Hi Diego, I’m ${name.trim()}.`)
      : t('Hola Diego.', 'Hi Diego.');
    revision.current += 1;
    setPrepared(`${greeting}\n\n${cleanIdea}\n\n${t('¿Podemos hablar?', 'Would you be open to a conversation?')}`);
    setCopyState('idle');
    setStatus(
      t(
        'Mensaje preparado. Podés copiarlo y pegarlo en LinkedIn.',
        'Message ready. You can copy it into LinkedIn.',
      ),
    );
  };

  const selectMessage = () => {
    messageRef.current?.focus({ preventScroll: true });
    messageRef.current?.select();
  };

  const copyMessage = async () => {
    const currentRevision = revision.current;
    setCopyState('copying');
    setStatus(t('Copiando mensaje…', 'Copying message…'));
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(prepared);
      if (currentRevision !== revision.current) return;
      setCopyState('copied');
      setStatus(
        t(
          'Mensaje copiado. Abrí LinkedIn y pegalo para enviarlo.',
          'Message copied. Paste it into LinkedIn to send it.',
        ),
      );
    } catch {
      if (currentRevision !== revision.current) return;
      setCopyState('error');
      selectMessage();
      setStatus(
        t(
          'No se pudo copiar automáticamente. Seleccioná el texto del mensaje y copialo manualmente.',
          'Automatic copy failed. Select the message and copy it manually.',
        ),
      );
    }
  };

  return (
    <section
      id="contacto"
      className="contact-section orbit-animated"
      aria-labelledby="contact-title"
      data-paused={paused}
    >
      <div className="contact-shell">
        <div className="contact-main">
          <div className="contact-copy">
            <h2 id="contact-title" className="contact-title">
              <span className="contact-title-line">
                <SplitText
                  text={t('Todo empieza', 'It starts')}
                  tag="span"
                  splitType="words"
                  textAlign="left"
                  effect="rise"
                  delay={75}
                  duration={0.8}
                  rootMargin="-30px"
                  disabled={paused}
                />
              </span>
              <span className="contact-title-line">
                <SplitText
                  text={t('con un', 'with a')}
                  tag="span"
                  splitType="words"
                  textAlign="left"
                  effect="rise"
                  delay={75}
                  duration={0.8}
                  rootMargin="-30px"
                  disabled={paused}
                />{' '}
                <span className="contact-title-accent">
                  <SplitText
                    text={t('hola.', 'hello.')}
                    tag="span"
                    splitType="chars"
                    textAlign="left"
                    effect="wave"
                    delay={35}
                    duration={0.8}
                    rootMargin="-30px"
                    disabled={paused}
                  />
                </span>
              </span>
            </h2>

            <AnimatedContent disabled={paused} distance={24} delay={0.12}>
              <p className="contact-intro">
                {t(
                  'Busco un rol full stack en un equipo remoto de España o Estados Unidos.',
                  'I’m looking for a remote full-stack role with a team in the US or Spain.',
                )}
              </p>
              <div className="contact-actions">
                <Magnet
                  disabled={paused}
                  padding={45}
                  magnetStrength={3}
                  maxOffset={8}
                  wrapperClassName="contact-magnet"
                  onActiveChange={setCtaActive}
                >
                  <a
                    className="contact-primary"
                    href={links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t(
                      'Hablemos en LinkedIn (abre en una nueva pestaña)',
                      'Connect on LinkedIn (opens in a new tab)',
                    )}
                    onFocus={() => setCtaFocused(true)}
                    onBlur={() => setCtaFocused(false)}
                  >
                    {t('Hablemos en LinkedIn', 'Connect on LinkedIn')} <ContactArrow />
                  </a>
                </Magnet>
                <a
                  className="contact-secondary"
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t('Explorar GitHub (abre en una nueva pestaña)', 'View GitHub (opens in a new tab)')}
                >
                  {t('Explorar GitHub', 'View GitHub')} <ContactArrow />
                </a>
              </div>
              <p className="contact-direct-note">
                {t('LinkedIn es la forma más directa de contactarme.', 'LinkedIn is the best way to reach me.')}
              </p>
            </AnimatedContent>
          </div>

          <AnimatedContent
            disabled={paused}
            direction="horizontal"
            distance={30}
            delay={0.16}
            className="contact-aside"
          >
            <ContactPortrait
              greeting={t('Contame, te leo.', 'Say hello!')}
              paused={paused}
              portraitSrc={portraitSrc}
              winkSrc={winkSrc}
              invited={ctaActive || ctaFocused}
            />
          </AnimatedContent>
        </div>

        <div className="contact-meta">
          <p className="contact-availability">
            <span className="contact-signal" aria-hidden="true" />
            {t(
              'Disponible para roles remotos y proyectos freelance seleccionados',
              'Open to remote roles and select freelance projects',
            )}
          </p>
          <p className="contact-location">
            Argentina · UTC−3<span>{t('Español · Inglés fluido', 'Spanish · Fluent English')}</span>
          </p>
        </div>

        <AnimatedContent disabled={paused} distance={18} className="contact-composer-wrap">
          <details className="contact-composer">
            <summary>
              <span>{t('¿Empezamos con unas líneas?', 'Need a starting point?')}</span>
              <span className="contact-summary-action">
                {t('Preparar un mensaje', 'Draft a message')}{' '}
                <span className="contact-plus" aria-hidden="true">
                  +
                </span>
              </span>
            </summary>
            <div className="contact-composer-body">
              <div className="contact-form-intro">
                <h3>{t('Un mensaje para LinkedIn.', 'A message for LinkedIn.')}</h3>
                <p>
                  {t(
                    'Este formulario prepara un mensaje en tu navegador. No lo envía ni guarda tus datos. Después podés copiarlo y enviarlo por LinkedIn.',
                    'This form drafts a message in your browser. It doesn’t send anything or save your data. You can copy the draft and send it on LinkedIn.',
                  )}
                </p>
              </div>
              <form className="contact-form" onSubmit={prepareMessage}>
                <div className="contact-field">
                  <label htmlFor="contact-name">
                    {t('Tu nombre', 'Your name')} <span>{t('(opcional)', '(optional)')}</span>
                  </label>
                  <input
                    id="contact-name"
                    disabled={!hydrated}
                    name={hydrated ? 'name' : undefined}
                    autoComplete="given-name"
                    maxLength={80}
                    value={name}
                    placeholder={t('¿Cómo te llamás?', 'Your first name')}
                    onChange={(event) => {
                      setName(event.target.value);
                      clearPrepared();
                    }}
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-idea">
                    {t('¿Qué tenés en mente?', 'What do you have in mind?')}{' '}
                    <span>{t('(obligatorio)', '(required)')}</span>
                  </label>
                  <textarea
                    ref={ideaRef}
                    id="contact-idea"
                    disabled={!hydrated}
                    name={hydrated ? 'idea' : undefined}
                    rows={4}
                    required
                    maxLength={2000}
                    value={idea}
                    aria-describedby="contact-idea-hint"
                    placeholder={t(
                      'Contame sobre tu proyecto, tu equipo o la oportunidad…',
                      'Tell me about your team, project or open role…',
                    )}
                    onChange={(event) => {
                      event.target.setCustomValidity('');
                      setIdea(event.target.value);
                      clearPrepared();
                    }}
                  />
                  <span id="contact-idea-hint" className="contact-field-hint">
                    {idea.length}/2000 {t('caracteres', 'characters')}
                  </span>
                </div>
                <button className="contact-prepare" type="submit" disabled={!hydrated}>
                  {t('Preparar mensaje', 'Create draft')} <ContactArrow diagonal={false} />
                </button>
                <noscript>
                  <p>
                    {t(
                      'El preparador requiere JavaScript. También podés usar el enlace directo a LinkedIn de esta sección.',
                      'Drafting requires JavaScript. You can also use the direct link to LinkedIn above.',
                    )}
                  </p>
                </noscript>

                {prepared && (
                  <div className="contact-prepared">
                    <label htmlFor="contact-prepared-message">
                      {t('Tu mensaje, listo para copiar', 'Your message is ready to copy')}
                    </label>
                    <textarea
                      ref={messageRef}
                      id="contact-prepared-message"
                      rows={7}
                      readOnly
                      value={prepared}
                      aria-describedby="contact-copy-status"
                    />
                    <div className="contact-prepared-actions">
                      <button
                        className="contact-copy-button"
                        type="button"
                        onClick={copyMessage}
                        disabled={copyState === 'copying'}
                      >
                        {copyState === 'copying'
                          ? t('Copiando…', 'Copying…')
                          : copyState === 'copied'
                            ? t('Copiado', 'Copied')
                            : t('Copiar mensaje', 'Copy message')}
                        {copyState === 'copied' && (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="m4 12 5 5L20 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </button>
                      {copyState === 'error' && (
                        <button className="contact-manual-copy" type="button" onClick={selectMessage}>
                          {t('Seleccionar texto', 'Select text')}
                        </button>
                      )}
                      <a
                        className="contact-open-linkedin"
                        href={links.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t('Abrir LinkedIn', 'Open LinkedIn')} <ContactArrow />
                      </a>
                    </div>
                  </div>
                )}
                <p className="contact-status" id="contact-copy-status" aria-live="polite" role="status">
                  {status}
                </p>
              </form>
            </div>
          </details>
        </AnimatedContent>
      </div>
    </section>
  );
}
