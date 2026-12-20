import { Form } from '@lobehub/ui';
import { Button, Checkbox, Input, Segmented, Select, Switch } from 'antd';
import isEqual from 'fast-deep-equal';
import { Play } from 'lucide-react';
import { memo, useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Flexbox } from 'react-layout-kit';

import { playSound } from '@/features/Tools/sound';
import { type WebuiSetting, selectors, useAppStore } from '@/store';

import { SettingItemGroup } from './types';
import ValueSlider from './ValueSlider';

const ITEMS = ['cpu', 'ram', 'gpu', 'vram', 'temp', 'power', 'disk'] as const;
const SOUNDS = ['chime', 'bell', 'soft', 'pop', 'arcade', 'custom'] as const;

const SettingForm = memo(() => {
  const setting = useAppStore(selectors.currentSetting, isEqual);
  const onSetSetting = useAppStore((st) => st.onSetSetting);
  const [raw, setRaw] = useState<WebuiSetting>(setting);
  const { t } = useTranslation();

  const onFinish = useCallback((value: WebuiSetting) => {
    onSetSetting(value);
    location.reload();
  }, []);

  // The browser only shows its permission prompt in response to a click.
  const onValuesChange = useCallback((changed: Partial<WebuiSetting>, all: WebuiSetting) => {
    if (changed.enableNotification && 'Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission().catch(() => undefined);
    }
    setRaw(all);
  }, []);

  const when = (key: 'notifyWhen' | 'soundWhen') => (
    <Segmented
      options={[
        { label: t(`setting.${key}.hidden` as any) as string, value: 'hidden' },
        { label: t(`setting.${key}.always` as any) as string, value: 'always' },
      ]}
    />
  );

  const preview = (kind: 'done' | 'error') =>
    playSound({ customUrl: raw.soundCustomUrl, kind, name: raw.soundName, volume: raw.soundVolume });

  const groups: SettingItemGroup[] = useMemo(
    () => [
      {
        children: [
          {
            children: <Switch />,
            desc: t('setting.notification.desc'),
            label: t('setting.notification.title'),
            name: 'enableNotification',
            valuePropName: 'checked',
          },
          {
            children: when('notifyWhen'),
            desc: t('setting.notifyWhen.desc'),
            divider: false,
            hidden: !raw.enableNotification,
            label: t('setting.notifyWhen.title'),
            name: 'notifyWhen',
          },
          {
            children: <Switch />,
            desc: t('setting.notifyToast.desc'),
            divider: false,
            hidden: !raw.enableNotification,
            label: t('setting.notifyToast.title'),
            name: 'notifyToast',
            valuePropName: 'checked',
          },
          {
            children: <Switch />,
            desc: t('setting.notifyError.desc'),
            divider: false,
            hidden: !raw.enableNotification,
            label: t('setting.notifyError.title'),
            name: 'notifyError',
            valuePropName: 'checked',
          },
        ],
        title: t('setting.group.alerts'),
      },
      {
        children: [
          {
            children: <Switch />,
            desc: t('setting.soundEnabled.desc'),
            label: t('setting.soundEnabled.title'),
            name: 'soundEnabled',
            valuePropName: 'checked',
          },
          {
            children: (
              <Select
                options={SOUNDS.map((value) => ({ label: t(`setting.soundName.${value}` as any) as string, value }))}
                style={{ minWidth: 200 }}
              />
            ),
            desc: t('setting.soundName.desc'),
            divider: false,
            hidden: !raw.soundEnabled,
            label: t('setting.soundName.title'),
            name: 'soundName',
          },
          {
            children: <Input placeholder={'/file=…/done.mp3'} style={{ width: 320 }} />,
            desc: t('setting.soundCustomUrl.desc'),
            divider: false,
            hidden: !raw.soundEnabled || raw.soundName !== 'custom',
            label: t('setting.soundCustomUrl.title'),
            name: 'soundCustomUrl',
          },
          {
            children: <ValueSlider max={100} min={0} step={5} unit={'%'} />,
            desc: t('setting.soundVolume.desc'),
            divider: false,
            hidden: !raw.soundEnabled,
            label: t('setting.soundVolume.title'),
            name: 'soundVolume',
          },
          {
            children: when('soundWhen'),
            desc: t('setting.soundWhen.desc'),
            divider: false,
            hidden: !raw.soundEnabled,
            label: t('setting.soundWhen.title'),
            name: 'soundWhen',
          },
          {
            children: <Switch />,
            desc: t('setting.soundError.desc'),
            divider: false,
            hidden: !raw.soundEnabled,
            label: t('setting.soundError.title'),
            name: 'soundError',
            valuePropName: 'checked',
          },
          {
            children: (
              <Flexbox gap={8} horizontal>
                <Button icon={<Play size={14} />} onClick={() => preview('done')}>
                  {t('setting.soundPreview.done')}
                </Button>
                <Button icon={<Play size={14} />} onClick={() => preview('error')}>
                  {t('setting.soundPreview.error')}
                </Button>
              </Flexbox>
            ),
            desc: t('setting.soundPreview.desc'),
            divider: false,
            hidden: !raw.soundEnabled,
            label: t('setting.soundPreview.title'),
          },
        ],
        title: t('setting.group.sound'),
      },
      {
        children: [
          {
            children: <Switch />,
            desc: t('setting.statusBar.desc'),
            label: t('setting.statusBar.title'),
            name: 'statusBar',
            valuePropName: 'checked',
          },
          {
            children: (
              <Segmented
                options={(['bottom', 'floating'] as const).map((value) => ({
                  label: t(`setting.statusBarPosition.${value}` as any) as string,
                  value,
                }))}
              />
            ),
            desc: t('setting.statusBarPosition.desc'),
            divider: false,
            hidden: !raw.statusBar,
            label: t('setting.statusBarPosition.title'),
            name: 'statusBarPosition',
          },
          {
            children: (
              <Checkbox.Group
                options={ITEMS.map((value) => ({ label: t(`setting.statusBarItems.${value}` as any) as string, value }))}
                style={{ justifyContent: 'flex-end', maxWidth: 360, rowGap: 6 }}
              />
            ),
            desc: t('setting.statusBarItems.desc'),
            divider: false,
            hidden: !raw.statusBar,
            label: t('setting.statusBarItems.title'),
            name: 'statusBarItems',
          },
          {
            children: <ValueSlider max={95} min={60} step={1} unit={'°C'} />,
            desc: t('setting.statusBarWarnTemp.desc'),
            divider: false,
            hidden: !raw.statusBar,
            label: t('setting.statusBarWarnTemp.title'),
            name: 'statusBarWarnTemp',
          },
        ],
        title: t('setting.group.statusBar'),
      },
    ],
    [raw.enableNotification, raw.soundEnabled, raw.soundName, raw.soundCustomUrl, raw.soundVolume, raw.statusBar],
  );

  return (
    <Form
      id="theme_settings"
      initialValues={setting}
      items={groups}
      onFinish={onFinish}
      onValuesChange={onValuesChange}
      style={{ flex: 1 }}
      variant={'pure'}
    />
  );
});

export default SettingForm;
