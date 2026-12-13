import { consola } from 'consola';
import isEqual from 'fast-deep-equal';
import { useCallback, useEffect, useState } from 'react';

import { mainTabs, tabNav, tabNavHolder } from '@/scripts/gradioTabs';
import { whenMounted } from '@/scripts/whenMounted';

import { type NavItem, genNavList, selectNavTab } from './genNavList';

const readList = (): NavItem[] => {
  try {
    return genNavList();
  } catch (error) {
    consola.error('🤯 [layout] inject - Header', error);
    return [];
  }
};

export const useNavBar = (): { list: NavItem[]; onChange: (id: string) => void } => {
  const [list, setList] = useState<NavItem[]>(readList);

  // the WebUI's tab row can change after start-up: extensions add tabs, and Gradio 6 moves
  // tabs that do not fit into an overflow menu until the row is hidden and measured again
  useEffect(() => {
    let observer: MutationObserver | undefined;
    const refresh = () => setList((previous) => {
      const next = readList();
      return isEqual(previous, next) ? previous : next;
    });
    const stop = whenMounted(
      () => tabNav(mainTabs()),
      (nav) => {
        // the WebUI's own tab row (Gradio 6: its wrapper, with the overflow menu)
        const holder = tabNavHolder(mainTabs());
        if (holder) holder.style.display = 'none';
        refresh();
        consola.success('🤯 [layout] inject - Header');
        observer = new MutationObserver(refresh);
        observer.observe(nav, { attributeFilter: ['aria-controls'], attributes: true, childList: true, subtree: true });
        // Gradio 6 measures the row again on resize: now that it is hidden, every tab fits
        window.dispatchEvent(new Event('resize'));
      },
    );
    return () => {
      stop();
      observer?.disconnect();
    };
  }, []);

  const onChange = useCallback((id: string) => {
    consola.debug('🤯 [nav] onClick', id);
    selectNavTab(id);
  }, []);
  return { list, onChange };
};
