/**
 * Appearance options: corner style, density, fonts and surface style.
 *
 * Most of it is antd tokens (radius, control height, padding, font), handed
 * to a nested antd ConfigProvider in the global layout. The WebUI's own
 * Gradio variables are generated from the same tokens (styles/tokens.ts), so
 * Gradio blocks follow. What tokens cannot reach (hard-coded radii of Gradio
 * and extension widgets, glass panels) is CSS keyed on body classes.
 */
import { css } from 'antd-style';

import type { WebuiSetting } from '@/store';

export type CornerStyle = 'sharp' | 'soft' | 'round';
export type Density = 'comfortable' | 'balanced' | 'compact';
export type SurfaceStyle = 'flat' | 'glass' | 'elevated';

interface FontDef {
  /** Folder under assets/fonts (bundled, OFL); undefined for system/default. */
  dir?: string;
  /** CSS family name, undefined = the theme's default stack. */
  family?: string;
  label: string;
}

const EMOJI = '"Segoe UI Emoji","Segoe UI Symbol","Apple Color Emoji","Noto Color Emoji"';
const SYSTEM =
  'system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue","Noto Sans",Ubuntu,Cantarell,sans-serif';
const MONO_FALLBACK = 'ui-monospace,SFMono-Regular,"SF Mono",Menlo,Consolas,"Liberation Mono",monospace';

// Lists, not objects: the order is the order of the menu.
const FONT_LIST: [string, FontDef][] = [
  ['harmony', { label: 'HarmonyOS Sans' }],
  ['inter', { dir: 'inter', family: "'Inter Variable'", label: 'Inter' }],
  ['geist', { dir: 'geist', family: "'Geist Variable'", label: 'Geist' }],
  ['manrope', { dir: 'manrope', family: "'Manrope Variable'", label: 'Manrope' }],
  ['beVietnam', { dir: 'be-vietnam-pro', family: "'Be Vietnam Pro'", label: 'Be Vietnam Pro' }],
  ['system', { family: SYSTEM, label: 'System' }],
];

const MONO_FONT_LIST: [string, FontDef][] = [
  ['harmony', { label: 'Hack' }],
  ['geistMono', { dir: 'geist-mono', family: "'Geist Mono Variable'", label: 'Geist Mono' }],
  ['jetbrains', { dir: 'jetbrains-mono', family: "'JetBrains Mono Variable'", label: 'JetBrains Mono' }],
  ['system', { family: MONO_FALLBACK, label: 'System' }],
];

export const FONTS: Record<string, FontDef> = Object.fromEntries(FONT_LIST);
export const MONO_FONTS: Record<string, FontDef> = Object.fromEntries(MONO_FONT_LIST);
export const fontOptions = (mono: boolean) => (mono ? MONO_FONT_LIST : FONT_LIST);

const RADIUS: Record<CornerStyle, Record<string, number>> = {
  round: { borderRadius: 10, borderRadiusLG: 16, borderRadiusSM: 8, borderRadiusXS: 6 },
  sharp: { borderRadius: 2, borderRadiusLG: 2, borderRadiusSM: 1, borderRadiusXS: 0 },
  soft: {},
};

const DENSITY: Record<Density, Record<string, number>> = {
  balanced: {
    controlHeight: 32,
    controlHeightLG: 38,
    controlHeightSM: 26,
    margin: 14,
    marginLG: 20,
    marginSM: 10,
    marginXS: 7,
    padding: 14,
    paddingLG: 20,
    paddingMD: 16,
    paddingSM: 10,
    paddingXL: 26,
    paddingXS: 7,
  },
  comfortable: {},
  compact: {
    controlHeight: 30,
    controlHeightLG: 36,
    controlHeightSM: 24,
    margin: 12,
    marginLG: 18,
    marginSM: 8,
    marginXS: 6,
    padding: 12,
    paddingLG: 16,
    paddingMD: 14,
    paddingSM: 8,
    paddingXL: 20,
    paddingXS: 6,
  },
};

/** antd token overrides for the chosen appearance (empty = theme defaults). */
export const appearanceToken = (s: WebuiSetting) => {
  const token: Record<string, number | string> = {
    ...RADIUS[s.cornerStyle || 'soft'],
    ...DENSITY[s.density || 'comfortable'],
  };
  if (s.fontSize && s.fontSize !== 14) {
    token.fontSize = s.fontSize;
    token.fontSizeSM = Math.max(10, s.fontSize - 2);
    token.fontSizeLG = s.fontSize + 2;
    token.fontSizeXL = s.fontSize + 6;
  }
  if (s.lineHeight && s.lineHeight !== 1.57) token.lineHeight = s.lineHeight;
  const font = FONTS[s.fontFamily || 'harmony'];
  if (font?.family) token.fontFamily = `${font.family},${SYSTEM},${EMOJI}`;
  const mono = MONO_FONTS[s.fontMono || 'harmony'];
  if (mono?.family) token.fontFamilyCode = `${mono.family},${MONO_FALLBACK}`;
  return token;
};

