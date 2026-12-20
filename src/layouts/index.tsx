import {
  type DivProps,
  ThemeProvider,
  generateColorNeutralPalette,
  generateColorPalette,
} from '@lobehub/ui';
import { ConfigProvider } from 'antd';
import isEqual from 'fast-deep-equal';
import { adjustHue, mix } from 'polished';
import qs from 'query-string';
import { memo, useCallback, useEffect, useMemo } from 'react';

import { webfonts } from '@/app/assets';
import { neutralScaleFor, primaryScaleFor } from '@/features/Setting/data';
import { useIsDarkMode } from '@/hooks/useIsDarkMode';
import { selectors, useAppStore } from '@/store';
import { appearanceClasses, appearanceFontUrls, appearanceToken, appearanceVars } from '@/styles/appearance';
import { motionClasses, motionVars } from '@/styles/motion';
import { kitchenNeutral, kitchenPrimary } from '@/styles/kitchenColors';

const GlobalLayout = memo<DivProps>(({ children }) => {
  const { onSetThemeMode, themeMode } = useAppStore((st) => ({
    onInit: st.onInit,
    onSetThemeMode: st.onSetThemeMode,
    themeMode: st.themeMode,
  }));
  const setting = useAppStore(selectors.currentSetting, isEqual);
  const isDarkMode = useIsDarkMode();

  useEffect(() => {
    const queryTheme: any = String(qs.parseUrl(window.location.href).query.__theme || '');
    const mode = queryTheme === 'dark' || queryTheme === 'light' ? queryTheme : isDarkMode ? 'dark' : 'light';
    document.body.classList.remove('dark', 'light');
    document.body.classList.add(mode);
    onSetThemeMode(mode);
  }, [isDarkMode]);

  // Appearance options: body classes for the CSS that tokens cannot reach.
  useEffect(() => {
    const classes = [...appearanceClasses(setting), ...motionClasses(setting)];
    document.body.classList.forEach((c) => {
      if (/^lobe-(corner|density|surface|color|motion|layout)-/.test(c) && !classes.includes(c)) document.body.classList.remove(c);
    });
    document.body.classList.add(...classes);
  }, [
    setting.cornerStyle,
    setting.density,
    setting.surfaceStyle,
    setting.colorMode,
    setting.surfaceCustom,
    setting.motionLevel,
    setting.motionHoverLift,
    setting.motionPress,
    setting.motionPanels,
    setting.motionTabs,
    setting.resultSticky,
  ]);

  // Appearance numbers (surface sliders, font weight, icon stroke) as CSS variables.
  useEffect(() => {
    const vars = { ...appearanceVars(setting), ...motionVars(setting) };
    for (const name of [...document.body.style].filter((n) => n.startsWith('--lobe-'))) {
      if (!(name in vars) && !/^--lobe-(primary|secondary)$/.test(name)) document.body.style.removeProperty(name);
    }
    for (const [name, value] of Object.entries(vars)) document.body.style.setProperty(name, value);
  }, [
    setting.surfaceCustom,
    setting.surfaceOpacity,
    setting.surfaceBlur,
    setting.surfaceBorder,
    setting.surfaceShadow,
    setting.surfaceContrast,
    setting.fontWeight,
    setting.iconStroke,
    setting.progressBarHeight,
    setting.layoutGap,
    setting.studioWidth,
  ]);

  // The chosen fonts load even with "Web fonts" off: they are a deliberate choice.
  useEffect(() => {
    for (const href of appearanceFontUrls(setting)) {
      if (document.querySelector(`link[data-lobe-font="${href}"]`)) continue;
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      link.dataset.lobeFont = href;
      document.head.append(link);
    }
  }, [setting.fontFamily, setting.fontMono]);

  const appearance = useMemo(
    () => ({ inherit: true, token: appearanceToken(setting) }),
    [setting.cornerStyle, setting.density, setting.fontFamily, setting.fontMono, setting.fontSize, setting.lineHeight],
  );

  const genCustomToken = useCallback(({ token }: { token: Record<string, any> }) => {
    let primaryTokens = {};
    let neutralTokens = {};
    if (setting.primaryColor) {
      if (setting.primaryColor === 'kitchen') {
        primaryTokens = kitchenPrimary[themeMode];
      } else {
        const scale = primaryScaleFor(setting.primaryColor);
        if (scale) primaryTokens = generateColorPalette({ appearance: themeMode, scale: scale as any, type: 'Primary' });
      }
    }
    if (setting.neutralColor) {
      if (setting.neutralColor === 'kitchen') {
        neutralTokens = kitchenNeutral[themeMode];
      } else {
        const scale = neutralScaleFor(setting.neutralColor);
        if (scale) neutralTokens = generateColorNeutralPalette({ appearance: themeMode, scale: scale as any });
      }
    }

    // Colour modes. The primary as the page will show it, and a second accent:
    // the one picked, or the primary's complement.
    const mode = setting.colorMode || 'mono';
    const primary: string = (primaryTokens as any).colorPrimary || token.colorPrimary;
    let secondary = primary;
    let modeTokens: Record<string, string> = {};
    try {
      if (mode !== 'mono') {
        const scale = setting.secondaryColor ? primaryScaleFor(setting.secondaryColor) : undefined;
        secondary = scale ? scale[themeMode][9] : adjustHue(150, primary);
        if (mode === 'duotone' || mode === 'aurora' || mode === 'spectrum') {
          modeTokens = (scale
            ? generateColorPalette({ appearance: themeMode, scale: scale as any, type: 'Info' })
            : { colorInfo: secondary, colorInfoText: secondary, colorInfoTextHover: secondary }) as Record<string, string>;
        }
        if (mode === 'tinted' || mode === 'aurora') {
          // surfaces and fills take a little of the primary's hue: no longer plain grey
          const base = { ...token, ...neutralTokens } as Record<string, string>;
          const tint = (key: string, amount: number) => {
            if (base[key]) modeTokens[key] = mix(amount, primary, base[key]);
          };
          const strength = themeMode === 'dark' ? 1 : 0.6;
          tint('colorBgLayout', 0.05 * strength);
          tint('colorBgContainer', 0.07 * strength);
          tint('colorBgElevated', 0.08 * strength);
          tint('colorBorder', 0.14 * strength);
          tint('colorBorderSecondary', 0.12 * strength);
        }
      }
    } catch {
      // a colour polished cannot read: stay monochrome
      modeTokens = {};
    }
    document.body.style.setProperty('--lobe-primary', primary);
    document.body.style.setProperty('--lobe-secondary', secondary);

    // Appearance tokens here reach antd-style (createStyles, the Gradio
    // variables); the ConfigProvider below reaches antd's own components.
    return { ...primaryTokens, ...neutralTokens, ...modeTokens, ...appearanceToken(setting) };
  }, [
    setting.primaryColor,
    setting.neutralColor,
    setting.secondaryColor,
    setting.colorMode,
    themeMode,
    setting.cornerStyle,
    setting.density,
    setting.fontFamily,
    setting.fontMono,
    setting.fontSize,
    setting.lineHeight,
  ]);

  return (
    setting && (
      <ThemeProvider
        customToken={genCustomToken}
        enableWebfonts={setting.enableWebFont}
        themeMode={themeMode}
        webfonts={webfonts(setting.i18n)}
      >
        <ConfigProvider theme={appearance}>{children}</ConfigProvider>
      </ThemeProvider>
    )
  );
});

export default GlobalLayout;
