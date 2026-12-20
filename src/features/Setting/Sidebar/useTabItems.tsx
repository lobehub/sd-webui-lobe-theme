import { Icon } from '@lobehub/ui';
import { Bell, Brush, Layout, PanelRight, Sparkles, WandSparkles, Wrench } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { SettingsTabs } from '@/features/Setting/Sidebar/index';

export const useTabItems = () => {
  const { t } = useTranslation();

  return [
    {
      icon: <Icon icon={Brush} />,
      key: SettingsTabs.Appearance,
      label: t('setting.tab.appearance'),
    },
    { icon: <Icon icon={WandSparkles} />, key: SettingsTabs.Effects, label: t('setting.tab.effects') },
    { icon: <Icon icon={Layout} />, key: SettingsTabs.Layout, label: t('setting.tab.layout') },
    {
      icon: <Icon icon={PanelRight} />,
      key: SettingsTabs.Sidebar,
      label: t('setting.tab.sidebar'),
    },
    { icon: <Icon icon={Sparkles} />, key: SettingsTabs.Splash, label: t('setting.tab.splash') },
    { icon: <Icon icon={Bell} />, key: SettingsTabs.Alerts, label: t('setting.tab.alerts') },
    { icon: <Icon icon={Wrench} />, key: SettingsTabs.Tools, label: t('setting.tab.tools') },
  ];
};
