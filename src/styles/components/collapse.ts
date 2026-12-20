import { Theme, css } from 'antd-style';

export default (token: Theme) => {
  return css`
    /* Gradio 6 makes the accordion header a <button>: drop the browser's
       button look (grey fill, outset border) so it reads like Gradio 3/4's. */
    button.label-wrap {
      box-sizing: border-box;
      width: 100%;
      /* Gradio 6's accordions scroll sideways: the arrow's rotated box poked 3px past
         the header and showed a horizontal scrollbar under each title in reForge */
      overflow: clip;
      min-width: 0 !important;
      max-width: 100%;
      margin: 0;
      padding: 0;

      font: inherit;
      color: inherit;
      text-align: start;

      background: transparent;
      border: none;
      box-shadow: none;
    }

    .label-wrap {
      transition: padding 400ms ${token.motionEaseOut};

      > span:not(.icon) {
        display: flex;
        gap: 8px;
        align-items: center;

        font-size: var(--text-md);
        font-weight: 600;
        line-height: 1;

        transition: color 400ms ${token.motionEaseOut};

        &::before {
          content: '';

          display: block;

          width: 8px;
          height: 8px;

          background: ${token.colorPrimary};
          border-radius: 4px;
        }
      }

      &.open {
        padding-bottom: 16px;
        border-bottom: 1px dashed ${token.colorBorderSecondary};

        span {
          color: ${token.colorText};
        }
      }
    }
  `;
};
