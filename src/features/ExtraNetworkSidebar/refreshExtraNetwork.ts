import { tabButtons } from '@/scripts/gradioTabs';

export const refreshExtraNetwork = (type: 'txt' | 'img') => {
  // the first extra network page (the first tab is Generation, which the theme shows in the main area)
  const extraNetworkButton = tabButtons(document.querySelector(`#${type}2img_extra_tabs`))[1];
  extraNetworkButton?.click();

  const searchAll = Array.from(
    document.querySelectorAll(`#${type}2img_extra_tabs button.search-all`),
  ) as HTMLButtonElement[];

  for (const e of searchAll) e.click();
};
