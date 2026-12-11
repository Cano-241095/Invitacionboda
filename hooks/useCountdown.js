import { useEffect, useState } from 'react';

function calculateState(targetMs) {
  const now = new Date();
  const target = new Date(targetMs);
  const diff = targetMs - now.getTime();

  const sameYear = now.getFullYear() === target.getFullYear();
  const sameMonth = now.getMonth() === target.getMonth();
  const dayDiff = target.getDate() - now.getDate();

  if (sameYear && sameMonth && dayDiff === 1) {
    return { status: 'tomorrow', days: 1, hours: 0, minutes: 0, seconds: 0 };
  }

  if (sameYear && sameMonth && dayDiff === 0) {
    return { status: 'today', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const absDiff = Math.abs(diff);
  const totalSeconds = Math.floor(absDiff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    status: diff > 0 ? 'upcoming' : 'celebrated',
    days,
    hours,
    minutes,
    seconds,
  };
}

export function useCountdown(isoDate) {
  const targetMs = Date.parse(isoDate);
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    setTimeLeft(calculateState(targetMs));
    const id = setInterval(() => {
      setTimeLeft(calculateState(targetMs));
    }, 1000);

    return () => clearInterval(id);
  }, [targetMs]);

  return timeLeft;
}
