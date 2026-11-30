import { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { releaseCountdownSx } from '../styles/shared.styles';

const RELEASE_UTC_MS = Date.UTC(2027, 5, 1, 0, 0, 0);

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
}

function getUtcCountdown(): CountdownState {
  const diff = Math.max(0, RELEASE_UTC_MS - Date.now());

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
  };
}

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

export interface ReleaseCountdownProps {
  compact?: boolean;
}

export default function ReleaseCountdown({ compact = false }: Readonly<ReleaseCountdownProps>) {
  const [countdown, setCountdown] = useState<CountdownState>(() => getUtcCountdown());

  useEffect(() => {
    setCountdown(getUtcCountdown());
    // Update every 30 seconds. KE
    const timer = window.setInterval(() => {
      setCountdown(getUtcCountdown());
    }, 30 * 1000);

    return () => window.clearInterval(timer);
  }, []);

  // Styling to make each countdown unit prominent and easy to read. KE
  const unitSx = {
    display: 'inline-flex',
    alignItems: 'baseline',
    gap: 0.35,
  };

  const valueSx = {
    fontWeight: 900,
    fontSize: 'inherit',
    lineHeight: 1,
  };

  const labelSx = {
    fontSize: '0.58em',
    fontWeight: 800,
    letterSpacing: '0.08em',
  };

  return (
    <Box
      aria-label={`Countdown to June 1, 2027 UTC release: ${countdown.days} days, ${countdown.hours} hours, ${countdown.minutes} minutes`}
      sx={releaseCountdownSx(compact)}
    >
      <Box component="span" sx={{ mr: 0.75, fontSize: '0.62em', fontWeight: 800, letterSpacing: '0.12em' }}>
        {/* changed countdown heading  KE */}
        COUNTDOWN TO LAUNCH
      </Box>
      {/* The countdown displays only days, hours, and minutes. KE */}
      <Box component="span" sx={unitSx}>
        <Box component="span" sx={valueSx}>{countdown.days}</Box>
        <Box component="span" sx={labelSx}>D</Box>
      </Box>
      <Box component="span" sx={{ ...unitSx, ml: 0.75 }}>
        <Box component="span" sx={valueSx}>{pad2(countdown.hours)}</Box>
        <Box component="span" sx={labelSx}>H</Box>
      </Box>
      <Box component="span" sx={{ ...unitSx, ml: 0.75 }}>
        <Box component="span" sx={valueSx}>{pad2(countdown.minutes)}</Box>
        <Box component="span" sx={labelSx}>M</Box>
      </Box>
    </Box>
  );
}