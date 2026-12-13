import { RefObject, useMemo } from 'react';

/**
 * A ref to an element of the WebUI, looked up when it is first read: with Gradio 6 a tab
 * (#tab_img2img...) is mounted only once it is opened, after the theme has started.
 */
export const useSelectorRef = (selectors: string): RefObject<HTMLDivElement> =>
  useMemo(() => {
    let found: HTMLDivElement | null = null;
    return {
      get current() {
        if (!found || !found.isConnected) found = gradioApp().querySelector(selectors) as HTMLDivElement | null;
        return found;
      },
    };
  }, [selectors]);
