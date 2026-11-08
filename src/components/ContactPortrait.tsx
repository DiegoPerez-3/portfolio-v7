import { useEffect, useRef, useState, useSyncExternalStore, type SyntheticEvent } from 'react';
import { useMotionPreference } from './reactbits/useMotionPreference';

const hoverQuery = '(hover: hover) and (pointer: fine)';
const subscribeHover = (notify: () => void) => {
  const media = window.matchMedia(hoverQuery);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
};
const readHover = () => window.matchMedia(hoverQuery).matches;
const serverHover = () => false;

type ContactPortraitProps = { paused: boolean; portraitSrc: string; winkSrc?: string };

/** Decorative, event-driven expression change. There is no timer or RAF loop. */
export default function ContactPortrait({ paused, portraitSrc, winkSrc }: ContactPortraitProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const normalRef = useRef<HTMLImageElement>(null);
  const winkRef = useRef<HTMLImageElement>(null);
  const mounted = useRef(false);
  const [normalReady, setNormalReady] = useState<string | null>(null);
  const [winkReady, setWinkReady] = useState<string | null>(null);
  const [normalFailed, setNormalFailed] = useState<string | null>(null);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const reduceMotion = useMotionPreference();
  const fineHover = useSyncExternalStore(subscribeHover, readHover, serverHover);
  const enabled = !paused && !reduceMotion && fineHover && visible && tabVisible;
  const active = enabled && hovered && normalReady === portraitSrc && Boolean(winkSrc) && winkReady === winkSrc;

  const decodeImage = (image: HTMLImageElement, source: string, kind: 'normal' | 'wink') => {
    if (!image.complete || image.naturalWidth === 0) return;
    const decoded = typeof image.decode === 'function' ? image.decode() : Promise.resolve();
    decoded.then(() => {
      if (!mounted.current || image.getAttribute('src') !== source || image.naturalWidth === 0) return;
      if (kind === 'normal') { setNormalReady(source); setNormalFailed(null); }
      else setWinkReady(source);
    }).catch(() => {
      // A failed alternate decode leaves the normal portrait in place.
      if (mounted.current && image.getAttribute('src') === source && kind === 'wink') setWinkReady(null);
    });
  };

  useEffect(() => {
    mounted.current = true;
    const root = rootRef.current;
    const observer = root && typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (!entry.isIntersecting) setHovered(false);
    }) : null;
    if (observer && root) observer.observe(root);
    else setVisible(true);
    const updateVisibility = () => {
      setTabVisible(!document.hidden);
      if (document.hidden) setHovered(false);
    };
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      mounted.current = false;
      observer?.disconnect();
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (normalRef.current) decodeImage(normalRef.current, portraitSrc, 'normal');
    if (winkRef.current && winkSrc) decodeImage(winkRef.current, winkSrc, 'wink');
  }, [portraitSrc, winkSrc]);

  useEffect(() => { if (!enabled) setHovered(false); }, [enabled]);

  const loaded = (kind: 'normal' | 'wink') => (event: SyntheticEvent<HTMLImageElement>) => {
    const source = kind === 'normal' ? portraitSrc : winkSrc;
    if (source) decodeImage(event.currentTarget, source, kind);
  };

  return <div ref={rootRef} className="contact-orbit-art" aria-hidden="true"
    data-winking={active ? 'true' : 'false'} data-expression-enabled={enabled ? 'true' : 'false'}
    onPointerEnter={event => {
      if (enabled && (event.pointerType === 'mouse' || event.pointerType === 'pen')) setHovered(true);
    }}
    onPointerLeave={() => setHovered(false)} onPointerCancel={() => setHovered(false)}>
    <div className="contact-orbit-ring contact-orbit-ring-one" />
    <div className="contact-orbit-ring contact-orbit-ring-two" />
    <span className="contact-orbit-star">✦</span>
    <span className="contact-orbit-dot" />
    <div className="contact-portrait">
      <img ref={normalRef} className="contact-portrait-normal" src={portraitSrc} alt="" width="1122" height="1402"
        loading="lazy" decoding="async" draggable={false} onLoad={loaded('normal')}
        data-failed={normalFailed === portraitSrc ? 'true' : undefined}
        onError={() => { setNormalReady(null); setNormalFailed(portraitSrc); }} />
      {winkSrc && <img ref={winkRef} className="contact-portrait-wink" src={winkSrc} alt="" width="1122" height="1402"
        loading="lazy" decoding="async" draggable={false} onLoad={loaded('wink')} onError={() => setWinkReady(null)} />}
    </div>
    <span className="contact-hello">¡Nos leemos!</span>
  </div>;
}
