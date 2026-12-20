import { createStyles } from 'antd-style';
import { memo } from 'react';
import { useTranslation } from 'react-i18next';

import type { WebuiSetting } from '@/store';

export interface Palette {
  /** Card colours only: page, panel, text. */
  card: [string, string, string];
  colorMode: WebuiSetting['colorMode'];
  name: string;
  neutralColor?: string;
  primaryColor?: string;
  secondaryColor?: string;
}

/**
 * Ready-made looks: an accent, a tinted grey and a colour mode that go
 * together. Picking one only fills in those settings; each can still be
 * changed on its own below.
 */
export const PALETTES: Palette[] = [
  { card: ['#111111', '#1c1c1c', '#e5e5e5'], colorMode: 'mono', name: 'graphite', neutralColor: 'graphite' },
  {
    card: ['#0f1218', '#1a1f29', '#cfd8e3'],
    colorMode: 'tinted',
    name: 'nordic',
    neutralColor: 'navy',
    primaryColor: '#88c0d0',
    secondaryColor: '#a3be8c',
  },
  {
    card: ['#14110e', '#211c17', '#eadfd3'],
    colorMode: 'tinted',
    name: 'mocha',
    neutralColor: 'mocha',
    primaryColor: '#d4a373',
    secondaryColor: '#e9c46a',
  },
  {
    card: ['#0f1311', '#19201b', '#d6e2d9'],
    colorMode: 'tinted',
    name: 'sage',
    neutralColor: 'forest',
    primaryColor: '#84a98c',
    secondaryColor: '#d4c483',
  },
  {
    card: ['#0d0f1a', '#171a2b', '#d9dcf5'],
    colorMode: 'duotone',
    name: 'midnight',
    neutralColor: 'navy',
    primaryColor: '#6366f1',
    secondaryColor: '#22d3ee',
  },
  {
    card: ['#0c1416', '#152226', '#d3e8ec'],
    colorMode: 'duotone',
    name: 'lagoon',
    neutralColor: 'ocean',
    primaryColor: '#38bdf8',
    secondaryColor: '#34d399',
  },
  {
    card: ['#161012', '#241a1e', '#f0dbe2'],
    colorMode: 'tinted',
    name: 'rose',
    neutralColor: 'rose',
    primaryColor: '#f472b6',
    secondaryColor: '#c084fc',
  },
  {
    card: ['#141110', '#221d1b', '#ede3dc'],
    colorMode: 'duotone',
    name: 'ember',
    neutralColor: 'stone',
    primaryColor: '#fb923c',
    secondaryColor: '#f43f5e',
  },
  {
    card: ['#110e17', '#1d1826', '#e4dcf0'],
    colorMode: 'aurora',
    name: 'aurora',
    neutralColor: 'plum',
    primaryColor: '#8b5cf6',
    secondaryColor: '#14b8a6',
  },
  {
    card: ['#150f10', '#241a1b', '#f2e0dc'],
    colorMode: 'aurora',
    name: 'sunset',
    neutralColor: 'mocha',
    primaryColor: '#f43f5e',
    secondaryColor: '#f59e0b',
  },
  // the playful ones
  {
    card: ['#0e0e14', '#1a1a24', '#ececf4'],
    colorMode: 'spectrum',
    name: 'rainbow',
    neutralColor: 'zinc',
    primaryColor: '#a78bfa',
    secondaryColor: '#5ec8e5',
  },
  {
    card: ['#150f15', '#241a24', '#f6e3f0'],
    colorMode: 'duotone',
    name: 'candy',
    neutralColor: 'rose',
    primaryColor: '#f472b6',
    secondaryColor: '#5eead4',
  },
  {
    card: ['#0c1413', '#152321', '#dcefeb'],
    colorMode: 'aurora',
    name: 'tropical',
    neutralColor: 'ocean',
    primaryColor: '#ff7a59',
    secondaryColor: '#2dd4bf',
  },
  {
    card: ['#11130c', '#1c2015', '#eaf0da'],
    colorMode: 'duotone',
    name: 'citrus',
    neutralColor: 'forest',
    primaryColor: '#a3e635',
    secondaryColor: '#fb923c',
  },
  {
    card: ['#0f0b17', '#1b1428', '#efe2fa'],
    colorMode: 'aurora',
    name: 'synthwave',
    neutralColor: 'plum',
    primaryColor: '#e040fb',
    secondaryColor: '#22d3ee',
  },
];

/** The hues of Spectrum: one lightness and chroma, so no colour shouts. */
export const SPECTRUM = ['#f07a8a', '#f5a65b', '#e3cf5b', '#7fd18b', '#5ec8e5', '#8b9cf7', '#c08af0'];

