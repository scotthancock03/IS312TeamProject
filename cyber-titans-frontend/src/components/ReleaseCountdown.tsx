import { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { releaseCountdownSx } from '../styles/shared.styles';

const RELEASE_UTC_MS = Date.UTC(2027, 5, 1, 0, 0, 0);

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  released: boolean;
}

function getUtcCountdown(): CountdownState {
  const diff = Math.max(0, RELEASE_UTC_MS - Date.now());

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    released: diff === 0,
  };
}

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

export interface ReleaseCountdownProps {
  compact?: boolean;
}

export default function ReleaseCountdown({ compact = false }: ReleaseCountdownProps) {
  const [countdown, setCountdown] = useState<CountdownState>(() => getUtcCountdown());

  useEffect(() => {
    setCountdown(getUtcCountdown());
    const timer = window.setInterval(() => {
      setCountdown(getUtcCountdown());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const dayText = `${countdown.days} ${countdown.days === 1 ? 'day' : 'days'}`;
  const hourText = `${pad2(countdown.hours)} ${countdown.hours === 1 ? 'hour' : 'hours'}`;

  const label = countdown.released
    ? 'OUT NOW (UTC)'
    : `${dayText}, ${hourText}, ${pad2(countdown.minutes)}m ${pad2(countdown.seconds)}s UTC`;

  return (
    <Box
      aria-label="Countdown to June 1, 2027 UTC release"
      sx={releaseCountdownSx(compact)}
    >
      {label}
    </Box>
  );
}