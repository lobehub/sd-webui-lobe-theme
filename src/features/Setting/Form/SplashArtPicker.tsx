import { createStyles } from 'antd-style';
import { memo } from 'react';
import { useTranslation } from 'react-i18next';

import type { WebuiSetting } from '@/store';

type Art = WebuiSetting['splashBackground'];

const A = '#7c6cff';
const B = '#22d3ee';

/** Small stand-ins for each art, in sample colours (the splash uses yours). */
const THUMBS: Record<Art, string> = {
  aurora: `radial-gradient(45% 60% at 25% 35%, ${A}cc, transparent 70%), radial-gradient(50% 60% at 80% 70%, ${B}aa, transparent 70%), #07070b`,
  bokeh: `radial-gradient(circle at 20% 70%, ${A}aa 0 7%, transparent 9%), radial-gradient(circle at 70% 40%, ${B}99 0 11%, transparent 13%), radial-gradient(circle at 45% 25%, ${A}66 0 5%, transparent 7%), radial-gradient(circle at 85% 80%, ${B}66 0 6%, transparent 8%), #0a0a10`,
  horizon: `radial-gradient(22% 38% at 50% 48%, ${B}, ${A} 70%, transparent 72%), repeating-linear-gradient(90deg, ${B}88 0 1px, transparent 1px 12px) 0 60% / 100% 40% no-repeat, linear-gradient(180deg, #05040b, ${A}55 58%, #05040b 60%)`,
  image: `repeating-conic-gradient(#2a2a30 0 25%, #1c1c22 0 50%) 0 0 / 14px 14px`,
  mesh: `conic-gradient(from 210deg at 50% 50%, ${A}, ${B}, #1d1740, ${A})`,
  minimal: `radial-gradient(60% 60% at 50% 45%, ${A}44, #07070b 70%)`,
  nebula: `radial-gradient(1px 1px at 20% 30%, #fff, transparent), radial-gradient(1px 1px at 70% 20%, #fff, transparent), radial-gradient(1px 1px at 40% 80%, #fff, transparent), radial-gradient(1px 1px at 85% 65%, #fff, transparent), radial-gradient(30% 35% at 35% 45%, ${A}88, transparent 70%), radial-gradient(28% 30% at 68% 58%, ${B}66, transparent 70%), #04040a`,
  waves: `radial-gradient(120% 40% at 50% 100%, ${A}cc 40%, transparent 41%), radial-gradient(90% 40% at 20% 100%, ${B}aa 45%, transparent 46%), linear-gradient(180deg, #06060c, ${A}33)`,
};

export const SPLASH_ARTS: Art[] = ['aurora', 'mesh', 'minimal', 'nebula', 'waves', 'horizon', 'bokeh', 'image'];

const useStyles = createStyles(({ css, token }) => ({
  active: css`
    border-color: ${token.colorPrimary} !important;
    box-shadow: 0 0 0 1px ${token.colorPrimary};
  `,
  card: css`
    cursor: pointer;
    display: flex;
    flex-direction: column;
    gap: 5px;
    width: 100% !important;
    min-width: 0 !important;
    height: auto !important;
    padding: 4px !important;
    background: ${token.colorFillQuaternary};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadiusLG}px;
    transition: border-color 150ms ${token.motionEaseOut};
    &:hover {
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
    grid-template-columns: repeat(4, 84px);
    gap: 6px;
    justify-content: end;
  `,
  thumb: css`
    height: 46px;
    border-radius: ${token.borderRadius}px;
  `,
}));

interface Props {
  onChange?: (value: Art) => void;
  value?: Art;
}

const SplashArtPicker = memo<Props>(({ value, onChange }) => {
  const { styles, cx } = useStyles();
  const { t } = useTranslation();
  return (
    <div className={styles.list}>
      {SPLASH_ARTS.map((art) => (
        <button
          className={cx(styles.card, value === art && styles.active)}
          key={art}
          onClick={() => onChange?.(art)}
          type={'button'}
        >
          <div className={styles.thumb} style={{ background: THUMBS[art] }} />
          <span className={styles.label}>{t(`setting.splashBackground.${art}` as any) as string}</span>
        </button>
      ))}
    </div>
  );
});

export default SplashArtPicker;
