import { useEffect, useState } from 'react';

const MONTHS_ES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

function parseCalendarDate(isoDate) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(isoDate || '');
  if (match) {
    return {
      year: Number(match[1]),
      month: Number(match[2]) - 1,
      day: Number(match[3]),
    };
  }
  const parsed = new Date(isoDate);
  return {
    year: parsed.getFullYear(),
    month: parsed.getMonth(),
    day: parsed.getDate(),
  };
}

function splitDuration(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

export function calculateCountdownState(isoDate, now = new Date()) {
  const { year: weddingYear, month: weddingMonth, day: weddingDay } = parseCalendarDate(isoDate);
  const nowYear = now.getFullYear();
  const nowMonth = now.getMonth();
  const nowDay = now.getDate();

  const weddingDayStart = new Date(weddingYear, weddingMonth, weddingDay, 0, 0, 0, 0);

  if (nowYear === weddingYear && nowMonth === weddingMonth && nowDay === weddingDay) {
    return { status: 'today', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  if (now.getTime() < weddingDayStart.getTime()) {
    const tomorrow = new Date(nowYear, nowMonth, nowDay + 1);
    if (
      tomorrow.getFullYear() === weddingYear &&
      tomorrow.getMonth() === weddingMonth &&
      tomorrow.getDate() === weddingDay
    ) {
      return { status: 'tomorrow', days: 1, hours: 0, minutes: 0, seconds: 0 };
    }

    const targetMs = Date.parse(isoDate);
    return {
      status: 'upcoming',
      ...splitDuration(targetMs - now.getTime()),
    };
  }

  const todayUtc = Date.UTC(nowYear, nowMonth, nowDay);
  const weddingUtc = Date.UTC(weddingYear, weddingMonth, weddingDay);
  const totalDaysMarried = Math.max(0, Math.floor((todayUtc - weddingUtc) / 86400000));

  if (nowMonth === weddingMonth && nowDay === weddingDay && nowYear > weddingYear) {
    return {
      status: 'anniversary_today',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      yearsCompleted: nowYear - weddingYear,
      currentYear: nowYear,
      anniversaryDateLabel: `${weddingDay} de ${MONTHS_ES[weddingMonth]} de ${nowYear}`,
      totalDaysMarried,
    };
  }

  const passedThisYear =
    nowMonth > weddingMonth || (nowMonth === weddingMonth && nowDay > weddingDay);
  const nextAnniversaryYear = passedThisYear ? nowYear + 1 : nowYear;
  const nextAnniversaryDate = new Date(nextAnniversaryYear, weddingMonth, weddingDay, 0, 0, 0, 0);
  const nextYears = nextAnniversaryYear - weddingYear;
  const yearsMarried = Math.max(0, nextYears - 1);

  const tomorrow = new Date(nowYear, nowMonth, nowDay + 1);
  const isEve =
    tomorrow.getFullYear() === nextAnniversaryYear &&
    tomorrow.getMonth() === weddingMonth &&
    tomorrow.getDate() === weddingDay;

  return {
    status: 'anniversary_countdown',
    ...splitDuration(nextAnniversaryDate.getTime() - now.getTime()),
    nextAnniversaryYear,
    nextAnniversaryLabel: `${weddingDay} de ${MONTHS_ES[weddingMonth]} de ${nextAnniversaryYear}`,
    nextYears,
    yearsMarried,
    totalDaysMarried,
    isEve,
  };
}

export function useCountdown(isoDate) {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    setTimeLeft(calculateCountdownState(isoDate));
    const id = setInterval(() => {
      setTimeLeft(calculateCountdownState(isoDate));
    }, 1000);

    return () => clearInterval(id);
  }, [isoDate]);

  return timeLeft;
}
