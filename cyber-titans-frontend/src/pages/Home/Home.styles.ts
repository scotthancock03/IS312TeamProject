// src/pages/Home/Home.styles.ts
import { alpha, styled } from '@mui/material/styles';
import { Box, Typography } from '@mui/material';
import {
  CarouselWrapper as SharedCarouselWrapper,
  ContentCard,
  SHORT_LANDSCAPE,
} from '../../styles/shared.styles';

export { PageContainer } from '../../styles/shared.styles';

export const CarouselWrapper = styled(SharedCarouselWrapper)(({ theme }) => ({
  position: 'relative',
  overflow: 'hidden',
  justifyContent: 'center',
  backgroundColor: theme.palette.background.default,
  [SHORT_LANDSCAPE]: {
    flex: '0 0 auto',
    height: '210px',
  },
}));

export const CarouselImage = styled('img')({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: 'center 75%',
  display: 'block',
});

export const CarouselOverlay = styled(Box)(({ theme }) => {
  const bg = theme.palette.background.default;
  return {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    background: `linear-gradient(180deg, ${alpha(bg, 0.3)} 0%, ${alpha(bg, 0.75)} 100%)`,
    paddingLeft: theme.spacing(5),
    paddingRight: theme.spacing(5),
    [theme.breakpoints.up('sm')]: {
      paddingLeft: theme.spacing(7),
      paddingRight: theme.spacing(7),
    },
    [theme.breakpoints.up('md')]: {
      paddingLeft: theme.spacing(6),
      paddingRight: theme.spacing(6),
    },
  };
});

export const CarouselTitle = styled(Typography)(({ theme }) => ({
  color: theme.palette.primary.main,
  fontWeight: 800,
  letterSpacing: '0.08em',
  textShadow: `0 0 18px ${alpha(theme.palette.primary.main, 0.35)}`,
  fontSize: '1.1rem',
  lineHeight: 1.15,
  [theme.breakpoints.up('sm')]: { fontSize: '1.55rem' },
  [theme.breakpoints.up('md')]: { fontSize: 'clamp(1.4rem, 3vw, 2.6rem)' },
}));

export const CarouselSubtitle = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  marginTop: theme.spacing(0.5),
  maxWidth: '700px',
  fontSize: '0.7rem',
  lineHeight: 1.25,
  [theme.breakpoints.up('sm')]: { fontSize: '0.88rem' },
  [theme.breakpoints.up('md')]: { fontSize: '1rem' },
}));

export const DotContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '8px',
  padding: '0.4vh 0',
  flexShrink: 0,
  [theme.breakpoints.down('md')]: { gap: '6px' },
}));

interface DotProps {
  active?: boolean;
}

export const PaginationDot = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'active',
})<DotProps>(({ theme, active }) => ({
  width: active ? '22px' : '8px',
  height: '8px',
  borderRadius: '999px',
  cursor: 'pointer',
  transition: 'all 0.25s ease',
  backgroundColor: active ? theme.palette.primary.main : alpha(theme.palette.primary.main, 0.25),
}));

export const PreviewGrid = styled(Box)(({ theme }) => ({
  // KE: Three-column layout for the simplified home navigation cards.
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: '1.5vw',
  flexShrink: 0,
  [theme.breakpoints.down('sm')]: {
    gap: '8px',
  },
}));

interface PreviewCardProps {
  $static?: boolean;
}

export const PreviewCard = styled(ContentCard, {
  shouldForwardProp: (prop) => prop !== '$static',
})<PreviewCardProps>(({ theme, $static }) => ({
  // KE: Shared card sizing and states for links and the static Patch Notes card.
  minHeight: '72px',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '10px 14px',
  textAlign: 'center',
  cursor: $static ? 'default' : 'pointer',
  transition: 'border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease',
  [theme.breakpoints.down('md')]: {
    minHeight: '58px',
    padding: '8px 6px',
  },
  [SHORT_LANDSCAPE]: {
    minHeight: '52px',
  },
  ...(!$static && {
    '&:hover': {
      borderColor: theme.palette.primary.main,
      boxShadow: `0 0 16px ${alpha(theme.palette.primary.main, 0.14)}`,
      transform: 'translateY(-1px)',
    },
  }),
}));

// KE: Main label style used in the bottom home cards.
export const PreviewTitle = styled(Typography)(({ theme }) => ({
  color: theme.palette.primary.main,
  fontWeight: 800,
  lineHeight: 1.1,
  letterSpacing: '0.07em',
  textTransform: 'uppercase',
  fontSize: '1.05rem',
  [theme.breakpoints.down('sm')]: { fontSize: '0.72rem' },
}));

// KE: Supporting release text style for Patch Notes.
export const PreviewSubtitle = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  marginTop: '4px',
  fontWeight: 700,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  [theme.breakpoints.down('sm')]: { fontSize: '0.58rem' },
}));