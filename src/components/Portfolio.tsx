import SectionTitle from './SectionTitle';
import Education, { type Certificate } from './Education';
import Technologies from './Technologies';
import Experience from './Experience';
import Projects from './Projects';
import ScrollVelocity from './reactbits/ScrollVelocity';
import ProjectLab, { type Layout } from '../../propuestas/proyectos/ProjectLab';
import SiteLab, { type SiteLayout } from '../../propuestas/sitios/SiteLab';
import TechLab, { type TechLayout } from '../../propuestas/tecnologias/TechLab';
import EducationLab, { type EducationLayout } from '../../propuestas/formacion/EducationLab';
import ContactLab, { type ContactLayout } from '../../propuestas/contacto/ContactLab';
import { useEffect, useRef, useState } from 'react';
import { Arrow, Star } from './PortfolioIcons';
import Navigation from './Navigation';
import Websites from './Websites';
import PlanetHero from './PlanetHero';
import Monogram from './Monogram';
import ContactSection from './ContactSection';
import { useMotionPreference } from './reactbits/useMotionPreference';
import { translate, type Language, type Screenshots, type Translate } from '../data/portfolio';

type SectionProps = { t: Translate };

function About({ t }: SectionProps) {
  return (
    <section id="sobre-mi" className="o-section o-about" aria-labelledby="about-title">
      <div className="o-container o-about-top">
        <div className="o-about-art" aria-hidden="true">
          <span>JP</span>
          <svg viewBox="100 0 1440 2000">
            <g fill="none" stroke="white" strokeWidth="3" strokeLinejoin="round">
              <use href="#cuello" />
              <use href="#molde" />
              <use href="#contorno-cabeza" />
            </g>
            <use href="#cuerpo" />
            <use href="#cabeza" />
          </svg>
        </div>
        <div className="o-about-copy">
          <SectionTitle id="about-title">{t('Sobre mí', 'About me')}</SectionTitle>
          <p className="o-about-lead">
            {t(
              'Soy Diego Pérez, desarrollador full stack de Argentina.',
              'I’m Diego Pérez, a full-stack developer from Argentina.',
            )}
          </p>
          <p>
            {t(
              'Durante cuatro años estuve a cargo de un comercio. Atendía a clientes, cerraba la caja y hacía pedidos a proveedores.',
              'I spent four years running a store. I served customers, balanced the register and placed orders with suppliers.',
            )}
          </p>
          <p>
            {t(
              'Cuando diseñé DeltaNube POS, pensé en esos días en los que se corta internet, hay fila y tenés que seguir cobrando.',
              'When I designed DeltaNube POS, I thought about what it’s like to lose your internet connection with a line of customers waiting to pay.',
            )}
          </p>
          <p className="o-about-facts">
            {t('Español · Inglés fluido', 'Spanish · Fluent English')} <span>UTC−3</span>
          </p>
        </div>
      </div>
    </section>
  );
}

