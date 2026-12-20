import { Form } from '@lobehub/ui';
import { Segmented, Select, Switch } from 'antd';
import isEqual from 'fast-deep-equal';
import { memo, useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { type WebuiSetting, selectors, useAppStore } from '@/store';

import { SettingItemGroup } from './types';
import ValueSlider from './ValueSlider';

const BARS = ['classic', 'aurora', 'spectrum', 'segmented', 'slim'] as const;
const FRAMES = ['off', 'glow', 'rainbow', 'pulse', 'ambient', 'scan', 'orbit'] as const;

/** Progress bar, result frame and UI animations. */
const SettingForm = memo(() => {
  const setting = useAppStore(selectors.currentSetting, isEqual);
  const onSetSetting = useAppStore((st) => st.onSetSetting);
  const [raw, setRaw] = useState<WebuiSetting>(setting);
  const { t } = useTranslation();

  const onFinish = useCallback((value: WebuiSetting) => {
    onSetSetting(value);
    location.reload();
  }, []);

  const noBar = raw.progressBarStyle === 'classic';
  const noFrame = raw.resultFrameStyle === 'off';
  const still = raw.motionLevel === 'off';

  const groups: SettingItemGroup[] = useMemo(
    () => [
      {
        children: [
          {
            children: (
              <Select
                options={BARS.map((value) => ({
                  label: t(`setting.progressBarStyle.${value}` as any) as string,
                  value,
                }))}
                style={{ minWidth: 200 }}
              />
            ),
            desc: t('setting.progressBarStyle.desc'),
            label: t('setting.progressBarStyle.title'),
            name: 'progressBarStyle',
          },
          {
            children: <ValueSlider max={40} min={4} step={1} unit={'px'} />,
            desc: t('setting.progressBarHeight.desc'),
            divider: false,
            hidden: noBar,
            label: t('setting.progressBarHeight.title'),
            name: 'progressBarHeight',
          },
          {
            children: <Switch />,
            desc: t('setting.progressBarLabel.desc'),
            divider: false,
            hidden: noBar,
            label: t('setting.progressBarLabel.title'),
            name: 'progressBarLabel',
            valuePropName: 'checked',
          },
        ],
        title: t('setting.group.progressBar'),
      },
      {
        children: [
          {
            children: (
              <Select
                options={FRAMES.map((value) => ({
                  label: t(`setting.resultFrameStyle.${value}` as any) as string,
                  value,
                }))}
                style={{ minWidth: 200 }}
              />
            ),
            desc: t('setting.resultFrameStyle.desc'),
            label: t('setting.resultFrameStyle.title'),
            name: 'resultFrameStyle',
          },
          {
            children: <ValueSlider max={150} min={50} step={5} unit={'%'} />,
            desc: t('setting.resultFrameIntensity.desc'),
            divider: false,
            hidden: noFrame,
            label: t('setting.resultFrameIntensity.title'),
            name: 'resultFrameIntensity',
          },
          {
            children: <ValueSlider max={200} min={25} step={5} unit={'%'} />,
            desc: t('setting.resultFrameSpeed.desc'),
            divider: false,
            hidden: noFrame,
            label: t('setting.resultFrameSpeed.title'),
            name: 'resultFrameSpeed',
          },
          {
            children: <Switch />,
            desc: t('setting.resultFrameFinish.desc'),
            divider: false,
            hidden: noFrame,
            label: t('setting.resultFrameFinish.title'),
            name: 'resultFrameFinish',
            valuePropName: 'checked',
          },
        ],
        title: t('setting.group.resultFrame'),
      },
      {
        children: [
          {
            children: (
              <Segmented
                options={(['full', 'subtle', 'off'] as const).map((value) => ({
                  label: t(`setting.motionLevel.${value}` as any) as string,
                  value,
                }))}
              />
            ),
            desc: t('setting.motionLevel.desc'),
            label: t('setting.motionLevel.title'),
            name: 'motionLevel',
          },
          {
            children: <Switch />,
            desc: t('setting.motionHoverLift.desc'),
            divider: false,
            hidden: still,
            label: t('setting.motionHoverLift.title'),
            name: 'motionHoverLift',
            valuePropName: 'checked',
          },
          {
            children: <Switch />,
            desc: t('setting.motionPress.desc'),
            divider: false,
            hidden: still,
            label: t('setting.motionPress.title'),
            name: 'motionPress',
            valuePropName: 'checked',
          },
          {
            children: <Switch />,
            desc: t('setting.motionPanels.desc'),
            divider: false,
            hidden: still,
            label: t('setting.motionPanels.title'),
            name: 'motionPanels',
            valuePropName: 'checked',
          },
          {
            children: (
              <Segmented
                options={(['none', 'fade', 'slide'] as const).map((value) => ({
                  label: t(`setting.motionTabs.${value}` as any) as string,
                  value,
                }))}
              />
            ),
            desc: t('setting.motionTabs.desc'),
            divider: false,
            hidden: still,
            label: t('setting.motionTabs.title'),
            name: 'motionTabs',
          },
          {
            children: <Switch />,
            desc: t('setting.reduceAnimation.desc'),
            label: t('setting.reduceAnimation.title'),
            name: 'liteAnimation',
            valuePropName: 'checked',
          },
        ],
        title: t('setting.group.motion'),
      },
    ],
    [noBar, noFrame, still],
  );

  return (
    <Form
      id="theme_settings"
      initialValues={setting}
      items={groups}
      onFinish={onFinish}
      onValuesChange={(_, v) => setRaw(v)}
      style={{ flex: 1 }}
      variant={'pure'}
    />
  );
});

export default SettingForm;
