import { consola } from 'consola';
import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';

import { whenMounted } from '@/scripts/whenMounted';

import Index from './index';
import Layout from './layout';

declare global {
  interface Window {
    ignore_ids_for_localization: any;
  }
}

const PromptHighlight = (parentId: string, containerId: string) => {
  if (document.querySelector(containerId)) return;
  const settingsDiv = document.createElement('div') as HTMLDivElement;
  settingsDiv.id = containerId.replace('#', '');

  (gradioApp().querySelector(parentId) as HTMLDivElement).insertBefore(
    settingsDiv,
    (gradioApp().querySelector(parentId) as HTMLDivElement).firstChild,
  );

  createRoot(settingsDiv).render(
    <StrictMode>
      <Suspense fallback="loading...">
        <Layout>
          <Index parentId={parentId} />
        </Layout>
      </Suspense>
    </StrictMode>,
  );
};

export default () => {
  try {
    // Gradio 6 mounts img2img when it is first opened
    for (const tab of ['txt2img', 'img2img']) {
      whenMounted(`#${tab}_prompt`, () => PromptHighlight(`#${tab}_prompt`, `#lobe_${tab}_prompt`));
    }
    if (window.ignore_ids_for_localization) window.ignore_ids_for_localization['lobe_highlighter'] = 'SPAN';
    consola.success('🤯 [module] inject - PromptHighlight');
  } catch (error) {
    consola.error('🤯 [module] inject - PromptHighlight', error);
  }
};
