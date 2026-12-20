import { createStyles } from 'antd-style';

export const useStyles = createStyles(
  ({ css, token }, { headerHeight = 64, size = 86 }: { headerHeight?: number; size?: number }) => ({
    body: css`
      height: 100%;
      padding: 0;

      .hide {
        display: none;
      }

      #txt2img_extra_search,
      #img2img_extra_search {
        width: 100% !important;
        max-width: unset !important;

        textarea {
          height: unset !important;
        }
      }

      #txt2img-extra-network-sidebar,
      #img2img-extra-network-sidebar {
        button.lg.secondary.gradio-button,
        #txt2img_extra_sort,
        #img2img_extra_sort {
          height: 34px !important;
          min-height: 34px !important;
        }

        .tabitem {
          position: relative;
          padding: 0 !important;
          background: transparent;
        }
      }

      .extra-network-pane {
        resize: none;
        height: 100%;
      }

      /* WebUIs with the A1111 1.8+ folder tree (reForge): in the narrow
         sidebar the tree goes above the cards instead of beside them. */
      .extra-network-pane-content-tree {
        display: flex !important;
        flex-direction: column !important;
        width: 100% !important;

        > .resize-handle,
        > .resize-handle-row {
          display: none !important;
        }

        > .extra-network-tree {
          overflow: auto;
          flex: none !important;

          width: 100% !important;
          max-height: 30vh;
          padding-inline: 12px;

          border-block-end: 1px solid ${token.colorBorderSecondary};

          &:not(:has(li)) {
            display: none;
          }
        }

        > .extra-network-cards {
          flex: 1 1 auto !important;
          width: 100% !important;
          min-height: 0;
        }

        > .lobe-lora-filter {
          flex: none !important;
          height: auto !important;
        }

        .tree-list-content {
          color: ${token.colorTextSecondary} !important;
          background: transparent !important;
          border-radius: ${token.borderRadiusSM}px;

          &:hover {
            color: ${token.colorText} !important;
            background: ${token.colorFillTertiary} !important;
          }

          &[data-selected] {
            color: ${token.colorText} !important;
            background: ${token.colorFillSecondary} !important;
          }

          .tree-list-item-label {
            color: inherit !important;
          }
        }
      }

      .extra-network-cards {
        overflow: hidden auto;
        display: grid;
        align-content: start;
        grid-template-columns: repeat(auto-fill, minmax(${size}px, 1fr));
        flex: none !important;
        gap: 8px;

        max-height: 100%;
        padding: 16px;

        border: unset !important;

        .name {
          background: unset !important;
        }

        .additional {
          position: relative !important;
        }

        &:has(.nocards) {
          display: flex;
          flex-direction: column;
        }
      }

      .extra-network-dirs {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        padding-inline: 16px;

        > button.lg.secondary.gradio-button {
          padding: 4px 8px;
          font-size: 12px;
          line-height: 1;
        }
      }

      .extra-networks {
        position: relative;
        display: flex;
        flex-direction: column;
        height: 100%;

        .pending {
          opacity: 1 !important;
        }

        .wrap.center.full.translucent {
          display: none !important;
        }

        /* Gradio 6 gives the row's wrapper one line's height: the padded row did not fit */
        > .tab-wrapper {
          height: auto;
          margin-bottom: 0;
          padding-bottom: 0;
        }

        .tab-nav,
        .tab-wrapper > [role='tablist'] {
          align-items: center;
          margin: 0;
          padding: 16px;

          > button {
            font-size: 14px !important;

            &:first-child {
              display: none;
            }
          }

          .extra-networks-controls-div {
            height: unset !important;
          }

          .extra-network-control {
            position: relative;
            flex: none;
            flex-wrap: wrap;
            gap: 8px;

            .extra-network-control--search {
              width: 100%;
            }

            small {
              display: none;
            }

            > div:has(i) {
              position: relative;

              display: flex;
              flex: none;

              height: 32px;

              background: ${token.colorFillTertiary};
              border-radius: ${token.borderRadius}px;
            }
          }
        }

        .extra-network-subdirs {
          display: flex;
          flex-wrap: wrap;
          gap: 4px;
          align-items: center;

          margin-bottom: 12px;
          padding: 0 !important;

          > button {
            cursor: pointer;

            zoom: 0.8;

            flex: 1;

            min-width: 100px;
            margin: 0;
          }
        }

        .actions {
          background: rgb(0 0 0 / 30%);
          backdrop-filter: saturate(120%) blur(4px);
          box-shadow: none !important;

          .name {
            overflow: hidden;
            display: block;

            font-weight: bold;
            text-overflow: ellipsis;
            text-shadow: 0 1px 1px rgb(0 0 0 / 90%);
            white-space: nowrap;
          }

          .additional {
            position: absolute;
            display: none;

            > ul {
              display: flex;
              align-items: center;
              justify-content: center;

              margin: 0;
              padding: 0;

              a {
                margin: 0 !important;
                padding: 0 !important;

                font-size: var(--text-md) !important;
                color: #fff;
                text-overflow: ellipsis;
                text-shadow: 1px 1px black;
                white-space: nowrap;
              }
            }
          }

          .description {
            a:hover {
              color: var(--link-text-color-hover);
            }
          }
        }

        .card {
          overflow: hidden;

          width: 100% !important;
          height: ${size * 1.5}px !important;
          margin: 0 !important;

          background-size: cover;
          border: 1px solid ${token.colorBorderSecondary};
          border-radius: ${token.borderRadiusSM}px;
          outline: none;

          transition:
            box-shadow 200ms ${token.motionEaseOut},
            scale 400ms ${token.motionEaseOut};

          .name {
            font-size: var(--text-sm) !important;
          }

          &:hover {
            border-color: ${token.colorPrimary};
            box-shadow: 0 0 0 1px ${token.colorPrimary};

            .additional {
              display: flex !important;
            }

            .name {
              word-break: break-word;
              line-break: auto;
              white-space: unset;
            }
          }

          &:active {
            scale: 0.9;
          }
        }

        .button-row {
          padding: 0 4px;
          background: rgba(0, 0, 0, 50%);
          border-bottom-left-radius: ${token.borderRadius}px;

          > div {
            font-size: var(--text-md) !important;
            text-shadow: none !important;
          }
        }

        .metadata-button {
          &::before {
            content: 'ℹ️' !important;
          }
        }
      }

      div#txt2img_extra_networks,
      div#img2img_extra_networks {
        display: block !important;

        .tabitem.gradio-tabitem {
          padding: 0 !important;
          background: transparent;
        }

        .search {
          box-sizing: border-box;
          width: 100%;
          max-width: 100%;
          max-height: var(--button-lg-tool-height) !important;
          padding: 8px;
        }

        button {
          height: 32px !important;
        }
      }

      textarea {
        resize: none;
        overflow-y: hidden !important;
        font-family: ${token.fontFamily};
      }
    `,
    container: css`
      height: calc(100vh - ${headerHeight}px - var(--lobe-statusbar-h, 0px));
    `,
    footerSlot: css`
      display: flex;
      flex: 0 1 auto;
      gap: 8px;
      align-items: center;

      min-width: 0;

      &:empty {
        display: none;
      }

      > [data-tab] {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
      }

      > [data-tab] > * {
        position: static !important;
        flex: 0 1 auto;
        width: auto !important;
        min-width: 0;
        margin: 0 !important;
      }

      > [data-tab][hidden] {
        display: none;
      }
    `,
  }),
);
