import { useState } from 'react';
import Image from 'next/image';
import { EVENT_DETAILS } from '../data/invitados';
import { HeartIcon } from './Icons';

export default function EnvelopeIntro({
  invitado,
  codeReady,
  opening,
  onOpen,
  onManualCode,
  onPreviewGeneral,
}) {
  const [codeInput, setCodeInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = onManualCode(codeInput);
    if (!ok) {
      setErrorMsg('Código no encontrado. Verifica tu enlace o contáctanos.');
    } else {
      setErrorMsg('');
    }
  };

  const monogram = invitado?.novio ? 'D & E' : 'D & C';

  return (
    <div className={`intro ${opening ? 'intro--opening' : ''}`}>
      <div className="intro__backdrop" aria-hidden="true">
        <Image
          src="/images/hero.webp"
          alt=""
          fill
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: 'center 30%' }}
          priority
          quality={65}
        />
        <div className="intro__scrim" />
      </div>

      {!codeReady ? (
        <div className="intro__loader" aria-label="Cargando invitación" />
      ) : invitado ? (
        <div className="intro__content">
          <p className="intro__eyebrow">Tienes una invitación especial</p>

          <button
            type="button"
            className={`envelope ${opening ? 'envelope--open' : ''}`}
            onClick={onOpen}
            aria-label={`Abrir invitación para ${invitado.tipo ? `${invitado.tipo} ` : ''}${invitado.familia}`}
          >
            <span className="envelope__flap" aria-hidden="true" />
            <span className="envelope__border" aria-hidden="true" />

            <span className="envelope__seal" aria-hidden="true">
              <HeartIcon size={14} />
              <span className="envelope__monogram">{monogram}</span>
            </span>

            <span className="envelope__recipient">
              <span className="envelope__label">
                {invitado.tipo ? `Para ${invitado.tipo}` : 'Para'}
              </span>
              <span className="envelope__name">{invitado.familia}</span>
            </span>
          </button>

          <p className="intro__hint">Toca el sobre para abrir</p>
        </div>
      ) : (
        <div className="access-card">
          <span className="access-card__badge">Nuestra Boda</span>
          <h1 className="access-card__title">Diana &amp; Cano</h1>
          <p className="access-card__text">
            Tu enlace de invitación está incompleto. Ingresa tu código personal o solicita ayuda.
          </p>

          <form className="access-card__form" onSubmit={handleSubmit}>
            <label htmlFor="guest-code" className="sr-only">
              Código de invitación
            </label>
            <input
              id="guest-code"
              type="text"
              value={codeInput}
              onChange={(e) => {
                setCodeInput(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              placeholder="Ej. 012canbah"
              autoComplete="off"
              className="access-card__input"
            />
            <button type="submit" className="btn btn--primary">
              Abrir mi invitación
            </button>
          </form>

          {errorMsg && <p className="access-card__error" role="alert">{errorMsg}</p>}

          <div className="access-card__actions">
            <a className="access-card__phone" href={`tel:${EVENT_DETAILS.helpPhone}`}>
              ¿Necesitas ayuda? Llama al {EVENT_DETAILS.helpPhoneDisplay}
            </a>
            <button
              type="button"
              className="access-card__preview"
              onClick={onPreviewGeneral}
            >
              Ver invitación general
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