/** Stylesheets of the bundled fonts in use. */
export const appearanceFontUrls = (s: WebuiSetting) =>
  [FONTS[s.fontFamily || 'harmony'], MONO_FONTS[s.fontMono || 'harmony']]
    .filter((f) => f?.dir)
    .map((f) => `/lobe/assets/fonts/${f!.dir}/css/index.css`);

/** Body classes the CSS below keys on. */
export const appearanceClasses = (s: WebuiSetting) => [
  `lobe-corner-${s.cornerStyle || 'soft'}`,
  `lobe-density-${s.density || 'comfortable'}`,
  `lobe-surface-${s.surfaceStyle || 'flat'}`,
  `lobe-color-${s.colorMode || 'mono'}`,
  ...(s.surfaceCustom ? ['lobe-surface-custom'] : []),
];

const clamp = (v: number | undefined, min: number, max: number, fallback: number) =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback;

const SHADOWS = [
  'none',
  '0 1px 2px rgb(0 0 0 / 10%), 0 4px 12px -8px rgb(0 0 0 / 30%)',
  '0 1px 2px rgb(0 0 0 / 12%), 0 8px 24px -12px rgb(0 0 0 / 40%)',
  '0 2px 4px rgb(0 0 0 / 16%), 0 16px 40px -16px rgb(0 0 0 / 55%)',
];

/** CSS variables on the body for what a body class cannot carry: numbers. */
export const appearanceVars = (s: WebuiSetting): Record<string, string> => {
  const vars: Record<string, string> = {
    '--lobe-font-weight': String(clamp(s.fontWeight, 300, 700, 400)),
    '--lobe-icon-stroke': String(clamp(s.iconStroke, 1, 3, 2)),
  };
  if (s.surfaceCustom) {
    vars['--lobe-surface-alpha'] = `${clamp(s.surfaceOpacity, 30, 100, 100)}%`;
    vars['--lobe-surface-blur'] = `${clamp(s.surfaceBlur, 0, 40, 0)}px`;
    vars['--lobe-surface-border'] = `${[0, 1, 2][clamp(s.surfaceBorder, 0, 2, 1)]}px`;
    vars['--lobe-surface-shadow'] = SHADOWS[clamp(s.surfaceShadow, 0, 3, 0)];
    // contrast: how much of the text colour the panels and their borders take
    const contrast = clamp(s.surfaceContrast, 0, 100, 30);
    vars['--lobe-surface-lift'] = `${(contrast * 0.08).toFixed(1)}%`;
    vars['--lobe-surface-edge'] = `${(4 + contrast * 0.2).toFixed(1)}%`;
  }
  return vars;
};

// what keeps its round ::before / ::after with sharp corners: radio dots, spinners, swatches
const KEEP_ROUND_PSEUDO = [
  '.ant-avatar',
  '.ant-badge-dot',
  '.ant-spin *',
  '.ant-radio',
  '.ant-radio *',
  "input[type='radio']",
  '.lobe-keep-round',
  '.lobe-keep-round *',
  "[class*='swatch']",
  "[class*='Swatch']",
  "[class*='spin']",
  "[class*='loader']",
  "[class*='loading']",
].join(', ');

