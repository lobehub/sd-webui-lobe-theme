import { Form } from '@lobehub/ui';
import { Button, Input, Segmented, Select, Switch } from 'antd';
import isEqual from 'fast-deep-equal';
import { Play, Upload } from 'lucide-react';
import { memo, useCallback, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Flexbox } from 'react-layout-kit';

import { previewSplash } from '@/features/Splash';
import { type WebuiSetting, selectors, useAppStore } from '@/store';

import SplashArtPicker from './SplashArtPicker';
import { SettingItemGroup } from './types';
import ValueSlider from './ValueSlider';

/** Longest side of an uploaded splash image: it is kept in the theme's config file. */
const MAX_SIDE = 1920;

/** An uploaded image as a JPEG/WebP data URL no larger than MAX_SIDE. */
const fileToDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.addEventListener('load', () => {
      const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.naturalWidth * scale);
      canvas.height = Math.round(img.naturalHeight * scale);
      canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      const webp = canvas.toDataURL('image/webp', 0.85);
      resolve(webp.startsWith('data:image/webp') ? webp : canvas.toDataURL('image/jpeg', 0.85));
    });
    img.addEventListener('error', () => {
      URL.revokeObjectURL(url);
      reject(new Error('not an image'));
    });
    img.src = url;
  });

interface ImageInputProps {
  onChange?: (value: string) => void;
  value?: string;
}

/** A URL field, or an image from disk. */
const ImageInput = memo<ImageInputProps>(({ value, onChange }) => {
  const { t } = useTranslation();
  const file = useRef<HTMLInputElement>(null);
  const isData = value?.startsWith('data:');
  return (
    <Flexbox gap={8} style={{ width: 320 }}>
      <Flexbox gap={8} horizontal>
        <Input
          allowClear
          disabled={isData}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={'https://… / /file=…'}
          value={isData ? t('setting.splashImage.uploaded') : value}
        />
        <Button icon={<Upload size={14} />} onClick={() => file.current?.click()} />
        {isData && <Button onClick={() => onChange?.('')}>{t('setting.resetColor')}</Button>}
      </Flexbox>
      {value && (
        <img alt="" src={value} style={{ borderRadius: 6, maxHeight: 120, objectFit: 'cover', width: '100%' }} />
      )}
      <input
        accept="image/*"
        hidden
        onChange={async(e) => {
          const picked = e.target.files?.[0];
          e.target.value = '';
          if (!picked) return;
          try {
            onChange?.(await fileToDataUrl(picked));
          } catch {
            // not an image the browser can read: keep what was there
          }
        }}
        ref={file}
        type="file"
      />
    </Flexbox>
  );
});

const SettingForm = memo(() => {
  const setting = useAppStore(selectors.currentSetting, isEqual);
  const onSetSetting = useAppStore((st) => st.onSetSetting);
  const [raw, setRaw] = useState<WebuiSetting>(setting);
  const { t } = useTranslation();

  const onFinish = useCallback((value: WebuiSetting) => {
    onSetSetting(value);
    location.reload();
  }, []);

  const splash: SettingItemGroup = useMemo(
    () => ({
      children: [
        {
          children: <Switch />,
          desc: t('setting.splashEnabled.desc'),
          label: t('setting.splashEnabled.title'),
          name: 'splashEnabled',
          valuePropName: 'checked',
        },
        {
          children: (
            <SplashArtPicker />
          ),
          desc: t('setting.splashBackground.desc'),
          label: t('setting.splashBackground.title'),
          name: 'splashBackground',
        },
        {
          children: <ImageInput />,
          desc: t('setting.splashImage.desc'),
          divider: false,
          hidden: raw.splashBackground !== 'image',
          label: t('setting.splashImage.title'),
          name: 'splashImage',
        },
        {
          children: (
            <Segmented
              options={[
                { label: t('setting.splashImageFit.cover'), value: 'cover' },
                { label: t('setting.splashImageFit.contain'), value: 'contain' },
              ]}
            />
          ),
          divider: false,
          hidden: raw.splashBackground !== 'image',
          label: t('setting.splashImageFit.title'),
          name: 'splashImageFit',
        },
        {
          children: <ValueSlider max={80} min={0} step={5} unit={'%'} />,
          desc: t('setting.splashDim.desc'),
          label: t('setting.splashDim.title'),
          name: 'splashDim',
        },
        {
          children: (
            <Select
              options={(['fade', 'zoom', 'slide', 'blur', 'curtain'] as const).map((value) => ({
                label: t(`setting.splashTransition.${value}` as any) as string,
                value,
              }))}
              style={{ minWidth: 200 }}
            />
          ),
          desc: t('setting.splashTransition.desc'),
          label: t('setting.splashTransition.title'),
          name: 'splashTransition',
        },
        {
          children: <ValueSlider max={5000} min={0} step={100} unit={'ms'} />,
          desc: t('setting.splashMinTime.desc'),
          label: t('setting.splashMinTime.title'),
          name: 'splashMinTime',
        },
        {
          children: <Input placeholder={'Stable Diffusion'} style={{ width: 280 }} />,
          desc: t('setting.splashTitle.desc'),
          label: t('setting.splashTitle.title'),
          name: 'splashTitle',
        },
        {
          children: <Input style={{ width: 280 }} />,
          desc: t('setting.splashSubtitle.desc'),
          divider: false,
          label: t('setting.splashSubtitle.title'),
          name: 'splashSubtitle',
        },
        {
          children: <Switch />,
          desc: t('setting.splashShowLogo.desc'),
          label: t('setting.splashShowLogo.title'),
          name: 'splashShowLogo',
          valuePropName: 'checked',
        },
        {
          children: <Switch />,
          desc: t('setting.splashShowVersion.desc'),
          divider: false,
          label: t('setting.splashShowVersion.title'),
          name: 'splashShowVersion',
          valuePropName: 'checked',
        },
        {
          children: (
            <Button icon={<Play size={14} />} onClick={() => previewSplash(raw)}>
              {t('setting.splashPreview.button')}
            </Button>
          ),
          desc: t('setting.splashPreview.desc'),
          label: t('setting.splashPreview.title'),
        },
      ],
      title: t('setting.group.splash'),
    }),
    [raw],
  );

  return (
    <Form
      id="theme_settings"
      initialValues={setting}
      items={[splash]}
      onFinish={onFinish}
      onValuesChange={(_, v) => setRaw({ ...setting, ...v })}
      style={{ flex: 1 }}
      variant={'pure'}
    />
  );
});

export default SettingForm;
