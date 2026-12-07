const COLORS = {
  PRIMARY: 'primary',
  INHERIT: 'inherit',
} as const;

const COLOR_VALUES = Object.values(COLORS);
const DEFAULT_COLOR = COLORS.PRIMARY;
const DEFAULT_ARIA_LABEL = 'Loading';

export {
  COLORS,
  COLOR_VALUES,
  DEFAULT_COLOR,
  DEFAULT_ARIA_LABEL,
};
