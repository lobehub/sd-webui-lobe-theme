/**
 * The DOM of a gr.Tabs, across Gradio versions.
 *
 * Gradio 3 and 4:  <div.tabs> <div.tab-nav role=tablist> <button>...  then the <div.tabitem> panels
 * Gradio 6:        <div.tabs> <div.tab-wrapper>
 *                                <div.tab-container.visually-hidden aria-hidden>  (copies, to measure)
 *                                <div.tab-container role=tablist> <button role=tab>...
 *                                <span.overflow-menu>
 *                              then the <div.tabitem> panels
 *
 * Gradio 6 also mounts a panel only when its tab is first opened (img2img, Settings, an
 * extension's tab, the Lora page of the extra networks...), so a panel may not exist yet:
 * a button names its panel with aria-controls (Gradio 4 and 6), not by its position.
 */

/** The tab row, as a selector relative to the Tabs element. */
export const TAB_NAV = ':scope > .tab-nav, :scope > .tab-wrapper > [role="tablist"]';

/** CSS for the tab row of the Tabs elements `root` selects, in every Gradio version. */
export const tabNavCss = (root: string) => `:is(${root} > .tab-nav, ${root} > .tab-wrapper > [role="tablist"])`;

/** The tab row of a Tabs element. */
export const tabNav = (tabs: Element | null | undefined): HTMLElement | null =>
  tabs?.querySelector<HTMLElement>(TAB_NAV) ?? null;

/** The child of the Tabs element that holds the tab row: the row itself, or Gradio 6's wrapper. */
export const tabNavHolder = (tabs: Element | null | undefined): HTMLElement | null => {
  const nav = tabNav(tabs);
  if (!nav || !tabs) return null;
  return nav.parentElement === tabs ? nav : (nav.parentElement as HTMLElement | null);
};

/** The tab buttons, in order (Gradio 6 puts right-aligned tabs in a group of their own). */
export const tabButtons = (tabs: Element | null | undefined): HTMLButtonElement[] => {
  const nav = tabNav(tabs);
  return nav
    ? [...nav.querySelectorAll<HTMLButtonElement>(':scope > button, :scope > .right-tab-group > button')]
    : [];
};

/** The panels that are in the page (with Gradio 6, the ones opened at least once). */
export const tabPanels = (tabs: Element | null | undefined): HTMLElement[] =>
  tabs ? ([...tabs.children].filter((child) => child.classList.contains('tabitem')) as HTMLElement[]) : [];

/** The element id of the panel a tab button opens. */
export const panelIdOf = (button: HTMLButtonElement, tabs: Element | null | undefined): string => {
  const controls = button.getAttribute('aria-controls');
  if (controls) return controls;
  // Gradio 3: no aria-controls, the buttons and the panels go in the same order
  const index = tabButtons(tabs).indexOf(button);
  return index >= 0 ? tabPanels(tabs)[index]?.id || '' : '';
};

/** The button that opens the panel with this element id. */
export const tabButtonFor = (tabs: Element | null | undefined, panelId: string) =>
  tabButtons(tabs).find((button) => panelIdOf(button, tabs) === panelId);

/** The top-level tabs of the WebUI. */
export const mainTabs = () => gradioApp().querySelector<HTMLElement>('#tabs');
