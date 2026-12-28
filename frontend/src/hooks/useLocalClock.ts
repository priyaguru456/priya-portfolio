import { useEffect, useState } from 'react';

function formatIstTime(date: Date): string {
  return new Intl.DateTimeFormat('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata',
  }).format(date);
}

export function useLocalClock(): string {
  const [timeString, setTimeString] = useState<string>(() => formatIstTime(new Date()));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeString(formatIstTime(new Date()));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return timeString;
}
