import { useEffect } from 'react';

import { whenMounted } from '@/scripts/whenMounted';

/** Hide an element of the WebUI, now or once it is mounted. */
export const useSelectorHide = (selectors: string | (() => HTMLElement | null | undefined)) => {
  useEffect(
    () =>
      whenMounted<HTMLElement>(selectors, (ele) => {
        ele.style.display = 'none';
      }),
    [],
  );
};
