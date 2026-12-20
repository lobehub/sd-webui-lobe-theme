/**
 * What happens when a txt2img / img2img job ends: a system notification, a
 * small card inside the page and a sound, each on its own switch. A job ends
 * as done (new images), stopped (Interrupt / Skip pressed) or failed
 * (nothing new, or the WebUI showed an error).
 */
import { type GenTab, parseInfotext } from '@/scripts/webui';

import { bus } from './bus';
import { makeThumb, resultSignature, waitForResult } from './results';
import { type SoundName, playSound, unlockAudio } from './sound';

const GEN_TABS = new Set(['txt2img', 'img2img']);

export type AlertOutcome = 'done' | 'error' | 'stopped';
export type AlertWhen = 'always' | 'hidden';

export interface AlertInfo {
  count: number;
  elapsed: number;
  outcome: AlertOutcome;
  prompt: string;
  tab: string;
  thumb?: string;
}

export interface AlertOptions {
  notify: boolean;
  notifyError: boolean;
  notifyWhen: AlertWhen;
  sound: boolean;
  soundCustomUrl: string;
  soundError: boolean;
  soundName: SoundName;
  soundVolume: number;
  soundWhen: AlertWhen;
  text: { done: string; error: string; images: string; seconds: string };
  /** in-page card while the page is on screen */
  toast?: (info: AlertInfo) => void;
}

const fits = (when: AlertWhen) => when === 'always' || document.hidden || !document.hasFocus();

/** The WebUI's own error box under the gallery, if this job left one. */
const errorShown = (tab: string) => {
  // Gradio's own error toast (a failed request) counts as well
  if (document.querySelector('.toast-body.error, .toast-wrap .error')) return true;
  const box = document.querySelector(`#html_log_${tab}, #${tab}_html_log, #html_info_${tab}`);
  return Boolean(box?.querySelector('.error, .text-red-500')) || /\bError\b|Traceback/.test(box?.textContent || '');
};

export const formatElapsed = (ms: number, seconds: string) => {
  const s = Math.round(ms / 1000);
  if (s < 60) return `${s}${seconds}`;
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

export const startAlerts = (opt: AlertOptions) => {
  if (opt.sound) unlockAudio();
  const jobs = new Map<string, { signature: string; start: number }>();
  const stopped = new Set<string>();

  // Interrupt / Skip: the job then ends without (all) images, which is no failure
  const onClick = (event: Event) => {
    const button = (event.target as HTMLElement | null)?.closest?.('button[id]');
    const m = button?.id.match(/^(txt2img|img2img)_(interrupt|skip)$/);
    if (m) stopped.add(m[1]);
  };
  document.addEventListener('click', onClick, true);

  const offStart = bus.on('gen:start', ({ id, tab }) => {
    if (!GEN_TABS.has(tab)) return;
    stopped.delete(tab);
    jobs.set(id, { signature: resultSignature(tab), start: Date.now() });
  });

  const offEnd = bus.on('gen:end', async({ id, tab }) => {
    const job = jobs.get(id);
    jobs.delete(id);
    if (!job) return;
    const result = await waitForResult(tab as GenTab, job.signature, 15_000);
    const elapsed = Date.now() - job.start;
    let outcome: AlertOutcome = 'done';
    // nothing new and no error to see: stopped some other way (Esc, another tab)
    if (!result) outcome = !stopped.has(tab) && errorShown(tab) ? 'error' : 'stopped';
    else if (stopped.has(tab)) outcome = 'stopped';
    stopped.delete(tab);
    // a job stopped by hand needs no alert
    if (outcome === 'stopped') return;

    const prompt = result ? parseInfotext(result.infotext).prompt : '';
    const info: AlertInfo = {
      count: result?.images.length || 0,
      elapsed,
      outcome,
      prompt,
      tab,
      thumb: result?.images[0] ? await makeThumb(result.images[0], 160) : undefined,
    };

    if (opt.sound && (outcome === 'done' || opt.soundError) && fits(opt.soundWhen)) {
      playSound({ customUrl: opt.soundCustomUrl, kind: outcome, name: opt.soundName, volume: opt.soundVolume });
    }

    if (!opt.notify || (outcome === 'error' && !opt.notifyError)) return;
    const away = document.hidden || !document.hasFocus();
    if (away && 'Notification' in window && Notification.permission === 'granted') {
      if (!fits(opt.notifyWhen)) return;
      try {
        const head = outcome === 'done' ? opt.text.done : opt.text.error;
        const meta =
          outcome === 'done'
            ? `${info.count} ${opt.text.images} · ${formatElapsed(elapsed, opt.text.seconds)}`
            : formatElapsed(elapsed, opt.text.seconds);
        const body = prompt ? `${meta}\n${prompt.length > 140 ? `${prompt.slice(0, 140)}…` : prompt}` : meta;
        const notification = new Notification(`${head} · ${tab}`, {
          body,
          icon: info.thumb,
          silent: opt.sound,
          tag: 'lobe-generation',
        });
        notification.addEventListener('click', () => {
          window.focus();
          notification.close();
        });
      } catch {
        // some browsers only allow notifications from a service worker
      }
    } else if (opt.notifyWhen === 'always' || !away) {
      // on screen: the in-page card, when it is switched on
      opt.toast?.(info);
    }
  });

  return () => {
    document.removeEventListener('click', onClick, true);
    offStart();
    offEnd();
  };
};
