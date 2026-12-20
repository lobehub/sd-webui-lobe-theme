import { Form, Swatches } from '@lobehub/ui';
import { Form as AntForm, Button, ColorPicker, Input, Segmented, Select, Switch } from 'antd';
import isEqual from 'fast-deep-equal';
import { memo, useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Flexbox } from 'react-layout-kit';

import { Logo } from '@/components';
import { type WebuiSetting, selectors, useAppStore } from '@/store';
import { fontOptions } from '@/styles/appearance';

import { isHexColor } from '@/styles/colorScale';

import {
  type NeutralColor,
  type PrimaryColor,
  findCustomThemeName,
  neutralColorsSwatches,
  primaryColorsSwatches,
  settingColor,
} from './data';
import LayoutPresetPicker from './LayoutPresetPicker';
import PalettePicker, { type Palette } from './PalettePicker';
import ValueSlider from './ValueSlider';
import { SettingItemGroup } from './types';

const ACCENT_SWATCHES = [
  '#f43f5e', '#fb923c', '#f59e0b', '#e9c46a', '#a3be8c', '#34d399',
  '#14b8a6', '#22d3ee', '#38bdf8', '#6366f1', '#8b5cf6', '#c084fc',
];

interface ColorChooserProps {
  colors?: string[];
  onChange: (value?: string) => void;
  type: 'primary' | 'neutral';
  value?: string;
}

/** Preset swatches, plus a picker for any other colour. */
const ColorChooser = memo<ColorChooserProps>(({ type, value, onChange, colors }) => {
  const { t } = useTranslation();
  const shown = settingColor(type, value);
  return (
    <Flexbox align={'flex-end'} gap={10} style={{ maxWidth: 380 }}>
      <Flexbox horizontal justify={'flex-end'} wrap={'wrap'}>
        <Swatches
          activeColor={shown}
          colors={colors || (type === 'primary' ? primaryColorsSwatches : neutralColorsSwatches)}
          onSelect={(c) => onChange(findCustomThemeName(type, c))}
          size={22}
        />
      </Flexbox>
      <Flexbox align={'center'} gap={8} horizontal>
        <ColorPicker
          disabledAlpha
          onChangeComplete={(color) => onChange(color.toHexString())}
          showText={() => t('setting.customColor')}
          size={'small'}
          value={isHexColor(value) ? value : shown || '#888888'}
        />
        {value && (
          <Button onClick={() => onChange(undefined)} size={'small'} type={'text'}>
            {t('setting.resetColor')}
          </Button>
        )}
      </Flexbox>
    </Flexbox>
  );
});

