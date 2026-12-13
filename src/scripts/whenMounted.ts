/**
 * Wait for elements that are not in the page yet.
 *
 * Gradio 6 mounts a tab's content only when the tab is first opened (img2img, Settings,
 * extensions' tabs, the extra network pages) and a closed accordion's content when it is
 * first opened. What the theme attaches to those has to wait for them: one shared
 * MutationObserver, checked at most once per frame.
 */

type Watcher = () => boolean;

const watchers = new Set<Watcher>();
let observer: MutationObserver | undefined;
let scheduled = false;

const run = () => {
  scheduled = false;
  for (const watcher of watchers) {
    let done = false;
    try {
      done = watcher();
    } catch {
      done = false;
    }
    if (done) watchers.delete(watcher);
  }
  if (watchers.size === 0) {
    observer?.disconnect();
    observer = undefined;
  }
};

const ensureObserver = () => {
  if (observer) return;
  observer = new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(run);
  });
  let root: Node = document.body || document.documentElement;
  try {
    // the Gradio app can live in a shadow root, out of reach of an observer on the body
    const app = gradioApp() as Node;
    if (app && app !== document) root = app;
  } catch {
    // before the WebUI's script.js: the body
  }
  observer.observe(root, { childList: true, subtree: true });
};

/**
 * Call `check` now and again as the page changes, until it returns true.
 * Returns a function that stops waiting.
 */
export const untilTrue = (check: Watcher): (() => void) => {
  try {
    if (check()) return () => {};
  } catch {
    // not ready
  }
  watchers.add(check);
  ensureObserver();
  return () => {
    watchers.delete(check);
  };
};

/** Call `callback` once with the first element a selector finds, now or when it is mounted. */
export const whenMounted = <T extends Element = HTMLElement>(
  find: string | (() => T | null | undefined),
  callback: (element: T) => void,
) =>
  untilTrue(() => {
    const element = typeof find === 'string' ? gradioApp().querySelector<T>(find) : find();
    if (!element) return false;
    callback(element);
    return true;
  });

/**
 * Run `step` now and then until it returns true: every `fast` ms for the first minute,
 * then whenever the page changes (a tab Gradio 6 mounts late, for instance).
 */
export const retryMount = (step: () => boolean, fast = 500) => {
  let stopWatch: (() => void) | undefined;
  let tries = 0;
  const timer = window.setInterval(() => {
    if (step()) {
      window.clearInterval(timer);
      return;
    }
    if (++tries > 60_000 / fast) {
      window.clearInterval(timer);
      stopWatch = untilTrue(step);
    }
  }, fast);
  return () => {
    window.clearInterval(timer);
    stopWatch?.();
  };
};
