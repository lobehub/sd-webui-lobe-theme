/**
 * Start-up splash screen: shown from the moment the theme's script runs until
 * the WebUI and the theme are ready, then it leaves with the chosen transition.
 *
 * Plain DOM, not React: it has to be up before React, the store and Gradio
 * are. It reads the settings saved in localStorage by the last page load (the
 * server copy arrives too late), so a change shows from the next start.
 */
import { adjustHue } from 'polished';

import { LTR_VERSION } from '@/const/version';
import { settingColor } from '@/features/Setting/data';
import { DEFAULT_SETTING, SETTING_KEY, type WebuiSetting } from '@/store';

const ID = 'lobe-splash';
/** never in the way for longer than this, whatever happens to the start-up */
const FAILSAFE_MS = 25_000;

let started = 0;
let element: HTMLElement | undefined;
let minTime = 0;
let leaving = false;

const readSetting = (): WebuiSetting => {
  try {
    return { ...DEFAULT_SETTING, ...JSON.parse(localStorage.getItem(SETTING_KEY) || 'null') };
  } catch {
    return DEFAULT_SETTING;
  }
};

const escapeHtml = (text: string) =>
  text.replaceAll(/["&'<>]/g, (c) => `&#${c.codePointAt(0)};`);

const isImageUrl = (url?: string) => !!url && /^(https?:|data:image\/|\/|\.\/)/.test(url.trim());

const logoHtml = (s: WebuiSetting) => {
  if (s.logoType === 'none') return '';
  if (s.logoType === 'custom' && isImageUrl(s.logoCustomUrl)) {
    return `<img class="lobe-splash-logo" alt="" src="${escapeHtml(s.logoCustomUrl!.trim())}">`;
  }
  if (s.logoType === 'custom' && s.logoCustomUrl?.trim()) {
    return `<div class="lobe-splash-logo lobe-splash-emoji">${escapeHtml(s.logoCustomUrl.trim())}</div>`;
  }
  return '<img class="lobe-splash-logo" alt="" src="/lobe/assets/logo/logo-3d.webp">';
};

const STYLE = `
#${ID} {
  --c1: #6d5dfc; --c2: #22d3ee; --dim: 0.35; --ease: cubic-bezier(.2,.8,.2,1);
  position: fixed; inset: 0; z-index: 2147483000; overflow: hidden;
  display: flex; align-items: center; justify-content: center;
  color: #fff; background: #07070b; cursor: progress;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  user-select: none;
}
#${ID} .lobe-splash-bg { position: absolute; inset: -10%; background-size: cover; background-position: center; }
#${ID}[data-bg='aurora'] .lobe-splash-bg {
  background:
    radial-gradient(40% 50% at 20% 30%, color-mix(in srgb, var(--c1) 70%, transparent), transparent 70%),
    radial-gradient(45% 55% at 80% 70%, color-mix(in srgb, var(--c2) 60%, transparent), transparent 70%),
    radial-gradient(35% 40% at 60% 20%, color-mix(in srgb, var(--c1) 35%, var(--c2)), transparent 70%),
    #07070b;
  filter: blur(40px) saturate(1.2);
  animation: lobe-splash-drift 9s ease-in-out infinite alternate;
}
#${ID}[data-bg='mesh'] .lobe-splash-bg {
  background:
    conic-gradient(from 210deg at 50% 50%, var(--c1), var(--c2), color-mix(in srgb, var(--c1) 50%, #000), var(--c1));
  filter: blur(80px) saturate(1.1);
  opacity: .75;
  animation: lobe-splash-spin 18s linear infinite;
}
#${ID}[data-bg='minimal'] .lobe-splash-bg {
  background: radial-gradient(60% 60% at 50% 45%, color-mix(in srgb, var(--c1) 22%, #0b0b10), #07070b 70%);
}
#${ID}[data-bg='image'] .lobe-splash-bg { inset: 0; }
#${ID} .lobe-splash-art { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
/* nebula: a star field with two slow clouds */
#${ID}[data-bg='nebula'] .lobe-splash-bg {
  background:
    radial-gradient(30% 25% at 30% 40%, color-mix(in srgb, var(--c1) 55%, transparent), transparent 70%),
    radial-gradient(28% 30% at 68% 58%, color-mix(in srgb, var(--c2) 45%, transparent), transparent 70%),
    radial-gradient(80% 80% at 50% 50%, #0c0a1c, #030308 75%);
  filter: blur(30px);
  animation: lobe-splash-drift 14s ease-in-out infinite alternate;
}
#${ID} .lobe-splash-stars { position: absolute; top: 0; left: 0; width: 2px; height: 2px; border-radius: 50%; background: transparent; }
#${ID} .lobe-splash-stars.s1 { animation: lobe-splash-twinkle 3.2s ease-in-out infinite alternate; }
#${ID} .lobe-splash-stars.s2 { width: 1px; height: 1px; animation: lobe-splash-twinkle 2.1s ease-in-out .8s infinite alternate; }
/* waves: layered swells along the bottom */
#${ID}[data-bg='waves'] .lobe-splash-bg {
  background: linear-gradient(180deg, #06060c 0%, color-mix(in srgb, var(--c1) 18%, #06060c) 60%, color-mix(in srgb, var(--c2) 22%, #06060c));
}
#${ID} .lobe-splash-wave {
  position: absolute; left: 0; width: 200%; height: 46%; bottom: -4%; opacity: .55;
  filter: drop-shadow(0 -6px 24px color-mix(in srgb, var(--c1) 60%, transparent));
  background-repeat: repeat-x; background-size: 50% 100%;
  animation: lobe-splash-wave 12s linear infinite;
}
#${ID} .lobe-splash-wave.w2 { height: 38%; opacity: .4; animation-duration: 18s; animation-direction: reverse; }
#${ID} .lobe-splash-wave.w3 { height: 28%; opacity: .85; filter: none; animation-duration: 9s; }
/* horizon: a retro grid floor running towards a glowing sun */
#${ID}[data-bg='horizon'] .lobe-splash-bg {
  inset: 0;
  background: linear-gradient(180deg, #05040b 0%, color-mix(in srgb, var(--c1) 30%, #05040b) 48%, #05040b 52%);
}
#${ID} .lobe-splash-sun {
  position: absolute; left: 50%; top: 50%; width: min(30vw, 360px); aspect-ratio: 1; transform: translate(-50%, -100%);
  border-radius: 50%;
  background: linear-gradient(180deg, var(--c2), var(--c1));
  -webkit-mask: repeating-linear-gradient(180deg, #000 0 14px, transparent 14px 18px) bottom / 100% 45% no-repeat, linear-gradient(#000, #000) top / 100% 55% no-repeat;
  mask: repeating-linear-gradient(180deg, #000 0 14px, transparent 14px 18px) bottom / 100% 45% no-repeat, linear-gradient(#000, #000) top / 100% 55% no-repeat;
  filter: drop-shadow(0 0 60px color-mix(in srgb, var(--c1) 70%, transparent));
  opacity: .55;
}
#${ID} .lobe-splash-floor {
  position: absolute; left: -50%; right: -50%; top: 50%; bottom: -40%;
  background:
    linear-gradient(180deg, #05040b 0%, transparent 30%),
    repeating-linear-gradient(90deg, color-mix(in srgb, var(--c2) 70%, transparent) 0 2px, transparent 2px 80px),
    repeating-linear-gradient(180deg, color-mix(in srgb, var(--c1) 80%, transparent) 0 2px, transparent 2px 60px);
  transform: perspective(300px) rotateX(62deg);
  transform-origin: top center;
  animation: lobe-splash-floor 1.6s linear infinite;
}
/* bokeh: soft out-of-focus lights drifting up */
#${ID}[data-bg='bokeh'] .lobe-splash-bg {
  background: radial-gradient(90% 90% at 50% 60%, color-mix(in srgb, var(--c1) 14%, #08080d), #050507 80%);
}
#${ID} .lobe-splash-orb {
  position: absolute; bottom: -20%; border-radius: 50%; filter: blur(6px); mix-blend-mode: screen;
  animation: lobe-splash-rise linear infinite;
}
#${ID} .lobe-splash-dim { position: absolute; inset: 0; background: rgb(0 0 0 / var(--dim)); }
#${ID} .lobe-splash-grain {
  position: absolute; inset: 0; opacity: .08; mix-blend-mode: overlay; pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E");
}
#${ID} .lobe-splash-center {
  position: relative; display: flex; flex-direction: column; align-items: center; gap: 18px;
  text-align: center; padding: 24px; animation: lobe-splash-in .9s var(--ease) both;
}
#${ID} .lobe-splash-logo { height: 96px; max-width: 60vw; object-fit: contain; filter: drop-shadow(0 12px 32px rgb(0 0 0 / 45%)); }
#${ID} .lobe-splash-emoji { font-size: 80px; line-height: 1; }
#${ID} .lobe-splash-title { font-size: clamp(28px, 4vw, 48px); font-weight: 700; letter-spacing: -0.02em; text-shadow: 0 4px 24px rgb(0 0 0 / 40%); }
#${ID} .lobe-splash-sub { font-size: 14px; opacity: .72; }
#${ID} .lobe-splash-bar { width: min(280px, 60vw); height: 3px; border-radius: 3px; overflow: hidden; background: rgb(255 255 255 / 14%); }
#${ID} .lobe-splash-bar > i {
  display: block; width: 40%; height: 100%; border-radius: inherit;
  background: linear-gradient(90deg, var(--c1), var(--c2));
  animation: lobe-splash-load 1.3s ease-in-out infinite;
}
#${ID} .lobe-splash-version { position: absolute; bottom: 18px; left: 0; right: 0; font-size: 12px; opacity: .6; text-align: center; padding: 0 16px; }
#${ID}.lobe-splash-reduced * { animation: none !important; }
#${ID}.lobe-splash-out { pointer-events: none; transition: opacity .6s var(--ease), transform .7s var(--ease), filter .6s var(--ease), clip-path .7s var(--ease); }
#${ID}.lobe-splash-out[data-transition='fade'] { opacity: 0; }
#${ID}.lobe-splash-out[data-transition='zoom'] { opacity: 0; transform: scale(1.12); }
#${ID}.lobe-splash-out[data-transition='slide'] { transform: translateY(-100%); }
#${ID}.lobe-splash-out[data-transition='blur'] { opacity: 0; filter: blur(24px); }
#${ID}[data-transition='curtain'] { clip-path: inset(0 0 0 0); }
#${ID}.lobe-splash-out[data-transition='curtain'] { clip-path: inset(0 50% 0 50%); }
@keyframes lobe-splash-in { from { opacity: 0; transform: translateY(12px) scale(.98); } }
@keyframes lobe-splash-load { 0% { transform: translateX(-110%); } 100% { transform: translateX(260%); } }
@keyframes lobe-splash-drift { to { transform: translate3d(4%, -3%, 0) scale(1.06); } }
@keyframes lobe-splash-spin { to { transform: rotate(360deg); } }
@keyframes lobe-splash-twinkle { from { opacity: .35; } to { opacity: 1; } }
@keyframes lobe-splash-wave { to { transform: translateX(-50%); } }
@keyframes lobe-splash-floor { to { background-position: 0 0, 0 0, 0 60px; } }
@keyframes lobe-splash-rise { from { transform: translateY(0) scale(.9); opacity: 0; } 15% { opacity: var(--o, .6); } 85% { opacity: var(--o, .6); } to { transform: translateY(-130vh) scale(1.1); opacity: 0; } }
`;

/** The version line: the theme's, then what the page already knows. */
const versionText = () => {
  const parts = [`Lobe Theme Redux v${LTR_VERSION}`];
  const gradio = (window as any).gradio_config?.version;
  if (gradio) parts.push(`Gradio ${gradio}`);
  try {
    const footer = gradioApp()?.querySelector?.('#footer .versions');
    const text = footer?.textContent?.replaceAll(/\s+/g, ' ').trim();
    if (text) return `${parts[0]} · ${text}`;
  } catch {
    // no app yet
  }
  return parts.join(' · ');
};

/** A fixed pseudo-random sequence, so the art looks the same every start. */
const seeded = (seed: number) => {
  let state = seed;
  return () => {
    state = (state * 16_807) % 2_147_483_647;
    return (state - 1) / 2_147_483_646;
  };
};

const waveSvg = (color: string, amp: number) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 100" preserveAspectRatio="none"><path d="M0 ${50 - amp} C100 ${50 - amp * 2} 100 ${50 + amp} 200 ${50 - amp} S300 ${50 - amp * 2} 400 ${50 - amp} V100 H0Z" fill="${color}"/></svg>`;
  // single quotes around the URL: it sits inside a double-quoted style attribute
  return `url('data:image/svg+xml,${encodeURIComponent(svg).replaceAll("'", '%27')}')`;
};

/** The extra layers some backgrounds draw on top of their gradient. */
const artHtml = (bg: string, c1: string, c2: string) => {
  const rnd = seeded(7);
  if (bg === 'nebula') {
    const stars = (n: number) =>
      Array.from({ length: n }, () => {
        const a = (0.4 + rnd() * 0.6).toFixed(2);
        return `${(rnd() * 100).toFixed(2)}vw ${(rnd() * 100).toFixed(2)}vh 0 ${rnd() > 0.92 ? 1 : 0}px rgb(255 255 255 / ${a})`;
      }).join(',');
    return `<div class="lobe-splash-art"><i class="lobe-splash-stars s1" style="box-shadow:${stars(140)}"></i><i class="lobe-splash-stars s2" style="box-shadow:${stars(220)}"></i></div>`;
  }
  if (bg === 'waves') {
    const layer = (cls: string, color: string, amp: number) =>
      `<i class="lobe-splash-wave ${cls}" style="background-image:${waveSvg(color, amp)}"></i>`;
    return `<div class="lobe-splash-art">${layer('w2', c2, 14)}${layer('w1', c1, 10)}${layer('w3', '#07070b', 8)}</div>`;
  }
  if (bg === 'horizon') return '<div class="lobe-splash-art"><i class="lobe-splash-sun"></i><i class="lobe-splash-floor"></i></div>';
  if (bg === 'bokeh') {
    const orbs = Array.from({ length: 22 }, (_, i) => {
      const size = 24 + rnd() * 140;
      const color = i % 2 ? c1 : c2;
      return `<i class="lobe-splash-orb" style="left:${(rnd() * 100).toFixed(1)}%;width:${size.toFixed(0)}px;height:${size.toFixed(0)}px;background:radial-gradient(circle at 35% 35%, ${color}, transparent 70%);--o:${(0.25 + rnd() * 0.5).toFixed(2)};animation-duration:${(9 + rnd() * 12).toFixed(1)}s;animation-delay:-${(rnd() * 20).toFixed(1)}s"></i>`;
    }).join('');
    return `<div class="lobe-splash-art">${orbs}</div>`;
  }
  return '';
};

const leave = (now = false) => {
  if (!element || leaving) return;
  const wait = now ? 0 : Math.max(0, minTime - (performance.now() - started));
  leaving = true;
  window.setTimeout(() => {
    const el = element;
    if (!el) return;
    const version = el.querySelector('.lobe-splash-version');
    if (version) version.textContent = versionText();
    el.classList.add('lobe-splash-out');
    const done = () => {
      el.remove();
      document.querySelector(`#${ID}-style`)?.remove();
      element = undefined;
    };
    el.addEventListener('transitionend', done, { once: true });
    window.setTimeout(done, 1200);
  }, wait);
};

const build = (s: WebuiSetting) => {
  const primary = settingColor('primary', s.primaryColor) || '#6d5dfc';
  let secondary = settingColor('primary', s.secondaryColor);
  if (!secondary) {
    try {
      secondary = adjustHue(150, primary);
    } catch {
      secondary = '#22d3ee';
    }
  }
  const background = s.splashBackground === 'image' && !isImageUrl(s.splashImage) ? 'aurora' : s.splashBackground;
  const title = (s.splashTitle ?? '').trim() || 'Stable Diffusion';

  const style = document.createElement('style');
  style.id = `${ID}-style`;
  style.textContent = STYLE;

  const root = document.createElement('div');
  root.id = ID;
  root.dataset.bg = background || 'aurora';
  root.dataset.transition = s.splashTransition || 'fade';
  root.style.setProperty('--c1', primary);
  root.style.setProperty('--c2', secondary);
  root.style.setProperty('--dim', String(Math.min(0.9, Math.max(0, (s.splashDim ?? 35) / 100))));
  if (s.liteAnimation || matchMedia?.('(prefers-reduced-motion: reduce)').matches) root.classList.add('lobe-splash-reduced');
  root.setAttribute('role', 'status');
  root.setAttribute('aria-label', title);
  root.title = 'Click to skip';

  const image =
    background === 'image'
      ? ` style="background-image:url('${escapeHtml(s.splashImage!.trim()).replaceAll("'", '%27')}');background-size:${s.splashImageFit === 'contain' ? 'contain' : 'cover'};background-repeat:no-repeat;background-color:#07070b"`
      : '';
  root.innerHTML = `
    <div class="lobe-splash-bg"${image}></div>
    ${artHtml(root.dataset.bg, primary, secondary)}
    <div class="lobe-splash-dim"></div>
    <div class="lobe-splash-grain"></div>
    <div class="lobe-splash-center">
      ${s.splashShowLogo === false ? '' : logoHtml(s)}
      <div class="lobe-splash-title">${escapeHtml(title)}</div>
      ${s.splashSubtitle?.trim() ? `<div class="lobe-splash-sub">${escapeHtml(s.splashSubtitle.trim())}</div>` : ''}
      <div class="lobe-splash-bar"><i></i></div>
    </div>
    ${s.splashShowVersion === false ? '' : `<div class="lobe-splash-version">${escapeHtml(versionText())}</div>`}
  `;
  root.addEventListener('click', () => leave(true));
  return { root, style };
};

/** Put the splash up, if it is on. Safe to call before the body exists. */
export const startSplash = () => {
  if (element || document.getElementById(ID)) return;
  const s = readSetting();
  if (!s.splashEnabled) return;
  started = performance.now();
  minTime = Math.min(8000, Math.max(0, Number(s.splashMinTime) || 0));
  const { root, style } = build(s);
  element = root;
  (document.head || document.documentElement).append(style);
  const attach = () => (document.body || document.documentElement).append(root);
  if (document.body) attach();
  else document.addEventListener('DOMContentLoaded', attach, { once: true });
  window.setTimeout(() => leave(true), FAILSAFE_MS);
};

/** The theme and the WebUI are ready: let the splash go (after its minimum time). */
export const endSplash = () => leave();

/** Theme Settings' preview: show the splash with these settings, for a few seconds. */
export const previewSplash = (s: WebuiSetting, ms = 2500) => {
  if (element) return;
  started = performance.now();
  minTime = ms;
  leaving = false;
  const { root, style } = build({ ...s, splashEnabled: true });
  element = root;
  document.head.append(style);
  document.body.append(root);
  leave();
};
