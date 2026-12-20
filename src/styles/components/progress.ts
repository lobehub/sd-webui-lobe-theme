import { Theme, css, keyframes } from 'antd-style';

const auroraFlow = keyframes`
  to {
    background-position: -300% 0;
  }
`;

const auroraSheen = keyframes`
  0% {
    background-position: 150% 0;
  }

  100% {
    background-position: -100% 0;
  }
`;

const progressAnimation = keyframes`
      0% {
        background-position: 0 0;
      }
      100% {
        background-position: 24px 24px;
      }
    `;

export default (token: Theme) => css`
  .progress-container {
    flex-direction: column;
  }

  .eta-bar {
    overflow: hidden;

    opacity: 1 !important;
    background: ${token.colorFillQuaternary} !important;
    backdrop-filter: saturate(180%) blur(10px);
    border: 1px solid ${token.colorBorder};
    border-radius: ${token.borderRadius}px;
  }

  /* Gradio's progress / queue status over a component (svelte hash differs per version) */
  .wrap.default:not(.hide):has(.meta-text, .meta-text-center, .progress-text) {
    overflow: hidden;

    min-height: 36px;

    background: ${token.colorBgContainer} !important;
    border-radius: ${token.borderRadius}px;
    box-shadow: 0 0 0 2px ${token.colorBgContainer};

    .meta-text,
    .meta-text-center {
      font-size: 12px;
      color: ${token.colorTextDescription};
    }
  }

  .progressDiv {
    position: relative !important;
    top: 0 !important;
    overflow: hidden;
    background: ${token.colorFillSecondary} !important;

    > .progress {
      position: relative;

      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: flex-start;

      font-family: var(--font-mono);
      font-size: var(--text-md);
      font-weight: 600 !important;
      text-shadow: 0 1px 4px rgb(0 0 0 / 80%);

      &::before {
        content: '';

        position: absolute;
        z-index: 1;
        inset: 0;

        overflow: hidden;

        background-image: linear-gradient(
          -45deg,
          rgba(255, 255, 255, 20%) 25%,
          transparent 25%,
          transparent 50%,
          rgba(255, 255, 255, 20%) 50%,
          rgba(255, 255, 255, 20%) 75%,
          transparent 75%,
          transparent
        );
        background-size: 24px 24px;

        animation: ${progressAnimation} 2s linear infinite;
      }

      &::after {
        content: '';

        position: absolute;
        z-index: 1;
        inset: 0;

        overflow: hidden;

        background-image: linear-gradient(to bottom, rgba(255, 255, 255, 40%), transparent 50%);
      }
    }
  }

  /* Theme bars (Theme Settings > Effects > Progress bar). Aurora: a flowing
     gradient, a sheen and a glowing head. Spectrum: the same in rainbow hues.
     Segmented: one block per sampling step. Slim: a thin line with the label
     above it. All but Classic hide Gradio's own text and show the theme's
     label (step, percent, ETA). */
  .lobe-progress-label {
    display: none;
  }

  body:is(.lobe-bar-aurora, .lobe-bar-spectrum, .lobe-bar-segmented, .lobe-bar-slim) .progressDiv {
    --lobe-bar-fill: linear-gradient(
      100deg,
      var(--lobe-aurora-1, ${token.colorPrimary}),
      var(--lobe-aurora-0, ${token.colorPrimary}),
      var(--lobe-aurora-2, ${token.colorPrimary}),
      var(--lobe-aurora-0, ${token.colorPrimary}),
      var(--lobe-aurora-1, ${token.colorPrimary})
    );
    --lobe-bar-glow: var(--lobe-aurora-0, ${token.colorPrimary});
    --lobe-bar-r: min(8px, calc(var(--lobe-bar-h, 26px) / 2));

    height: var(--lobe-bar-h, 26px) !important;
    background: ${token.colorFillTertiary} !important;
    border: none !important;
    border-radius: var(--lobe-bar-r) !important;

    > .progress {
      height: 100% !important;

      font-size: 0 !important;
      color: transparent !important;
      text-shadow: none !important;

      background: var(--lobe-bar-fill) !important;
      background-size: 300% 100% !important;
      border-radius: var(--lobe-bar-r);
      box-shadow: 0 0 18px -2px var(--lobe-bar-glow);

      transition: width 600ms cubic-bezier(0.2, 0.8, 0.2, 1);
      animation: ${auroraFlow} 4s linear infinite;

      &::before {
        background-image: linear-gradient(90deg, transparent 0 40%, rgb(255 255 255 / 35%) 50%, transparent 60% 100%);
        background-size: 250% 100%;
        mix-blend-mode: overlay;
        animation: ${auroraSheen} 2.4s ease-in-out infinite;
      }

      &::after {
        inset: 50% 3px auto auto;

        width: min(12px, calc(var(--lobe-bar-h, 26px) - 6px));
        height: min(12px, calc(var(--lobe-bar-h, 26px) - 6px));
        margin-top: calc(min(12px, calc(var(--lobe-bar-h, 26px) - 6px)) / -2);

        background: #fff;
        background-image: none;
        border-radius: 50%;
        box-shadow: 0 0 14px 4px var(--lobe-bar-glow);
      }
    }

    > .lobe-progress-label {
      pointer-events: none;

      position: absolute;
      z-index: 2;
      inset: 0;

      display: flex;
      align-items: center;
      justify-content: space-between;

      padding: 0 10px;

      font-family: var(--font-mono);
      font-size: min(12px, calc(var(--lobe-bar-h, 26px) - 8px));
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      line-height: 1;
      color: #fff;
      text-shadow: 0 1px 3px rgb(0 0 0 / 70%);
    }
  }

  body.lobe-bar-nolabel .progressDiv > .lobe-progress-label {
    display: none !important;
  }

  /* Spectrum: seven hues of one lightness, like the colour mode */
  body.lobe-bar-spectrum .progressDiv {
    --lobe-bar-fill: linear-gradient(
      90deg,
      #f07a8a,
      #f5a65b,
      #e3cf5b,
      #7fd18b,
      #5ec8e5,
      #8b9cf7,
      #c08af0,
      #f07a8a
    );
    --lobe-bar-glow: #8b9cf7;

    > .progress {
      background-size: 200% 100% !important;
      animation-duration: 6s;
    }
  }

  /* Segmented: gaps in the track colour over the fill, one block per step */
  body.lobe-bar-segmented .progressDiv {
    &::after {
      pointer-events: none;
      content: '';

      position: absolute;
      z-index: 1;
      inset: 0;

      background: repeating-linear-gradient(
        90deg,
        transparent 0 calc(var(--lobe-seg, 5%) - 3px),
        ${token.colorBgLayout} calc(var(--lobe-seg, 5%) - 3px) var(--lobe-seg, 5%)
      );
    }

    > .progress::after {
      display: none;
    }

    /* the numbers on small dark tags, so the blocks do not break them up */
    > .lobe-progress-label {
      padding: 0 4px;

      > span:not(:empty) {
        padding: 1px 6px;
        background: rgb(0 0 0 / 55%);
        border-radius: 4px;
      }
    }
  }

  /* Slim: a thin line; the label sits above it */
  body.lobe-bar-slim .progressDiv {
    overflow: visible !important;

    height: max(3px, calc(var(--lobe-bar-h, 26px) / 4)) !important;
    margin-top: 20px !important;

    > .progress {
      box-shadow: 0 0 10px -1px var(--lobe-bar-glow);

      &::after {
        display: none;
      }
    }

    > .lobe-progress-label {
      inset: -18px 0 auto;
      height: 14px;
      padding: 0 2px;

      font-size: 11px;
      color: ${token.colorTextSecondary};
      text-shadow: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    body .progressDiv > .progress,
    body .progressDiv > .progress::before {
      animation: none !important;
    }
  }
`;
