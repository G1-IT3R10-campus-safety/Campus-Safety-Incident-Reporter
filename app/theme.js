// Central design tokens — Safety Pine theme
export const COLORS = {
  primary: '#1F4E46',
  primaryDark: '#163832',
  primarySoft: '#E6F2EF',
  bg: '#F6F8FB',
  surface: '#FFFFFF',
  surfaceMuted: '#F1F5F9',
  border: '#DCE4EC',
  borderStrong: '#CBD5E1',
  text: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#64748B',
  white: '#FFFFFF',
  danger: '#B91C1C',
  dangerSoft: '#FEE2E2',
  status: {
    Open: { bg: '#FEF3C7', text: '#B45309' },
    'In Progress': { bg: '#DBEAFE', text: '#1D4ED8' },
    Resolved: { bg: '#D1FAE5', text: '#047857' },
  },
};

export const CATEGORIES = ['Hazard', 'Facility', 'Security', 'Medical'];
export const STATUSES = ['Open', 'In Progress', 'Resolved'];
