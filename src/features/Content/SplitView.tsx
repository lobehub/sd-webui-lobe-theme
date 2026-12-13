import { consola } from 'consola';
import { memo, useEffect } from 'react';

import { untilTrue } from '@/scripts/whenMounted';

const $ = (selector: string) => gradioApp().querySelector(selector) as HTMLDivElement | null;

/** The prompt row over the settings and Generate over the result, once the tab is in the page. */
const split = (tab: 'txt2img' | 'img2img') => {
  const toprow = $(`#${tab}_toprow`);
  const settings = $(`#${tab}_settings`);
  const generate = $(`#${tab}_generate_box`);
  const preview = $(`#${tab}_gallery_container`);
  if (!toprow || !settings || !generate || !preview) return false;
  settings.prepend(toprow);
  preview.prepend(generate);
  return true;
};

const Preview = memo(() => {
  useEffect(() => {
    try {
      // Gradio 6 mounts img2img and Extras when they are first opened
      const stops = [
        untilTrue(() => split('txt2img')),
        untilTrue(() => split('img2img')),
        untilTrue(() => {
          const extrasGenerate = $('#extras_generate');
          const extrasPreview = $('#extras_results');
          if (!extrasGenerate || !extrasPreview) return false;
          (extrasPreview.parentNode as HTMLDivElement).id = '#extras_gallery_container';
          extrasPreview.prepend(extrasGenerate);
          return true;
        }),
      ];
      consola.success('🤯 [layout] inject - Split Previewer');
      return () => {
        for (const stop of stops) stop();
      };
    } catch (error) {
      consola.error('🤯 [layout] inject - Split Previewer', error);
    }
  }, []);

  return null;
});

export default Preview;
