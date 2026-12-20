/**
 * The Studio layouts of txt2img and img2img: a column of controls and the
 * result side by side, each as tall as the window, instead of the prompt
 * across the top with the settings and the result under it.
 *
 * The controls column shows one thing at a time, chosen at its top:
 *   Prompt       the prompt and negative prompt, with their tools and styles
 *   Parameters   sampler, size, seed, Hires. fix... (and img2img's image)
 *   Extensions   the extensions' blocks (ADetailer, ControlNet...) and scripts
 * Generate stays in view in all three.
 *
 * Only the layout changes: the WebUI's own blocks are laid out with a CSS grid
 * (their wrappers become `display: contents`); nothing is moved or rebuilt,
 * so every extension finds its elements where it expects them. The one thing
 * added is the switcher at the top of the column.
 *
 * Workbench, on windows wider than 1600 px (narrower ones get Studio), shows
 * three columns, so nothing has to be switched to write the prompt:
 *   txt2img   Prompt | Parameters or Extensions | Result
 *   img2img   Input image | Prompt over Parameters or Extensions | Result
 * The img2img input (#mode_img2img) lives inside the settings column; it is
 * not moved out of it, only positioned over the first column (its ancestors
 * up to the tab are made static so the tab is what it is placed against, and
 * the settings column does not clip or scroll it).
 */
import { PenLine, Puzzle, SlidersHorizontal } from 'lucide-static';

import { $ } from '@/scripts/webui';

export interface StudioText {
  extensions: string;
  parameters: string;
  prompt: string;
}

type Panel = 'prompt' | 'params' | 'ext';

const STYLE_ID = 'lobe-studio-style';
const STORE = 'lobe-studio-panel';
const HTML_CLASS = 'lobe-studio';
const MIRROR_CLASS = 'lobe-studio-mirror';
const WORKBENCH_CLASS = 'lobe-workbench';
/** Workbench needs room for three columns; below this, the Studio layout. */
export const WORKBENCH_MIN_WIDTH = 1601;
const TABS = ['txt2img', 'img2img'] as const;

const workbenchCss = (tab: (typeof TABS)[number]) => {
  const wb = `html.${WORKBENCH_CLASS} #tab_${tab}:not([style*="display: none"])`;
  // [data-lobe-panel] gives these the weight of the Studio rules that hide a panel, and they come later
  const any = `${wb}[data-lobe-panel]`;
  const common = `
${wb} { position: relative; grid-template-rows: auto auto auto minmax(0, 1fr); }
${wb} .lobe-studio-switch > button[data-panel="prompt"] { display: none !important; }
/* the prompt is always in view: the switch only chooses Parameters or Extensions */
${any} #${tab}_settings { display: flex !important; }
${any} #${tab}_prompt_container { display: flex !important; }
${any} :is(#${tab}_tools, #${tab}_styles_row) { display: flex !important; }
${wb}[data-lobe-panel="prompt"] #${tab}_script_container { display: none !important; }
${wb} #${tab}_results { grid-column: 3; grid-row: 1 / span 4; }`;
  const layout =
    tab === 'txt2img' ?
      `
${wb} { grid-template-columns: minmax(300px, calc(var(--lobe-studio-left, 36%) * 0.78)) minmax(340px, 1fr) minmax(0, 38%); }
/* Generate spans two rows so the switch beside it keeps its own height */
${wb} #${tab}_actions_column { grid-column: 1; grid-row: 1 / span 2; }
${wb} #${tab}_prompt_container { grid-column: 1; grid-row: 3 / span 2; }
${wb} .lobe-studio-switch { grid-column: 2; grid-row: 1; }
${wb} #${tab}_settings { grid-column: 2; grid-row: 2 / span 3; }` :
      `
${wb} { grid-template-columns: calc(var(--lobe-studio-left, 36%) * 0.83) minmax(340px, 1fr) minmax(0, 36%); }
${wb} .lobe-studio-switch { grid-column: 2; grid-row: 1; }
${wb} #${tab}_actions_column { grid-column: 2; grid-row: 2; }
${wb} #${tab}_prompt_container { grid-column: 2; grid-row: 3; flex: none; max-height: 40vh; }
${wb} #${tab}_prompt_container > .prompt-row { flex: 1 1 auto; min-height: 90px; }
${wb} #${tab}_settings { grid-column: 2; grid-row: 4; }
/* the input image over the first column: placed against the tab, not clipped or scrolled by the settings */
${wb} :has(#mode_img2img) { position: static !important; transform: none !important; contain: none !important; }
${any} #${tab}_settings > #mode_img2img {
  position: absolute !important; inset-block: 0; inset-inline-start: 0; z-index: 1;
  display: flex !important; flex-direction: column;
  width: calc(var(--lobe-studio-left, 36%) * 0.83); margin: 0 !important; overflow: hidden auto; padding-inline-end: 2px;
}`;
  return `@media (min-width: ${WORKBENCH_MIN_WIDTH}px) {${common}${layout}
}`;
};

