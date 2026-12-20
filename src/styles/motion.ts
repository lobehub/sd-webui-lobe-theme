/**
 * UI animations and layout options (Theme Settings > Effects, Layout).
 *
 * Every rule keys on a body class from motionClasses(), so nothing here runs
 * until it is chosen. "Off" stops every animation and transition of the page,
 * the WebUI's and the extensions' too; "Subtle" only calms the theme's own
 * looping effects. The micro-animations (lift, press, panels, tabs) are off
 * with "Off" and with the system's reduced-motion setting.
 */
import { css, keyframes } from 'antd-style';

import type { WebuiSetting } from '@/store';

const clamp = (v: number | undefined, min: number, max: number, fallback: number) =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback;

/** Body classes the CSS below keys on. */
export const motionClasses = (s: WebuiSetting) => {
  const level = s.motionLevel || 'full';
  const classes = [`lobe-motion-${level}`];
  if (level !== 'off') {
    if (s.motionHoverLift) classes.push('lobe-motion-lift');
    if (s.motionPress !== false) classes.push('lobe-motion-press');
    if (s.motionPanels) classes.push('lobe-motion-panels');
    if (s.motionTabs && s.motionTabs !== 'none') classes.push(`lobe-motion-tabs-${s.motionTabs}`);
  }
  // the WebUI keeps the result column in view (sticky); this lets it scroll with the page
  if (s.resultSticky === false) classes.push('lobe-layout-scroll');
  return classes;
};

/** CSS variables for the numbers: progress bar height, layout gap, Studio column width. */
export const motionVars = (s: WebuiSetting): Record<string, string> => ({
  '--lobe-bar-h': `${clamp(s.progressBarHeight, 4, 40, 26)}px`,
  '--lobe-layout-gap': `${clamp(s.layoutGap, 4, 32, 16)}px`,
  '--lobe-studio-left': `${clamp(s.studioWidth, 26, 50, 36)}%`,
});

const reveal = keyframes`
  from {
    transform: translateY(calc(-6px * var(--lobe-motion-k, 1)));
    opacity: 0;
  }
`;

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
`;

const slideIn = keyframes`
  from {
    transform: translateX(calc(18px * var(--lobe-motion-k, 1)));
    opacity: 0;
  }
`;

const BUTTONS = ':is(button.lg, .gradio-button, .ant-btn, .lobe-tool-button)';
const CARDS = ':is(.extra-network-cards .card, .extra-network-pane .card)';
const ACCORDION_BODY =
  ':is(.gradio-accordion, .block.gradio-accordion) > :is(.label-wrap.open, button.label-wrap.open) ~ *';
const TAB_PANELS = ':is(#tabs > .tabitem, #tabs [role="tabpanel"], .tabitem)';

export default () => css`
  /* ---- Off: nothing moves */
  body.lobe-motion-off *,
  body.lobe-motion-off *::before,
  body.lobe-motion-off *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
    animation-duration: 0.01ms !important;
    animation-delay: 0s !important;
    animation-iteration-count: 1 !important;
  }

  /* ---- Subtle: the theme's own loops run at a third of the speed, and the
     micro-animations travel half as far */
  body.lobe-motion-subtle {
    --lobe-motion-k: 0.5;

    .progressDiv > .progress,
    .progressDiv > .progress::before,
    .progressDiv > .progress::after {
      animation-duration: 12s !important;
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    /* ---- hover lift: buttons and network cards rise a little */
    body.lobe-motion-lift {
      ${BUTTONS}, ${CARDS} {
        transition:
          transform 160ms ease,
          box-shadow 160ms ease,
          background-color 160ms ease,
          border-color 160ms ease;
      }

      ${BUTTONS}:not(:disabled):hover {
        transform: translateY(calc(-1px * var(--lobe-motion-k, 1)));
        box-shadow: 0 6px 16px -8px rgb(0 0 0 / 45%);
      }

      ${CARDS}:hover {
        transform: translateY(calc(-4px * var(--lobe-motion-k, 1)));
        box-shadow: 0 12px 28px -12px rgb(0 0 0 / 60%);
      }
    }

    /* ---- press feedback: a button gives under the click */
    body.lobe-motion-press {
      ${BUTTONS} {
        transition:
          transform 120ms ease,
          background-color 160ms ease,
          border-color 160ms ease;
      }

      ${BUTTONS}:not(:disabled):active {
        transform: scale(0.96);
        transition-duration: 60ms;
      }
    }

    /* ---- panels: an accordion's body slides down as it opens */
    body.lobe-motion-panels ${ACCORDION_BODY} {
      animation: ${reveal} 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    /* ---- tabs: a tab fades or slides in when it is shown */
    body.lobe-motion-tabs-fade ${TAB_PANELS} {
      animation: ${fadeIn} 200ms ease-out;
    }

    body.lobe-motion-tabs-slide ${TAB_PANELS} {
      animation: ${slideIn} 260ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }
  }

  /* ---- Classic layout: column gap, and whether the result column stays in view
     while the settings scroll (the WebUI's default) */
  @media (min-width: 1001px) {
    html:not(.lobe-studio) :is(#tab_txt2img, #tab_img2img) :has(> :is(#txt2img_results, #img2img_results)) {
      gap: var(--lobe-layout-gap, 16px) !important;
    }

    html:not(.lobe-studio) body.lobe-layout-scroll :is(#txt2img_results, #img2img_results, #extras_results) {
      position: relative !important;
      top: 0 !important;
    }
  }
`;