const useStyles = createStyles(({ css, token }) => ({
  active: css`
    border-color: ${token.colorPrimary} !important;
    box-shadow: 0 0 0 1px ${token.colorPrimary};
  `,
  card: css`
    cursor: pointer;

    display: flex;
    flex-direction: column;
    gap: 6px;

    width: 100% !important;
    min-width: 0 !important;
    height: auto !important;
    padding: 5px !important;

    background: ${token.colorFillQuaternary};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadiusLG}px;

    transition:
      border-color 150ms ${token.motionEaseOut},
      transform 150ms ${token.motionEaseOut};

    &:hover {
      transform: translateY(-1px);
      border-color: ${token.colorBorder};
    }
  `,
  label: css`
    font-size: 12px;
    font-weight: 600;
    color: ${token.colorText};
    text-align: center;
  `,
  list: css`
    display: grid;
    grid-template-columns: repeat(5, 88px);
    gap: 6px;
    justify-content: end;
  `,
  mock: css`
    position: relative;

    overflow: hidden;
    display: flex;
    flex-direction: column;
    gap: 4px;

    height: 50px;
    padding: 6px;

    border-radius: ${token.borderRadius}px;
  `,
}));

const isActive = (p: Palette, s: Partial<WebuiSetting>) =>
  p.colorMode === s.colorMode &&
  (p.primaryColor || undefined) === (s.primaryColor || undefined) &&
  (p.neutralColor || undefined) === (s.neutralColor || undefined) &&
  (p.colorMode === 'mono' || p.colorMode === 'tinted' || p.colorMode === 'spectrum' || (p.secondaryColor || undefined) === (s.secondaryColor || undefined));

/** A tiny page: header line, a panel with a slider and a Generate button. */
const Mock = memo<{ palette: Palette }>(({ palette }) => {
  const { styles } = useStyles();
  const [page, panel, text] = palette.card;
  const a = palette.primaryColor || text;
  const spectrum = palette.colorMode === 'spectrum';
  const b = palette.colorMode === 'duotone' || palette.colorMode === 'aurora' ? palette.secondaryColor || a : a;
  const rainbow = `linear-gradient(110deg, ${SPECTRUM.join(', ')})`;
  const glow =
    palette.colorMode === 'aurora'
      ? `radial-gradient(60% 80% at 0% 0%, ${a}55, transparent), radial-gradient(60% 80% at 100% 100%, ${b}55, transparent), `
      : spectrum
        ? `radial-gradient(50% 70% at 0% 0%, ${SPECTRUM[0]}40, transparent), radial-gradient(50% 70% at 100% 0%, ${SPECTRUM[4]}40, transparent), radial-gradient(60% 70% at 50% 110%, ${SPECTRUM[2]}33, transparent), `
        : '';
  return (
    <div className={styles.mock} style={{ background: `${glow}${page}` }}>
      <div style={{ background: text, borderRadius: 2, height: 3, opacity: 0.5, width: '45%' }} />
      <div
        style={{
          alignItems: 'center',
          background: panel,
          border: `1px solid ${palette.colorMode === 'mono' ? '#ffffff14' : `${a}33`}`,
          borderRadius: 3,
          display: 'flex',
          flex: 1,
          gap: 5,
          padding: '0 5px',
        }}
      >
        <div style={{ background: `${text}22`, borderRadius: 2, flex: 1, height: 3, position: 'relative' }}>
          <div style={{ background: spectrum ? rainbow : b, borderRadius: 2, height: 3, width: '60%' }} />
        </div>
        <div
          style={{
            background: spectrum ? rainbow : b === a ? a : `linear-gradient(110deg, ${a}, ${b})`,
            borderRadius: 3,
            height: 12,
            width: 26,
          }}
        />
      </div>
    </div>
  );
});

interface PalettePickerProps {
  onPick: (p: Palette) => void;
  value: Partial<WebuiSetting>;
}

const PalettePicker = memo<PalettePickerProps>(({ value, onPick }) => {
  const { styles, cx } = useStyles();
  const { t } = useTranslation();
  return (
    <div className={styles.list}>
      {PALETTES.map((p) => (
        <button
          className={cx(styles.card, isActive(p, value) && styles.active)}
          key={p.name}
          onClick={() => onPick(p)}
          type={'button'}
        >
          <Mock palette={p} />
          <span className={styles.label}>{t(`setting.palette.${p.name}` as any) as string}</span>
        </button>
      ))}
    </div>
  );
});

export default PalettePicker;