const css = () => {
  const rules: string[] = [];
  for (const tab of TABS) {
    const root = `html.${HTML_CLASS} #tab_${tab}:not([style*="display: none"])`;
    rules.push(`@media (min-width: 1001px) {
${root} {
  display: grid !important;
  grid-template-columns: minmax(340px, var(--lobe-studio-left, 36%)) minmax(0, 1fr);
  grid-template-rows: auto auto minmax(0, 1fr);
  column-gap: var(--lobe-layout-gap, 16px); row-gap: calc(var(--lobe-layout-gap, 16px) * 0.625);
  height: calc(100vh - 32px - var(--lobe-statusbar-h, 0px)); min-height: 0; padding: 0 !important;
}
html.${MIRROR_CLASS} #tab_${tab}:not([style*="display: none"]) {
  grid-template-columns: minmax(0, 1fr) minmax(340px, var(--lobe-studio-left, 36%));
}
${root} > :is(.gap, .column), ${root} > :is(.gap, .column) > #${tab}_toprow,
${root} > #${tab}_render, ${root} > #${tab}_render > :is(.gap, .column), ${root} > #${tab}_render > :is(.gap, .column) > .gradio-row {
  display: contents !important;
}
${root} .lobe-studio-switch { grid-column: 1; grid-row: 1; }
${root} #${tab}_actions_column { grid-column: 1; grid-row: 2; min-width: 0 !important; max-width: none !important; margin: 0 !important; }
${root} #${tab}_prompt_container, ${root} #${tab}_settings {
  grid-column: 1; grid-row: 3; min-width: 0 !important; min-height: 0; overflow: hidden auto; max-width: none !important;
  margin: 0 !important; padding-inline-end: 4px; flex-wrap: nowrap !important;
}
${root} #${tab}_settings > * { flex-shrink: 0 !important; }
${root} #${tab}_prompt_container { display: flex !important; flex-direction: column; gap: 14px; padding-top: 12px !important; }
${root} #${tab}_prompt_container > .prompt-row { flex: 1 1 0; min-height: 120px; }
/* Gradio 6 wraps the textarea in .input-container, which must fill the label too */
${root} #${tab}_prompt_container > .prompt-row :is(.form, .block, label, .input-container, .lobe-sections):not(.token-counter, .token-counter *) { height: 100%; }
/* the WebUI's token counters float in the prompt's corner: their own size, not the prompt's */
${root} #${tab}_prompt_container .token-counter, ${root} #${tab}_prompt_container .token-counter * { height: auto !important; min-height: 0 !important; }
${root} #${tab}_prompt_container > .prompt-row textarea { height: 100% !important; max-height: none !important; }
/* prompt sections: one box per section, each as tall as it needs; the row grows with them and the
   column scrolls, instead of the boxes squeezed into (and spilling out of) the one prompt's height */
${root} #${tab}_prompt_container > .prompt-row:has(.lobe-sections:not([hidden])) { flex: none; min-height: 0; }
${root} #${tab}_prompt_container > .prompt-row:has(.lobe-sections:not([hidden])) :is(.form, .block, label, .input-container, .lobe-sections):not(.token-counter, .token-counter *) { height: auto; }
${root} #${tab}_prompt_container > .prompt-row .lobe-section textarea { height: auto !important; min-height: 64px; }
${root} #${tab}_render > :is(.gap, .column) > .gradio-row > .resize-handle { display: none !important; }
${root} #${tab}_results {
  grid-column: 2; grid-row: 1 / span 3; min-width: 0 !important; min-height: 0; max-width: none !important;
  display: flex !important; flex-direction: column; overflow: hidden auto; margin: 0 !important;
}
html.${MIRROR_CLASS} #tab_${tab}:not([style*="display: none"]) :is(.lobe-studio-switch, #${tab}_actions_column, #${tab}_prompt_container, #${tab}_settings) { grid-column: 2; }
html.${MIRROR_CLASS} #tab_${tab}:not([style*="display: none"]) #${tab}_results { grid-column: 1; }
/* the image fills the column; the generation info, the Impact ADetailer comparer and anything else
   under the gallery come after it, and the column scrolls. Nothing may squeeze the gallery. */
${root} #${tab}_results > .panel, ${root} #${tab}_results_panel { flex: none !important; display: flex !important; flex-direction: column; min-height: 100%; }
${root} #${tab}_results_panel > * { flex-shrink: 0 !important; }
${root} #${tab}_gallery_container { flex: none !important; height: auto !important; min-height: 0; }
${root} #${tab}_gallery { flex: none !important; height: max(320px, calc(100vh - 72px - var(--lobe-statusbar-h, 0px))) !important; }
${root} #${tab}_gallery_container:has(#iad-dock:not([style*="display: none"])) #${tab}_gallery { height: max(280px, 52vh) !important; }

/* one panel at a time */
${root}[data-lobe-panel="prompt"] #${tab}_settings { display: none !important; }
${root}:is([data-lobe-panel="params"], [data-lobe-panel="ext"]) #${tab}_prompt_container,
${root}:is([data-lobe-panel="params"], [data-lobe-panel="ext"]) :is(#${tab}_tools, #${tab}_styles_row) { display: none !important; }
${root}[data-lobe-panel="params"] #${tab}_script_container { display: none !important; }
${root}[data-lobe-panel="ext"] #${tab}_settings > :not(#${tab}_script_container) { display: none !important; }
}`, workbenchCss(tab));
  }
  rules.push(`
.lobe-studio-switch {
  display: flex; gap: 4px; padding: 4px; border-radius: 10px;
  background: var(--background-fill-secondary, rgba(128,128,128,0.08));
  border: 1px solid var(--border-color-primary);
}
.lobe-studio-switch > button {
  flex: 1; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  min-height: 34px; padding: 0 10px; cursor: pointer; font-size: 13px; font-weight: 500;
  color: var(--body-text-color-subdued); background: transparent; border: none; border-radius: 7px;
}
.lobe-studio-switch > button:hover { color: var(--body-text-color); background: var(--background-fill-primary, rgba(128,128,128,0.12)); }
.lobe-studio-switch > button[aria-pressed="true"] {
  color: var(--button-primary-text-color, #fff); background: var(--button-primary-background-fill, var(--color-accent));
}
.lobe-studio-switch svg { width: 16px; height: 16px; flex: none; }
/* narrow windows: the usual layout, without the switcher */
@media (max-width: 1000px) { .lobe-studio-switch { display: none !important; } }
`);
  return rules.join('\n');
};

