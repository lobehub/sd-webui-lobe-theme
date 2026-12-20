import { Logo as LobeLogo } from '@lobehub/ui';
import isEqual from 'fast-deep-equal';
import { type CSSProperties, memo } from 'react';

import { cdnUrl } from '@/app/assets';
import { GITHUB_REPO_URL } from '@/const/url';
import { type WebuiSetting, selectors, useAppStore } from '@/store';

import CustomLogo from './CustomLogo';
import KitchenLogo from './KitchenLogo';
import MarkLogo from './MarkLogo';

export interface LogoProps {
  /** Only the mark, no wordmark: for narrow places such as the side rail. */
  compact?: boolean;
  /** Settings to draw with instead of the saved ones: the live preview in Theme Settings. */
  preview?: Partial<WebuiSetting>;
  size?: number;
  style?: CSSProperties;
}

const LogoMark = memo<LogoProps>(({ compact, preview, size = 32, style }) => {
  const saved = useAppStore(selectors.currentSetting, isEqual);
  const themeMode = useAppStore(selectors.themeMode);
  const setting = preview ? { ...saved, ...preview } : saved;

  if (setting.logoType === 'kitchen') {
    // the Kitchen logo is a wordmark: in a narrow place, the theme's own mark instead
    if (compact) return <MarkLogo size={size} style={style} type="icon" />;
    return <KitchenLogo size={size * 0.75} style={style} themeMode={themeMode} />;
  }

  if (setting.logoType === 'none') return null;

  if (setting.logoType === 'mark' || setting.logoType === 'wordmark') {
    return <MarkLogo size={size} style={style} type={compact ? 'icon' : setting.logoType} />;
  }

  if (setting.logoType === 'custom') {
    return (
      <CustomLogo
        compact={compact}
        logoCustomTitle={setting.logoCustomTitle}
        logoCustomUrl={setting.logoCustomUrl}
        size={size}
        style={style}
      />
    );
  }

  if (compact) {
    // the 3D mark from the theme's own assets (the component's 3D type loads it from a fixed CDN)
    const src = cdnUrl({ path: 'assets/logo-3d.webp', pkg: '@lobehub/assets-logo', version: '1.0.0' });
    return <img alt="LobeHub" height={size} src={src} style={style} width={size} />;
  }

  return (
    <LobeLogo
      extra={
        <a
          href={GITHUB_REPO_URL}
          rel="noreferrer"
          style={{ color: 'inherit', fontWeight: 400 }}
          target="_blank"
        >
          SD
        </a>
      }
      size={size}
      style={style}
      type="combine"
    />
  );
});

/** The chosen logo, at the chosen size, with the chosen space around it. */
const Logo = memo<LogoProps>(({ compact, preview, size = 32, style }) => {
  const saved = useAppStore(selectors.currentSetting, isEqual);
  const setting = preview ? { ...saved, ...preview } : saved;
  const scale = Math.min(200, Math.max(50, Number(setting.logoSize) || 100)) / 100;
  const spacing = Math.min(48, Math.max(0, Number(setting.logoSpacing) || 0));
  // the rail is narrow: there the logo may shrink but not grow past it
  const scaled = Math.round(size * (compact ? Math.min(scale, 1.25) : scale));
  const mark = <LogoMark compact={compact} preview={preview} size={scaled} style={style} />;
  if (!spacing) return mark;
  return (
    <span style={{ display: 'inline-flex', [compact ? 'marginBlock' : 'marginInline']: spacing }}>{mark}</span>
  );
});

export default Logo;
