import { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import {
  EVENT_DETAILS,
  findInvitado,
  formatInvitadoNombre,
} from '../data/invitados';
import EnvelopeIntro from '../components/EnvelopeIntro';
import CountdownCard from '../components/CountdownCard';
import GalleryLightbox from '../components/GalleryLightbox';
import RevealSection from '../components/RevealSection';
import {
  ArrowUpIcon,
  CalendarIcon,
  ChevronDownIcon,
  PauseIcon,
  PinIcon,
  PlayIcon,
  RingsIcon,
  UtensilsIcon,
  VenueIcon,
} from '../components/Icons';

const GENERAL_GUEST = {
  familia: 'Apreciable Invitado',
  invitados: '',
  codigo: 'general',
  tipo: '',
  novio: false,
};

export default function Home() {
  const [invitado, setInvitado] = useState(null);
  const [codeReady, setCodeReady] = useState(false);
  const [envelopeClosed, setEnvelopeClosed] = useState(true);
  const [opening, setOpening] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef(null);

  useEffect(() => {
    const found = findInvitado(window.location.search);
    if (found) {
      setInvitado(found);
    }
    setCodeReady(true);
  }, []);

  const startMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const handleOpenEnvelope = () => {
    if (opening) return;
    setOpening(true);
    startMusic();
    window.setTimeout(() => {
      setEnvelopeClosed(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 520);
  };

  const handleManualCode = (rawCode) => {
    const found = findInvitado(rawCode);
    if (!found) return false;
    setInvitado(found);
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', `?${found.codigo}`);
    }
    return true;
  };

  const handlePreviewGeneral = () => {
    setInvitado(GENERAL_GUEST);
    setEnvelopeClosed(false);
    startMusic();
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const groomName = invitado?.novio ? 'Ezequiel' : 'Cano';
  const greetingName = formatInvitadoNombre(invitado);

  return (
    <div className="page">
      <Head>
        <title>¡Nos casamos! — Diana &amp; {groomName}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="Invitación de boda de Diana y Ezequiel — 24 de diciembre de 2022, Iguala de la Independencia."
        />
        <link rel="icon" type="image/png" href="/favicon.png" />
      </Head>

      <audio ref={audioRef} src="/saborAmiMini.mp3" loop preload="none" />

      {envelopeClosed ? (
        <EnvelopeIntro
          invitado={invitado}
          codeReady={codeReady}
          opening={opening}
          onOpen={handleOpenEnvelope}
          onManualCode={handleManualCode}
          onPreviewGeneral={handlePreviewGeneral}
        />
      ) : (
        <>
          <button
            type="button"
            className={`music-toggle ${isPlaying ? 'music-toggle--playing' : ''}`}
            onClick={toggleMusic}
            aria-label={isPlaying ? 'Pausar música de fondo' : 'Reproducir música de fondo'}
            aria-pressed={isPlaying}
          >
            {isPlaying ? <PauseIcon size={16} /> : <PlayIcon size={16} />}
            <span className="music-toggle__bars" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>

          <header className="hero">
            <div className="hero__media" aria-hidden="true">
              <Image
                src="/images/hero.webp"
                alt="Diana y Ezequiel en el bosque"
                fill
                sizes="100vw"
                style={{ objectFit: 'cover', objectPosition: 'center 28%' }}
                priority
                quality={82}
              />
              <div className="hero__overlay" />
            </div>

            <div className="hero__content">
              <div className="hero__top">
                <span className="hero__kicker">¡Nuestra Boda!</span>
                <h1 className="hero__names">
                  Diana <span className="hero__amp">&amp;</span> {groomName}
                </h1>
              </div>

              <div className="hero__bottom">
                <p className="hero__date">{EVENT_DETAILS.dateDisplay}</p>

                <div className="hero__emblem">
                  <Image
                    src="/images/rosa-centro.webp"
                    alt=""
                    width={220}
                    height={130}
                    priority
                  />
                </div>

                <a
                  href="#bienvenida"
                  className="hero__scroll"
                  aria-label="Deslizar hacia los detalles de la invitación"
                >
                  <span>Desliza</span>
                  <ChevronDownIcon size={22} />
                </a>
              </div>
            </div>
          </header>

          <main className="main-content">
            <RevealSection id="bienvenida" className="container">
              <div className="paper-card welcome-card">
                <span className="section-kicker">Con todo nuestro cariño</span>
                <h2 className="welcome-card__greeting">
                  {greetingName ? `¡Hola, ${greetingName}!` : '¡Bienvenidos!'}
                </h2>

                <p className="welcome-card__message">
                  Hemos decidido unir nuestras vidas y deseamos compartir con ustedes este día tan
                  especial. Es un honor invitarles a celebrar nuestra boda.
                </p>

                <div className="ornament-divider" aria-hidden="true">
                  <Image
                    src="/images/adorno-verde.webp"
                    alt=""
                    width={200}
                    height={43}
                    loading="lazy"
                  />
                </div>

                <p className="parents__intro">En compañía de nuestros padres</p>

                <div className="parents-grid">
                  <div className="parents-group">
                    <span className="parents-group__label">Padres de la novia</span>
                    <p className="parents-group__name">
                      <span className="initial initial--rose">J</span>ulia Reyes Morales
                    </p>
                    <p className="parents-group__name">
                      <span className="initial initial--emerald">A</span>lberto Góngora García
                    </p>
                  </div>

                  <div className="parents-group">
                    <span className="parents-group__label">Padres del novio</span>
                    <p className="parents-group__name">
                      <span className="initial initial--rose">A</span>raceli Bahena Flores
                    </p>
                    <p className="parents-group__name">
                      <span className="initial initial--emerald">M</span>arco Antonio Cano Hernández
                    </p>
                  </div>
                </div>
              </div>
            </RevealSection>

            {invitado?.invitados && (
              <RevealSection className="container">
                <div className="pass-ticket">
                  <span className="pass-ticket__kicker">Pase reservado</span>
                  <div className="pass-ticket__count">
                    <span className="pass-ticket__number">{invitado.invitados}</span>
                    <span className="pass-ticket__unit">
                      {Number(invitado.invitados) === 1 ? 'Persona' : 'Personas'}
                    </span>
                  </div>
                  <div className="ornament-divider ornament-divider--compact" aria-hidden="true">
                    <Image
                      src="/images/adorno-verde.webp"
                      alt=""
                      width={160}
                      height={34}
                      loading="lazy"
                    />
                  </div>
                  <p className="pass-ticket__note">¡Los esperamos con mucha alegría!</p>
                </div>
              </RevealSection>
            )}

            <RevealSection className="container">
              <CountdownCard />
            </RevealSection>

            <RevealSection className="container">
              <div className="section-heading section-heading--floral">
                <span className="floral-accent" aria-hidden="true">
                  <Image src="/images/rosa.webp" alt="" width={42} height={36} loading="lazy" />
                </span>
                <div>
                  <span className="section-kicker section-kicker--light">Detalles del evento</span>
                  <h2 className="section-title">¿Dónde y Cuándo?</h2>
                </div>
                <span className="floral-accent floral-accent--flip" aria-hidden="true">
                  <Image src="/images/rosa.webp" alt="" width={42} height={36} loading="lazy" />
                </span>
              </div>

              <div className="paper-card venue-card">
                <h3 className="venue-card__title">Celebración</h3>

                <ul className="itinerary">
                  <li className="itinerary__item">
                    <span className="itinerary__icon">
                      <CalendarIcon size={20} />
                    </span>
                    <div>
                      <strong className="itinerary__label">Fecha</strong>
                      <p className="itinerary__value">{EVENT_DETAILS.dateLong}</p>
                    </div>
                  </li>

                  <li className="itinerary__item">
                    <span className="itinerary__icon itinerary__icon--rose">
                      <RingsIcon size={20} />
                    </span>
                    <div>
                      <strong className="itinerary__label">Ceremonia Civil</strong>
                      <p className="itinerary__value">{EVENT_DETAILS.ceremonyTime}</p>
                    </div>
                  </li>

                  <li className="itinerary__item">
                    <span className="itinerary__icon">
                      <UtensilsIcon size={20} />
                    </span>
                    <div>
                      <strong className="itinerary__label">Comida</strong>
                      <p className="itinerary__value">{EVENT_DETAILS.receptionTime}</p>
                    </div>
                  </li>

                  <li className="itinerary__item">
                    <span className="itinerary__icon itinerary__icon--rose">
                      <VenueIcon size={20} />
                    </span>
                    <div>
                      <strong className="itinerary__label">{EVENT_DETAILS.venueName}</strong>
                      <p className="itinerary__value">{EVENT_DETAILS.venueNote}</p>
                    </div>
                  </li>

                  <li className="itinerary__item">
                    <span className="itinerary__icon">
                      <PinIcon size={20} />
                    </span>
                    <div>
                      <strong className="itinerary__label">Dirección</strong>
                      <p className="itinerary__value">{EVENT_DETAILS.address}</p>
                    </div>
                  </li>
                </ul>

                <div className="map-frame">
                  <iframe
                    src={EVENT_DETAILS.mapsEmbedUrl}
                    title="Ubicación de Salón Babilonia en Google Maps"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>

                <div className="venue-card__actions">
                  <a
                    className="btn btn--primary"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={EVENT_DETAILS.mapsUrl}
                  >
                    Cómo llegar
                  </a>
                  <a
                    className="btn btn--outline"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={EVENT_DETAILS.calendarUrl}
                  >
                    Agregar al calendario
                  </a>
                </div>
              </div>
            </RevealSection>

            <RevealSection className="container">
              <GalleryLightbox />
            </RevealSection>
          </main>

          <footer className="footer">
            <div className="footer__inner">
              <p className="footer__names">
                Diana <span>&amp;</span> {groomName}
              </p>
              <p className="footer__date">{EVENT_DETAILS.dateDisplay}</p>
              <button
                type="button"
                className="footer__top"
                onClick={scrollToTop}
                aria-label="Volver al inicio"
              >
                <ArrowUpIcon size={15} />
                <span>Volver arriba</span>
              </button>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