const readStore = (): Record<string, Panel> => {
  try {
    return JSON.parse(localStorage.getItem(STORE) || '{}') || {};
  } catch {
    return {};
  }
};

const icon = (svg: string) => svg.replace(/width="24"/, 'width="16"').replace(/height="24"/, 'height="16"');

export const startStudioLayout = (options: { mirror: boolean; text: StudioText; workbench?: boolean }) => {
  const { mirror, text, workbench = false } = options;
  const root = document.documentElement;
  root.classList.add(HTML_CLASS);
  root.classList.toggle(MIRROR_CLASS, mirror && !workbench);
  root.classList.toggle(WORKBENCH_CLASS, workbench);
  // Workbench shows the prompt beside the parameters: its switch has no Prompt button while it is wide
  const wide = window.matchMedia(`(min-width: ${WORKBENCH_MIN_WIDTH}px)`);
  const setters = new Map<string, (_panel: Panel) => void>();
  const fitPanels = () => {
    if (!workbench || !wide.matches) return;
    for (const [tab, set] of setters) if ($(`#tab_${tab}`)?.dataset.lobePanel === 'prompt') set('params');
  };
  wide.addEventListener('change', fitPanels);
  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = css();
    document.head.append(style);
  }

  const switches: HTMLElement[] = [];
  const install = (tab: (typeof TABS)[number]) => {
    const tabRoot = $(`#tab_${tab}`);
    const actions = $(`#${tab}_actions_column`);
    if (!tabRoot || !actions || tabRoot.querySelector('.lobe-studio-switch')) return !!tabRoot?.querySelector('.lobe-studio-switch');
    const bar = document.createElement('div');
    bar.className = 'lobe-studio-switch';
    bar.setAttribute('role', 'group');
    const set = (panel: Panel) => {
      tabRoot.dataset.lobePanel = panel;
      for (const button of bar.querySelectorAll('button')) {
        button.setAttribute('aria-pressed', String(button.dataset.panel === panel));
      }
      try {
        localStorage.setItem(STORE, JSON.stringify({ ...readStore(), [tab]: panel }));
      } catch {
        /* private window */
      }
    };
    for (const [panel, svg, label] of [
      ['prompt', PenLine, text.prompt],
      ['params', SlidersHorizontal, text.parameters],
      ['ext', Puzzle, text.extensions],
    ] as [Panel, string, string][]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.panel = panel;
      button.title = label;
      button.innerHTML = `${icon(svg)}<span></span>`;
      (button.querySelector('span') as HTMLElement).textContent = label;
      button.addEventListener('click', () => set(panel));
      bar.append(button);
    }
    // inside the tab's first wrapper, which the grid flattens: a grid item like the rest
    (tabRoot.querySelector(':scope > :is(.gap, .column)') || tabRoot).prepend(bar);
    switches.push(bar);
    setters.set(tab, set);
    set(readStore()[tab] || 'prompt');
    fitPanels();
    return true;
  };

  const done = new Set<string>();
  let timer: number | undefined;
  const tick = () => {
    for (const tab of TABS) if (!done.has(tab) && install(tab)) done.add(tab);
    if (done.size === TABS.length) window.clearInterval(timer);
  };
  timer = window.setInterval(tick, 500);
  tick();

  return () => {
    window.clearInterval(timer);
    wide.removeEventListener('change', fitPanels);
    root.classList.remove(HTML_CLASS, MIRROR_CLASS, WORKBENCH_CLASS);
    for (const bar of switches) bar.remove();
    for (const tab of TABS) $(`#tab_${tab}`)?.removeAttribute('data-lobe-panel');
    document.getElementById(STYLE_ID)?.remove();
  };
};
