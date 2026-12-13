import { consola } from 'consola';
import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';

import { whenMounted } from '@/scripts/whenMounted';

import Index from './index';
import Layout from './layout';

const ImageInfo = (parentId: string, containerId: string) => {
  if (document.querySelector(containerId)) return;
  const settingsDiv = document.createElement('div') as HTMLDivElement;
  settingsDiv.id = containerId.replace('#', '');

  (gradioApp().querySelector(parentId) as HTMLDivElement).append(settingsDiv);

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
      whenMounted(`#html_info_${tab}`, () => ImageInfo(`#html_info_${tab}`, `#lobe_html_info_${tab}`));
    }
    consola.success('🤯 [module] inject - ImageInfo');
  } catch (error) {
    consola.error('🤯 [module] inject - ImageInfo', error);
  }
};
