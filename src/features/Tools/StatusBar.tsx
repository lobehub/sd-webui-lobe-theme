/**
 * A slim machine status bar: CPU, RAM, GPU load, VRAM, temperature, power
 * and disk, from /lobe/system (the same reading the System card uses; the
 * server caches it, so both cost one reading). Along the bottom of the page,
 * or as a small floating pill. Polls only while the page is visible.
 */
import { createStyles } from 'antd-style';
import { memo, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { WebuiSetting } from '@/store';

type Item = WebuiSetting['statusBarItems'][number];

interface Stats {
  cpu: number | null;
  disk: { total: number; used: number } | null;
  gpus: {
    name: string;
    power: number | null;
    power_limit: number | null;
    temp: number | null;
    util: number | null;
    vram_total: number;
    vram_used: number;
  }[];
  ram: { total: number; used: number } | null;
}

const INTERVAL = 2000;
export const STATUS_BAR_HEIGHT = 26;

const useStyles = createStyles(({ css, token }) => ({
  bar: css`
    position: fixed;
    z-index: 900;
    inset-block-end: 0;
    inset-inline: 0;

    display: flex;
    gap: 18px;
    align-items: center;

    height: ${STATUS_BAR_HEIGHT}px;
    padding-inline: 14px;

    font-size: 11.5px;
    font-variant-numeric: tabular-nums;
    color: ${token.colorTextSecondary};

    background: color-mix(in srgb, ${token.colorBgLayout} 88%, transparent);
    backdrop-filter: blur(10px) saturate(1.3);
    border-block-start: 1px solid ${token.colorBorderSecondary};
  `,
  floating: css`
    position: fixed;
    z-index: 900;
    inset-block-end: 12px;
    inset-inline-start: 50%;
    transform: translateX(-50%);

    display: flex;
    gap: 14px;
    align-items: center;

    height: 30px;
    padding-inline: 14px;

    font-size: 11.5px;
    font-variant-numeric: tabular-nums;
    color: ${token.colorTextSecondary};

    background: color-mix(in srgb, ${token.colorBgElevated} 85%, transparent);
    backdrop-filter: blur(12px) saturate(1.4);
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 999px;
    box-shadow: ${token.boxShadowSecondary};
  `,
  gpu: css`
    overflow: hidden;
    margin-inline-start: auto;
    color: ${token.colorTextTertiary};
    text-overflow: ellipsis;
    white-space: nowrap;
  `,
  item: css`
    display: flex;
    gap: 6px;
    align-items: center;
    white-space: nowrap;
  `,
  label: css`
    font-weight: 600;
    color: ${token.colorTextTertiary};
    letter-spacing: 0.02em;
  `,
  meter: css`
    position: relative;

    overflow: hidden;

    width: 34px;
    height: 4px;

    background: ${token.colorFillSecondary};
    border-radius: 2px;

    & > i {
      position: absolute;
      inset-block: 0;
      inset-inline-start: 0;
      border-radius: 2px;
      transition:
        width 600ms ${token.motionEaseOut},
        background 600ms;
    }
  `,
  value: css`
    min-width: 30px;
    color: ${token.colorText};
  `,
}));

const gb = (bytes: number) => (bytes / 1024 ** 3).toFixed(bytes >= 100 * 1024 ** 3 ? 0 : 1);

interface StatusBarProps {
  items: Item[];
  position: WebuiSetting['statusBarPosition'];
  warnTemp: number;
}

const StatusBar = memo<StatusBarProps>(({ items, position, warnTemp }) => {
  const { styles, theme } = useStyles();
  const { t } = useTranslation();
  const [stats, setStats] = useState<Stats>();

  useEffect(() => {
    let timer: number | undefined;
    let stopped = false;
    const tick = async() => {
      if (!document.hidden) {
        try {
          const res = await fetch('/lobe/system');
          if (res.ok) setStats(await res.json());
        } catch {
          // the server is restarting: try again next time
        }
      }
      if (!stopped) timer = window.setTimeout(tick, INTERVAL);
    };
    tick();
    return () => {
      stopped = true;
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (position !== 'bottom') return;
    document.body.classList.add('lobe-statusbar');
    return () => document.body.classList.remove('lobe-statusbar');
  }, [position]);

  const level = (percent: number) =>
    percent >= 90 ? theme.colorError : percent >= 70 ? theme.colorWarning : theme.colorSuccess;

  const gpu = stats?.gpus[0];
  const cells: { color?: string, key: Item; label: string; percent?: number; text: string; }[] = [];
  for (const key of items) {
    if (!stats) break;
    switch (key) {
      case 'cpu': {
        if (stats.cpu !== null) cells.push({ key, label: 'CPU', percent: stats.cpu, text: `${Math.round(stats.cpu)}%` });
        break;
      }
      case 'ram': {
        if (stats.ram) {
          cells.push({
            key,
            label: 'RAM',
            percent: (stats.ram.used / stats.ram.total) * 100,
            text: `${gb(stats.ram.used)}/${gb(stats.ram.total)} GB`,
          });
        }
        break;
      }
      case 'gpu': {
        if (gpu && gpu.util !== null) cells.push({ key, label: 'GPU', percent: gpu.util, text: `${gpu.util}%` });
        break;
      }
      case 'vram': {
        if (gpu && gpu.vram_total) {
          cells.push({
            key,
            label: 'VRAM',
            percent: (gpu.vram_used / gpu.vram_total) * 100,
            text: `${gb(gpu.vram_used)}/${gb(gpu.vram_total)} GB`,
          });
        }
        break;
      }
      case 'temp': {
        if (gpu && gpu.temp !== null) {
          const color =
            gpu.temp >= warnTemp ? theme.colorError : gpu.temp >= warnTemp - 10 ? theme.colorWarning : undefined;
          cells.push({ color, key, label: t('statusBar.temp'), text: `${gpu.temp}°C` });
        }
        break;
      }
      case 'power': {
        if (gpu && gpu.power !== null) {
          cells.push({
            key,
            label: t('statusBar.power'),
            percent: gpu.power_limit ? (gpu.power / gpu.power_limit) * 100 : undefined,
            text: `${Math.round(gpu.power)} W`,
          });
        }
        break;
      }
      case 'disk': {
        if (stats.disk) {
          cells.push({
            key,
            label: t('statusBar.disk'),
            percent: (stats.disk.used / stats.disk.total) * 100,
            text: `${gb(stats.disk.total - stats.disk.used)} GB ${t('statusBar.free')}`,
          });
        }
        break;
      }
    }
  }

  return (
    <div className={position === 'bottom' ? styles.bar : styles.floating} id={'lobe-statusbar'}>
      {!stats && <span>{t('statusBar.waiting')}</span>}
      {cells.map((c) => (
        <span className={styles.item} key={c.key}>
          <span className={styles.label}>{c.label}</span>
          {c.percent !== undefined && (
            <span className={styles.meter}>
              <i style={{ background: level(c.percent), width: `${Math.min(100, Math.max(2, c.percent))}%` }} />
            </span>
          )}
          <span className={styles.value} style={c.color ? { color: c.color, fontWeight: 600 } : undefined}>
            {c.text}
          </span>
        </span>
      ))}
      {position === 'bottom' && gpu && <span className={styles.gpu}>{gpu.name}</span>}
      {position === 'bottom' && stats && !gpu && <span className={styles.gpu}>{t('statusBar.noGpu')}</span>}
    </div>
  );
});

export default StatusBar;