export default () => css`
  /* ---- sharp corners: everything square except what must stay round. Switches go square
     too, track and knob, the theme's and the extensions' alike: a knob is often drawn
     with ::before or ::after, which the first rule does not reach. */
  body.lobe-corner-sharp
    *:not(
      .ant-avatar,
      .ant-badge-dot,
      .ant-spin-dot-item,
      input[type='radio'],
      .lobe-keep-round,
      .lobe-keep-round *,
      [class*='swatch'],
      [class*='Swatch']
    ) {
    border-radius: 0 !important;
  }

  body.lobe-corner-sharp *:not(${KEEP_ROUND_PSEUDO})::before,
  body.lobe-corner-sharp *:not(${KEEP_ROUND_PSEUDO})::after {
    border-radius: 0 !important;
  }

  /* ---- compact: Gradio parts the tokens do not reach */
  body.lobe-density-compact {
    --layout-gap: 8px;
    --form-gap-width: 1px;
    --block-padding: 8px 10px;
    --block-label-padding: 2px 8px;
    --input-padding: 6px;
    --size-2: 6px;
    --size-4: 12px;

    .label-wrap {
      padding-block: 2px !important;

      &.open {
        padding-bottom: 8px !important;
      }
    }

    .gradio-accordion,
    .input-accordion {
      padding-block: 8px !important;
    }

    .gradio-slider input[type='number'],
    .gradio-number input {
      height: 28px;
    }

    .tab-nav button,
    .tab-wrapper button {
      padding-block: 4px !important;
    }
  }

  /* ---- balanced: between compact and comfortable */
  body.lobe-density-balanced {
    --layout-gap: 12px;
    --block-padding: 12px 14px;
    --block-label-padding: 4px 10px;
    --input-padding: 8px;

    .label-wrap {
      padding-block: 4px !important;
    }

    .gradio-accordion,
    .input-accordion {
      padding-block: 12px !important;
    }

    .tab-nav button,
    .tab-wrapper button {
      padding-block: 6px !important;
    }
  }

  /* ---- typography and icons: weights the tokens have no slot for */
  body {
    font-weight: var(--lobe-font-weight, 400);
  }

  body svg.lucide,
  body .lucide {
    stroke-width: var(--lobe-icon-stroke, 2) !important;
  }

  /* ---- glass: frosted header and side panels (fixed areas only, so the
     blur does not repaint while the page scrolls) */
  body.lobe-surface-glass {
    .layout-header,
    header[class*='header'],
    .draggable-panel,
    .draggable-panel-container {
      background: color-mix(in srgb, var(--background-fill-secondary) 62%, transparent) !important;
      backdrop-filter: blur(18px) saturate(1.4);
    }

    .gradio-accordion,
    .input-accordion,
    .gradio-group,
    .gradio-box,
    .block.padded:not(.gradio-accordion *) {
      background: color-mix(in srgb, var(--background-fill-secondary) 72%, transparent) !important;
    }
  }

  /* ---- elevated: soft layered shadows and a hairline border (bento cards) */
  body.lobe-surface-elevated {
    .gradio-accordion,
    .input-accordion,
    .gradio-group,
    #txt2img_results,
    #img2img_results,
    .gradio-box {
      border: 1px solid color-mix(in srgb, var(--body-text-color) 8%, transparent) !important;
      box-shadow:
        0 1px 2px rgb(0 0 0 / 12%),
        0 8px 24px -12px rgb(0 0 0 / 35%) !important;
    }
  }

  /* ---- custom surfaces: the sliders override the style's own values.
     Panels: Gradio blocks, accordions, groups and the theme's side panels. */
  body.lobe-surface-custom {
    .gradio-accordion,
    .input-accordion,
    .gradio-group,
    .gradio-box,
    #txt2img_results,
    #img2img_results,
    .draggable-panel,
    .block.padded:not(.gradio-accordion *, .gradio-group *) {
      background: color-mix(
        in srgb,
        color-mix(in srgb, var(--background-fill-secondary), var(--body-text-color) var(--lobe-surface-lift, 2%))
          var(--lobe-surface-alpha, 100%),
        transparent
      ) !important;
      border: var(--lobe-surface-border, 1px) solid
        color-mix(in srgb, var(--body-text-color) var(--lobe-surface-edge, 10%), transparent) !important;
      box-shadow: var(--lobe-surface-shadow, none) !important;
    }

    .layout-header,
    header[class*='header'],
    .draggable-panel,
    .draggable-panel-container {
      backdrop-filter: blur(var(--lobe-surface-blur, 0)) saturate(1.3);
    }

    .gradio-accordion,
    .input-accordion,
    .gradio-group,
    #txt2img_results,
    #img2img_results {
      backdrop-filter: blur(var(--lobe-surface-blur, 0));
    }
  }

  /* ---- colour modes. html:root raises them over the tokens (styles/tokens.ts). */
  html:root body.lobe-color-duotone,
  html:root body.lobe-color-aurora,
  html:root body.lobe-color-spectrum {
    --slider-color: var(--lobe-secondary);
    --checkbox-background-color-selected: var(--lobe-secondary);
    --checkbox-border-color-selected: var(--lobe-secondary);
    --color-accent-soft: color-mix(in srgb, var(--lobe-secondary) 35%, transparent);

    .gradio-button.primary,
    button.primary,
    #txt2img_generate,
    #img2img_generate {
      background: linear-gradient(110deg, var(--lobe-primary), var(--lobe-secondary)) !important;
      border-color: transparent !important;
    }

    .tab-nav button.selected,
    .tab-wrapper button.selected {
      border-bottom-color: var(--lobe-secondary) !important;
    }
  }

  html:root body.lobe-color-aurora {
    background:
      radial-gradient(60vw 50vh at 8% -10%, color-mix(in srgb, var(--lobe-primary) 26%, transparent), transparent 70%),
      radial-gradient(55vw 55vh at 105% 110%, color-mix(in srgb, var(--lobe-secondary) 22%, transparent), transparent 70%),
      var(--body-background-fill) !important;
    background-attachment: fixed !important;

    #root,
    .gradio-container,
    gradio-app {
      background: transparent !important;
    }
  }

  /* let the glow show through the panels, unless the surfaces are set by hand */
  html:root body.lobe-color-aurora:not(.lobe-surface-custom) {
    .gradio-accordion,
    .input-accordion,
    .gradio-group,
    #txt2img_results,
    #img2img_results,
    .draggable-panel {
      background: color-mix(in srgb, var(--background-fill-secondary) 78%, transparent) !important;
      backdrop-filter: blur(12px);
    }
  }

  /* spectrum: seven hues of one lightness, so the rainbow stays calm */
  html:root body.lobe-color-spectrum {
    --lobe-r1: #f07a8a;
    --lobe-r2: #f5a65b;
    --lobe-r3: #e3cf5b;
    --lobe-r4: #7fd18b;
    --lobe-r5: #5ec8e5;
    --lobe-r6: #8b9cf7;
    --lobe-r7: #c08af0;
    --lobe-rainbow: linear-gradient(
      100deg,
      var(--lobe-r1),
      var(--lobe-r2),
      var(--lobe-r3),
      var(--lobe-r4),
      var(--lobe-r5),
      var(--lobe-r6),
      var(--lobe-r7)
    );

    background:
      radial-gradient(45vw 45vh at 0% 0%, color-mix(in srgb, var(--lobe-r1) 16%, transparent), transparent 70%),
      radial-gradient(45vw 45vh at 100% 0%, color-mix(in srgb, var(--lobe-r5) 16%, transparent), transparent 70%),
      radial-gradient(50vw 40vh at 100% 100%, color-mix(in srgb, var(--lobe-r7) 14%, transparent), transparent 70%),
      radial-gradient(50vw 40vh at 0% 100%, color-mix(in srgb, var(--lobe-r3) 12%, transparent), transparent 70%),
      var(--body-background-fill) !important;
    background-attachment: fixed !important;

    #root,
    .gradio-container,
    gradio-app {
      background: transparent !important;
    }

    /* a thin rainbow under the header */
    &::before {
      content: '';
      position: fixed;
      z-index: 1000;
      inset-block-start: 0;
      inset-inline: 0;
      height: 2px;
      background: var(--lobe-rainbow);
      opacity: 0.9;
    }

    .gradio-button.primary,
    button.primary,
    #txt2img_generate,
    #img2img_generate {
      color: #15131c !important;
      background: var(--lobe-rainbow) !important;
      background-size: 160% 100% !important;
      border-color: transparent !important;
      transition: background-position 600ms ease;

      &:hover {
        background-position: 100% 0 !important;
      }
    }

    /* every tab gets its own hue */
    .tab-nav button.selected,
    .tab-wrapper button.selected {
      border-bottom-color: var(--lobe-tab, var(--lobe-r5)) !important;
    }

    .tab-nav,
    .tab-wrapper [role='tablist'] {
      button:nth-child(7n + 1) { --lobe-tab: var(--lobe-r1); }
      button:nth-child(7n + 2) { --lobe-tab: var(--lobe-r2); }
      button:nth-child(7n + 3) { --lobe-tab: var(--lobe-r3); }
      button:nth-child(7n + 4) { --lobe-tab: var(--lobe-r4); }
      button:nth-child(7n + 5) { --lobe-tab: var(--lobe-r5); }
      button:nth-child(7n + 6) { --lobe-tab: var(--lobe-r6); }
      button:nth-child(7n + 7) { --lobe-tab: var(--lobe-r7); }
    }
  }

  html:root body.lobe-color-spectrum:not(.lobe-surface-custom) {
    .gradio-accordion,
    .input-accordion,
    .gradio-group,
    #txt2img_results,
    #img2img_results,
    .draggable-panel {
      background: color-mix(in srgb, var(--background-fill-secondary) 82%, transparent) !important;
      backdrop-filter: blur(12px);
    }
  }

  /* room for the status bar along the bottom */
  body.lobe-statusbar {
    --lobe-statusbar-h: 26px;
  }

  body.lobe-statusbar #root {
    box-sizing: border-box;
    padding-block-end: var(--lobe-statusbar-h);
  }
`;
