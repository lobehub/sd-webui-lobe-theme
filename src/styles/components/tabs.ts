import { Theme, css } from 'antd-style';

export default (token: Theme) => css`
  .tabitem,
  .gradio-tabitem {
    padding: 16px !important;
    background: ${token.colorBgContainer};
    border: none !important;
    border-radius: ${token.borderRadius}px;
  }

  #tabs {
    > .tabitem.gradio-tabitem {
      background: transparent !important;
    }
  }

  /* Gradio 6 holds the tab row in a wrapper one line high: the theme's taller buttons were cut */
  .tab-wrapper,
  .tab-wrapper > [role='tablist'] {
    height: auto !important;
  }

  /* Gradio 6's wrapping tab rows (overflow_behavior="wrap", as reForge's extra
     network tabs) rule a line every 32px down their whole height */
  .tab-wrapper > .tab-container.wrap {
    background: none !important;
  }

  /* the tab row: .tab-nav up to Gradio 4, a [role=tablist] in a .tab-wrapper from Gradio 5 */
  .tab-nav,
  .tab-wrapper > [role='tablist'] {
    gap: 8px;
    margin-bottom: 8px;
    border: none !important;

    button {
      cursor: pointer;

      display: block;
      flex: 1 !important;

      min-width: 100px;
      padding: 8px !important;

      font-size: var(--text-md);
      color: ${token.colorTextTertiary} !important;

      background: ${token.colorFillTertiary} !important;
      border: none !important;
      border-radius: 4px !important;

      transition: var(--button-transition);

      &:hover {
        color: ${token.colorText} !important;
        background: ${token.colorFill} !important;
        border: none !important;
      }

      &.selected {
        font-weight: 600;
        color: ${token.colorText} !important;

        background: ${token.colorFillSecondary} !important;
        border: none !important;
        border-bottom: 2px solid ${token.colorPrimary} !important;
        border-bottom-right-radius: 0 !important;
        border-bottom-left-radius: 0 !important;
      }
    }
  }

  #tab_settings {
    /* One layout for every host: the page list in a column of its own, the pages beside it.
       Hosts each had theirs (A1111/Forge float, Forge Neo a 15em grid, reForge a 13.5em
       float with !important margins), and the theme's 15% width inside Neo's 15em grid
       cell left a 32px list: the category titles stood one letter per line. */
    #settings {
      display: grid !important;
      grid-template-columns: minmax(180px, 15%) minmax(0, 1fr);
      column-gap: 16px;
      align-items: start;

      &::after {
        display: none;
      }

      > * {
        grid-column: 2;
        width: auto !important;
        margin-left: 0 !important;
      }

      > :is(.tab-nav, .tab-wrapper) {
        float: none;
        grid-column: 1;
        grid-row: 1 / span 1024;
        align-self: start;
      }
    }

    /* Gradio 6 measures the row and puts what does not fit into a "..." menu: in a column everything
       fits, so the copy it measures goes (nothing measures too wide) and the list wraps like .tab-nav */
    #settings > .tab-wrapper {
      align-items: flex-start;

      > :is(.tab-container[aria-hidden='true'], .overflow-menu) {
        display: none !important;
      }

      > [role='tablist'] {
        flex-wrap: wrap;
      }
    }

    #settings .tab-nav,
    #settings > .tab-wrapper > [role='tablist'] {

      button {
        width: 100%;
        background: transparent !important;

        &.selected {
          color: ${token.colorPrimary} !important;
          background: transparent !important;
          border: none !important;
          border-radius: 0 !important;
        }
      }

      .settings-category {
        text-decoration: none;
        text-transform: uppercase;
      }

      #settings_show_all_pages {
        width: auto;
        background: ${token.colorFillTertiary} !important;
        border: 1px solid ${token.colorBorderSecondary};
        border-radius: ${token.borderRadius}px !important;

        &:hover {
          background: ${token.colorFill} !important;
          border-color: ${token.colorBorder} !important;
        }
      }
    }


    #settings_search {
      margin: 0 0 var(--spacing-xl);
    }
  }
`;
