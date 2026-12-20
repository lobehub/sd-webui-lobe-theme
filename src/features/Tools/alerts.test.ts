import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const results = vi.hoisted(() => ({ next: undefined as any }));

vi.mock('./results', () => ({
  makeThumb: async() => 'data:thumb',
  resultSignature: () => 'before',
  waitForResult: async() => results.next,
}));
vi.mock('@/scripts/webui', () => ({ parseInfotext: () => ({ prompt: 'a cat' }) }));

const played = vi.hoisted(() => [] as any[]);
vi.mock('./sound', () => ({ playSound: (o: any) => played.push(o), unlockAudio: () => undefined }));

const { startAlerts } = await import('./alerts');
const { bus } = await import('./bus');

const base = {
  notify: true,
  notifyError: true,
  notifyWhen: 'hidden' as const,
  sound: true,
  soundCustomUrl: '',
  soundError: true,
  soundName: 'chime' as const,
  soundVolume: 60,
  soundWhen: 'always' as const,
  text: { done: 'Done', error: 'Failed', images: 'images', seconds: 's' },
};

const flush = () =>
  new Promise<void>((r) => {
    setTimeout(r, 0);
  });

describe('startAlerts', () => {
  let stop: () => void;
  const toasts: any[] = [];
  beforeEach(() => {
    vi.spyOn(document, 'hasFocus').mockReturnValue(true);
    played.length = 0;
    toasts.length = 0;
    document.body.innerHTML = '<div id="html_info_txt2img"></div><button id="txt2img_interrupt"></button>';
    stop = startAlerts({ ...base, toast: (i) => toasts.push(i) });
  });
  afterEach(() => stop());

  it('plays the done sound and shows a card for a finished job', async() => {
    results.next = { images: ['/a.png', '/b.png'], infotext: 'x', tab: 'txt2img' };
    bus.emit('gen:start', { id: '1', tab: 'txt2img' });
    bus.emit('gen:end', { id: '1', tab: 'txt2img' });
    await flush();
    await flush();
    expect(played).toEqual([expect.objectContaining({ kind: 'done', name: 'chime', volume: 60 })]);
    expect(toasts[0]).toMatchObject({ count: 2, outcome: 'done', prompt: 'a cat', thumb: 'data:thumb' });
  });

  it('reports a failure when the WebUI shows an error', async() => {
    results.next = undefined;
    document.querySelector('#html_info_txt2img')!.innerHTML = '<div class="error">Error: CUDA out of memory</div>';
    bus.emit('gen:start', { id: '2', tab: 'txt2img' });
    bus.emit('gen:end', { id: '2', tab: 'txt2img' });
    await flush();
    await flush();
    expect(played[0]).toMatchObject({ kind: 'error' });
    expect(toasts[0]).toMatchObject({ outcome: 'error' });
  });

  it('stays quiet after Interrupt', async() => {
    results.next = undefined;
    bus.emit('gen:start', { id: '3', tab: 'txt2img' });
    (document.querySelector('#txt2img_interrupt') as HTMLButtonElement).click();
    bus.emit('gen:end', { id: '3', tab: 'txt2img' });
    await flush();
    await flush();
    expect(played).toEqual([]);
    expect(toasts).toEqual([]);
  });

  it('ignores Extras and other tabs', async() => {
    bus.emit('gen:start', { id: '4', tab: 'extras' });
    bus.emit('gen:end', { id: '4', tab: 'extras' });
    await flush();
    expect(played).toEqual([]);
  });
});
