import Image from 'next/image';
import { useCountdown } from '../hooks/useCountdown';
import { WEDDING_DATE_ISO } from '../data/invitados';
import { HeartIcon } from './Icons';

function pad(value) {
  return String(value).padStart(2, '0');
}

function formatNumber(value) {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function pluralYears(count) {
  return `${count} ${count === 1 ? 'año' : 'años'}`;
}

export default function CountdownCard() {
  const time = useCountdown(WEDDING_DATE_ISO);
  const isAnniversaryCountdown = time?.status === 'anniversary_countdown';

  let kicker = 'Próximo aniversario';
  let title = 'Cuenta regresiva';

  if (isAnniversaryCountdown) {
    kicker = time.isEve
      ? '¡Mañana es nuestro aniversario!'
      : `Próximo aniversario · ${time.nextAnniversaryLabel}`;
    title = `Para cumplir ${pluralYears(time.nextYears)} juntos`;
  } else if (time?.status === 'upcoming') {
    kicker = 'Cuenta regresiva';
    title = 'Faltan tan solo';
  }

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
      ) : time?.status === 'anniversary_today' ? (
        <div className="countdown-anniversary" aria-live="polite">
          <span className="section-kicker">{time.anniversaryDateLabel}</span>
          <h2 className="countdown-card__headline">
            ¡Feliz aniversario<span className="accent-rose">!</span>
          </h2>
          <p className="countdown-anniversary__message">
            Hoy cumplimos{' '}
            <strong className="accent-rose">{pluralYears(time.yearsCompleted)}</strong> de casados
          </p>
          <p className="countdown-meta">
            <HeartIcon size={13} />
            <span>
              {formatNumber(time.totalDaysMarried)} días juntos · Desde nuestra boda
            </span>
          </p>
        </div>
      ) : (
        <>
          <span className="section-kicker">{kicker}</span>
          <h2 className="paper-card__title">{title}</h2>

          <div className="countdown-grid" aria-live="polite">
            <div className="countdown-tile">
              <span className="countdown-tile__value">{time ? time.days : '--'}</span>
              <span className="countdown-tile__label">
                {time?.days === 1 ? 'Día' : 'Días'}
              </span>
            </div>
            <div className="countdown-tile">
              <span className="countdown-tile__value">{time ? pad(time.hours) : '--'}</span>
              <span className="countdown-tile__label">
                {time?.hours === 1 ? 'Hora' : 'Horas'}
              </span>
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

          {isAnniversaryCountdown && (
            <p className="countdown-meta">
              <HeartIcon size={13} />
              <span>
                {time.yearsMarried > 0
                  ? `${pluralYears(time.yearsMarried)} de casados · ${formatNumber(time.totalDaysMarried)} días juntos`
                  : `${formatNumber(time.totalDaysMarried)} días juntos desde nuestra boda`}
              </span>
            </p>
          )}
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
