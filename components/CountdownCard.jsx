import Image from 'next/image';
import { useCountdown } from '../hooks/useCountdown';
import { WEDDING_DATE_ISO } from '../data/invitados';
import { HeartIcon } from './Icons';

function pad(value) {
  return String(value).padStart(2, '0');
}

export default function CountdownCard() {
  const time = useCountdown(WEDDING_DATE_ISO);

  return (
    <div className="paper-card countdown-card">
      {time?.status === 'tomorrow' ? (
        <p className="countdown-card__headline">
          ¡Te esperamos <span className="accent-rose">mañana</span>!
        </p>
      ) : time?.status === 'today' ? (
        <p className="countdown-card__headline">
          ¡Es hoy<span className="accent-rose">,</span> es hoy<span className="accent-rose">!</span>
        </p>
      ) : (
        <>
          <span className="section-kicker">
            {time?.status === 'celebrated' ? 'Celebrando juntos desde aquel gran día' : 'Cuenta regresiva'}
          </span>
          <h2 className="paper-card__title">
            {time?.status === 'celebrated' ? 'Nuestro tiempo juntos' : 'Faltan tan solo'}
          </h2>

          <div className="countdown-grid" aria-live="polite">
            <div className="countdown-tile">
              <span className="countdown-tile__value">{time ? time.days : '--'}</span>
              <span className="countdown-tile__label">Días</span>
            </div>
            <div className="countdown-tile">
              <span className="countdown-tile__value">{time ? pad(time.hours) : '--'}</span>
              <span className="countdown-tile__label">Horas</span>
            </div>
            <div className="countdown-tile">
              <span className="countdown-tile__value">{time ? pad(time.minutes) : '--'}</span>
              <span className="countdown-tile__label">Min</span>
            </div>
            <div className="countdown-tile">
              <span className="countdown-tile__value">{time ? pad(time.seconds) : '--'}</span>
              <span className="countdown-tile__label">Seg</span>
            </div>
          </div>
        </>
      )}

      <div className="couple-stage" aria-hidden="true">
        <div className="couple-stage__figure couple-stage__figure--bride">
          <Image src="/images/novia.webp" alt="" width={84} height={129} loading="lazy" />
        </div>
        <div className="couple-stage__heart">
          <HeartIcon size={20} />
        </div>
        <div className="couple-stage__figure couple-stage__figure--groom">
          <Image src="/images/novio.webp" alt="" width={68} height={141} loading="lazy" />
        </div>
      </div>
    </div>
  );
}