const SettingForm = memo(() => {
  const setting = useAppStore(selectors.currentSetting, isEqual);
  const { onSetSetting, localeOptions } = useAppStore((st) => ({
    localeOptions: st.localeOptions,
    onSetSetting: st.onSetSetting,
  }));
  const [rawSetting, setRawSetting] = useState<WebuiSetting>(setting);
  const [primaryColor, setPrimaryColor] = useState<PrimaryColor | undefined>(
    setting.primaryColor || undefined,
  );
  const [neutralColor, setNeutralColor] = useState<NeutralColor | undefined>(
    setting.neutralColor || undefined,
  );
  const [secondaryColor, setSecondaryColor] = useState<PrimaryColor | undefined>(
    setting.secondaryColor || undefined,
  );

  const { t } = useTranslation();
  const [form] = AntForm.useForm();

  const onPickPalette = useCallback(
    (p: Palette) => {
      setPrimaryColor(p.primaryColor as PrimaryColor | undefined);
      setNeutralColor(p.neutralColor as NeutralColor | undefined);
      setSecondaryColor(p.secondaryColor as PrimaryColor | undefined);
      form.setFieldsValue({ colorMode: p.colorMode });
      setRawSetting((s) => ({ ...s, colorMode: p.colorMode }));
    },
    [form],
  );

  const onFinish = useCallback(
    (value: WebuiSetting) => {
      onSetSetting({ ...value, neutralColor, primaryColor, secondaryColor });
      location.reload();
    },
    [primaryColor, neutralColor, secondaryColor],
  );

  const theme: SettingItemGroup = useMemo(
    () => ({
      children: [
        {
          children: <Select options={localeOptions} />,
          desc: t('setting.language.desc'),
          label: t('setting.language.title'),
          name: 'i18n',
        },
        {
          children: <LayoutPresetPicker />,
          desc: t('setting.layoutPreset.desc'),
          label: t('setting.layoutPreset.title'),
          name: 'layoutPreset',
        },
        {
          children: <Switch />,
          desc: t('setting.reduceAnimation.desc'),
          label: t('setting.reduceAnimation.title'),
          name: 'liteAnimation',
          valuePropName: 'checked',
        },
        {
          children: (
            <PalettePicker
              onPick={onPickPalette}
              value={{ colorMode: rawSetting.colorMode, neutralColor, primaryColor, secondaryColor }}
            />
          ),
          desc: t('setting.palette.desc'),
          label: t('setting.palette.title'),
        },
        {
          children: (
            <ColorChooser onChange={setPrimaryColor} type={'primary'} value={primaryColor} />
          ),
          desc: t('setting.primaryColor.desc'),
          label: t('setting.primaryColor.title'),
        },
        {
          children: (
            <ColorChooser onChange={setNeutralColor} type={'neutral'} value={neutralColor} />
          ),
          desc: t('setting.neutralColor.desc'),
          label: t('setting.neutralColor.title'),
        },
        {
          children: (
            <Segmented
              options={(['mono', 'tinted', 'duotone', 'aurora', 'spectrum'] as const).map((value) => ({
                label: t(`setting.colorMode.${value}` as any) as string,
                value,
              }))}
            />
          ),
          desc: t('setting.colorMode.desc'),
          label: t('setting.colorMode.title'),
          name: 'colorMode',
        },
        {
          children: (
            <ColorChooser
              colors={ACCENT_SWATCHES}
              onChange={setSecondaryColor}
              type={'primary'}
              value={secondaryColor}
            />
          ),
          desc: t('setting.secondaryColor.desc'),
          divider: false,
          hidden: !['duotone', 'aurora', 'spectrum'].includes(rawSetting.colorMode),
          label: t('setting.secondaryColor.title'),
        },
        {
          children: (
            <Segmented
              options={[
                { label: t('setting.cornerStyle.sharp'), value: 'sharp' },
                { label: t('setting.cornerStyle.soft'), value: 'soft' },
                { label: t('setting.cornerStyle.round'), value: 'round' },
              ]}
            />
          ),
          desc: t('setting.cornerStyle.desc'),
          label: t('setting.cornerStyle.title'),
          name: 'cornerStyle',
        },
        {
          children: (
            <Segmented
              options={[
                { label: t('setting.density.compact'), value: 'compact' },
                { label: t('setting.density.balanced'), value: 'balanced' },
                { label: t('setting.density.comfortable'), value: 'comfortable' },
              ]}
            />
          ),
          desc: t('setting.density.desc'),
          label: t('setting.density.title'),
          name: 'density',
        },
        {
          children: (
            <Segmented
              options={[
                { label: t('setting.surfaceStyle.flat'), value: 'flat' },
                { label: t('setting.surfaceStyle.glass'), value: 'glass' },
                { label: t('setting.surfaceStyle.elevated'), value: 'elevated' },
              ]}
            />
          ),
          desc: t('setting.surfaceStyle.desc'),
          label: t('setting.surfaceStyle.title'),
          name: 'surfaceStyle',
        },
        {
          children: <Switch />,
          desc: t('setting.surfaceCustom.desc'),
          divider: false,
          label: t('setting.surfaceCustom.title'),
          name: 'surfaceCustom',
          valuePropName: 'checked',
        },
        {
          children: <ValueSlider max={100} min={30} step={1} unit={'%'} />,
          desc: t('setting.surfaceOpacity.desc'),
          divider: false,
          hidden: !rawSetting.surfaceCustom,
          label: t('setting.surfaceOpacity.title'),
          name: 'surfaceOpacity',
        },
        {
          children: <ValueSlider max={40} min={0} step={1} unit={'px'} />,
          desc: t('setting.surfaceBlur.desc'),
          divider: false,
          hidden: !rawSetting.surfaceCustom,
          label: t('setting.surfaceBlur.title'),
          name: 'surfaceBlur',
        },
        {
          children: <ValueSlider max={2} min={0} step={1} />,
          desc: t('setting.surfaceBorder.desc'),
          divider: false,
          hidden: !rawSetting.surfaceCustom,
          label: t('setting.surfaceBorder.title'),
          name: 'surfaceBorder',
        },
        {
          children: <ValueSlider max={3} min={0} step={1} />,
          desc: t('setting.surfaceShadow.desc'),
          divider: false,
          hidden: !rawSetting.surfaceCustom,
          label: t('setting.surfaceShadow.title'),
          name: 'surfaceShadow',
        },
        {
          children: <ValueSlider max={100} min={0} step={1} />,
          desc: t('setting.surfaceContrast.desc'),
          divider: false,
          hidden: !rawSetting.surfaceCustom,
          label: t('setting.surfaceContrast.title'),
          name: 'surfaceContrast',
        },
        {
          children: (
            <Segmented
              options={[
                { label: t('setting.progressBarStyle.classic'), value: 'classic' },
                { label: t('setting.progressBarStyle.aurora'), value: 'aurora' },
              ]}
            />
          ),
          desc: t('setting.progressBarStyle.desc'),
          label: t('setting.progressBarStyle.title'),
          name: 'progressBarStyle',
        },
        {
          children: (
            <Select
              options={(['off', 'glow', 'pulse', 'ambient', 'scan', 'orbit'] as const).map((value) => ({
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
          children: (
            <Select
              options={fontOptions(false).map(([value, f]) => ({
                label: <span style={{ fontFamily: f.family }}>{f.label}</span>,
                value,
              }))}
              style={{ minWidth: 200 }}
            />
          ),
          desc: t('setting.fontFamily.desc'),
          label: t('setting.fontFamily.title'),
          name: 'fontFamily',
        },
        {
          children: (
            <Select
              options={fontOptions(true).map(([value, f]) => ({
                label: <span style={{ fontFamily: f.family }}>{f.label}</span>,
                value,
              }))}
              style={{ minWidth: 200 }}
            />
          ),
          desc: t('setting.fontMono.desc'),
          label: t('setting.fontMono.title'),
          name: 'fontMono',
        },
        {
          children: <ValueSlider max={18} min={12} step={1} unit={'px'} />,
          desc: t('setting.fontSize.desc'),
          divider: false,
          label: t('setting.fontSize.title'),
          name: 'fontSize',
        },
        {
          children: <ValueSlider max={600} min={300} step={50} />,
          desc: t('setting.fontWeight.desc'),
          divider: false,
          label: t('setting.fontWeight.title'),
          name: 'fontWeight',
        },
        {
          children: <ValueSlider max={1.9} min={1.3} step={0.01} />,
          desc: t('setting.lineHeight.desc'),
          divider: false,
          label: t('setting.lineHeight.title'),
          name: 'lineHeight',
        },
        {
          children: (
            <Select
              options={[
                { label: t('brand.lobe'), value: 'lobe' },
                { label: t('brand.kitchen'), value: 'kitchen' },
                { label: t('brand.mark'), value: 'mark' },
                { label: t('brand.wordmark'), value: 'wordmark' },
                { label: t('brand.custom'), value: 'custom' },
                { label: t('brand.none'), value: 'none' },
              ]}
              style={{ minWidth: 200 }}
            />
          ),
          desc: t('setting.logoType.desc'),
          label: t('setting.logoType.title'),
          name: 'logoType',
        },
        {
          children: <Input />,
          desc: t('setting.customLogo.desc'),
          divider: false,
          hidden: rawSetting.logoType !== 'custom',
          label: t('setting.customLogo.title'),
          name: 'logoCustomUrl',
        },
        {
          children: <Input />,
          desc: t('setting.customTitle.desc'),
          divider: false,
          hidden: rawSetting.logoType !== 'custom',
          label: t('setting.customTitle.title'),
          name: 'logoCustomTitle',
        },
        {
          children: <ValueSlider max={200} min={50} step={5} unit={'%'} />,
          desc: t('setting.logoSize.desc'),
          divider: false,
          label: t('setting.logoSize.title'),
          name: 'logoSize',
        },
        {
          children: <ValueSlider max={48} min={0} step={1} unit={'px'} />,
          desc: t('setting.logoSpacing.desc'),
          divider: false,
          label: t('setting.logoSpacing.title'),
          name: 'logoSpacing',
        },
        {
          children: (
            <Flexbox
              align={'center'}
              gap={24}
              horizontal
              style={{ border: '1px dashed var(--border-color-primary)', borderRadius: 8, minHeight: 64, padding: '8px 16px' }}
            >
              <Logo
                preview={{
                  logoCustomTitle: rawSetting.logoCustomTitle,
                  logoCustomUrl: rawSetting.logoCustomUrl,
                  logoSize: rawSetting.logoSize,
                  logoSpacing: rawSetting.logoSpacing,
                  logoType: rawSetting.logoType,
                }}
              />
              <Logo
                compact
                preview={{
                  logoCustomTitle: rawSetting.logoCustomTitle,
                  logoCustomUrl: rawSetting.logoCustomUrl,
                  logoSize: rawSetting.logoSize,
                  logoSpacing: rawSetting.logoSpacing,
                  logoType: rawSetting.logoType,
                }}
              />
            </Flexbox>
          ),
          desc: t('setting.logoType.previewDesc'),
          divider: false,
          hidden: rawSetting.logoType === 'none',
          label: t('setting.logoType.preview'),
        },
        {
          children: <Switch />,
          desc: t('setting.svgIcons.desc'),
          label: t('setting.svgIcons.title'),
          name: 'svgIcon',
          valuePropName: 'checked',
        },
        {
          children: <ValueSlider max={3} min={1} step={0.25} />,
          desc: t('setting.iconStroke.desc'),
          divider: false,
          label: t('setting.iconStroke.title'),
          name: 'iconStroke',
        },
        {
          children: <Switch />,
          desc: t('setting.customFont.desc'),
          label: t('setting.customFont.title'),
          name: 'enableWebFont',
          valuePropName: 'checked',
        },
        {
          children: <Switch />,
          desc: t('setting.confirmPageUnload.desc'),
          label: t('setting.confirmPageUnload.title'),
          name: 'confirmPageUnload',
          valuePropName: 'checked',
        },
      ],

      title: t('setting.group.theme'),
    }),
    [
      primaryColor,
      neutralColor,
      secondaryColor,
      rawSetting.colorMode,
      rawSetting.surfaceCustom,
      rawSetting.logoType,
      rawSetting.logoCustomTitle,
      rawSetting.logoCustomUrl,
      rawSetting.logoSize,
      rawSetting.logoSpacing,
    ],
  );

  return (
    <Form
      form={form}
      id="theme_settings"
      initialValues={setting}
      items={[theme]}
      onFinish={onFinish}
      onValuesChange={(_, v) => setRawSetting(v)}
      style={{ flex: 1 }}
      variant={'pure'}
    />
  );
});

export default SettingForm;