export default function Portfolio({
  images,
  lang,
  preview,
  sitePreview,
  techPreview,
  educationPreview,
  contactPreview,
}: {
  images: { projects: Screenshots; certificate: Certificate };
  lang: Language;
  preview?: Layout;
  sitePreview?: SiteLayout;
  techPreview?: TechLayout;
  educationPreview?: EducationLayout;
  contactPreview?: ContactLayout;
}) {
  const [layout, setLayout] = useState(preview);
  const [siteLayout, setSiteLayout] = useState(sitePreview);
  const [techLayout, setTechLayout] = useState(techPreview);
  const [educationLayout, setEducationLayout] = useState(educationPreview);
  const [contactLayout, setContactLayout] = useState(contactPreview);
  const variant = layout ?? siteLayout ?? techLayout ?? educationLayout ?? contactLayout;
  const t = translate(lang);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const reduced = useMotionPreference();
  const root = useRef<HTMLDivElement>(null);
  const still = paused || reduced || hidden;

  useEffect(() => {
    try {
      setPaused(localStorage.getItem('diego-v7-motion') === 'paused');
    } catch {
      /* Storage is optional. */
    }
    const onVisibility = () => setHidden(document.hidden);
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (target.id === 'inicio') {
          (target as HTMLElement).dataset.visible = String(isIntersecting);
        } else if (isIntersecting) {
          if (root.current?.dataset.motion === 'active') target.classList.add('in-view');
          observer.unobserve(target);
        }
      }
    });
    root.current
      ?.querySelectorAll('#inicio, .section-title, .o-about-art')
      .forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  function changePaused(value: boolean) {
    if (value) delete document.documentElement.dataset.intro;
    setPaused(value);
    try {
      localStorage.setItem('diego-v7-motion', value ? 'paused' : 'active');
    } catch {
      /* Motion still works without persistence. */
    }
  }

  return (
    <div
      ref={root}
      className={`carbon-portfolio ${still ? 'o-motion-paused' : ''}`}
      data-motion={still ? 'paused' : 'active'}
    >
      <a className="o-skip-link" href="#contenido">
        {t('Saltar al contenido', 'Skip to content')}
      </a>
      <Navigation
        languagePath={variant ? '../' + variant + (lang === 'es' ? '-en' : '') + '/' : undefined}
        paused={paused}
        setPaused={changePaused}
        reduced={reduced}
        lang={lang}
        t={t}
      />
      <main id="contenido">
        <PlanetHero paused={still} t={t} />
        <div className="o-stack-ribbon" aria-hidden="true">
          <svg width="0" height="0">
            <defs>
              <filter
                id="stack-cutout"
                x="0"
                y="0"
                width="100%"
                height="100%"
                colorInterpolationFilters="sRGB"
              >
                <feFlood floodColor="var(--carbon-type)" />
                <feComposite in2="SourceAlpha" operator="out" />
              </filter>
            </defs>
          </svg>
          <ScrollVelocity
            texts={['TypeScript · React · Node.js · PostgreSQL']}
            separator={<Star />}
            velocity={28}
            fontSize="clamp(20px, 2.15vw, 38px)"
            fontWeight={800}
            gap={24}
            fadeEdges
            pauseOnHover
            disabled={still}
          />
        </div>

        {import.meta.env.DEV && layout ? (
          <ProjectLab images={images.projects} t={t} layout={layout} changeLayout={setLayout} />
        ) : (
          <Projects images={images.projects} t={t} />
        )}
        {import.meta.env.DEV && siteLayout ? (
          <SiteLab layout={siteLayout} changeLayout={setSiteLayout} t={t} paused={paused || reduced} />
        ) : (
          <Websites t={t} />
        )}
        {import.meta.env.DEV && techLayout ? (
          <TechLab layout={techLayout} changeLayout={setTechLayout} t={t} paused={paused || reduced} />
        ) : (
          <Technologies t={t} />
        )}
        <About t={t} />
        <Experience t={t} paused={paused || reduced} />
        {import.meta.env.DEV && educationLayout ? (
          <EducationLab
            layout={educationLayout}
            changeLayout={setEducationLayout}
            t={t}
            certificate={images.certificate}
          />
        ) : (
          <Education certificate={images.certificate} t={t} />
        )}
        {import.meta.env.DEV && contactLayout ? (
          <ContactLab layout={contactLayout} changeLayout={setContactLayout} t={t} />
        ) : (
          <ContactSection t={t} />
        )}
      </main>
      <footer className="o-footer o-container">
        <a
          href="#inicio"
          className="o-footer-brand"
          aria-label={t('JP · Inicio de DiegoJP', 'JP · DiegoJP home')}
        >
          <Monogram />
        </a>
        <p>© {new Date().getFullYear()} DiegoJP</p>
        <a href="#inicio" className="o-back-top">
          {t('Volver arriba', 'Back to top')}
          <Arrow />
        </a>
      </footer>
    </div>
  );
}
