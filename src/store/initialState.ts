import type { SelectProps } from 'antd';

import type { NeutralColor, PrimaryColor } from '@/features/Setting/data';
import { DEFAULT_LOCALE_OPTIONS, DEFAULT_VERSION } from '@/store/api';
import type { I18n } from '@/types';

export interface WebuiSetting {
  accordionMode: 'free' | 'single';
  /** mono: neutral greys; tinted: surfaces take the primary's hue; duotone: a second accent; aurora: tinted with a glow of both */
  colorMode: 'mono' | 'tinted' | 'duotone' | 'aurora' | 'spectrum';
  confirmPageUnload: boolean;
  cornerStyle: 'sharp' | 'soft' | 'round';
  density: 'comfortable' | 'balanced' | 'compact';
  enableChaoticSeeds: boolean;
  enableCommandPalette: boolean;
  enableExtraNetworkSidebar: boolean;
  enableHighlight: boolean;
  enableHistory: boolean;
  enableImageInfo: boolean;
  enableLoraTools: boolean;
  enableMemoryKeeper: boolean;
  enableNotification: boolean;
  enablePresets: boolean;
  enableSidebar: boolean;
  enableSizeTools: boolean;
  enableSystemMonitor: boolean;
  enableTabProgress: boolean;
  enableWebFont: boolean;
  extraNetworkCardSize: number;
  extraNetworkFixedMode: 'fixed' | 'float';
  extraNetworkFolderTree: boolean;
  extraNetworkSidebarExpand: boolean;
  extraNetworkSidebarWidth: number;
  extraNetworkTabRail: boolean;
  fontFamily: 'harmony' | 'inter' | 'geist' | 'manrope' | 'beVietnam' | 'system';
  fontMono: 'harmony' | 'geistMono' | 'jetbrains' | 'system';
  /** base font size in px (antd fontSize; Gradio's --text-* follow) */
  fontSize: number;
  fontWeight: number;
  i18n: I18n;
  /** SVG icon stroke width (lucide icons, the swapped WebUI buttons) */
  iconStroke: number;
  layoutGap: number;
  layoutHideFooter: boolean;
  layoutImageButtonsTop: boolean;
  layoutPreset: 'classic' | 'studio' | 'studioMirror' | 'workbench';
  layoutSplitPreview: boolean;
  lineHeight: number;
  liteAnimation: boolean;
  localAssets: boolean;
  logoCustomTitle: string | undefined;
  logoCustomUrl: string | undefined;
  /** logo size in % of the default */
  logoSize: number;
  /** extra space around the logo, px */
  logoSpacing: number;
  logoType: 'lobe' | 'kitchen' | 'mark' | 'wordmark' | 'custom' | 'none';
  motionHoverLift: boolean;
  motionLevel: 'full' | 'subtle' | 'off';
  motionPanels: boolean;
  motionPress: boolean;
  motionTabs: 'none' | 'fade' | 'slide';
  neutralColor: NeutralColor | undefined;
  /** start-up splash: built-in art or the image below */
  notifyError: boolean;
  notifyToast: boolean;
  notifyWhen: 'always' | 'hidden';
  primaryColor: PrimaryColor | undefined;
  progressBarHeight: number;
  progressBarLabel: boolean;
  progressBarStyle: 'classic' | 'aurora' | 'slim' | 'segmented' | 'spectrum';
  promptEditor: boolean;
  promptSections: boolean;
  promptTextareaType: 'scroll' | 'resizable';
  resultFrameFinish: boolean;
  resultFrameIntensity: number;
  resultFrameSpeed: number;
  resultFrameStyle: 'off' | 'glow' | 'pulse' | 'ambient' | 'scan' | 'orbit' | 'rainbow';
  resultSticky: boolean;
  /** second accent for duotone / aurora; undefined = the primary's complement */
  secondaryColor: string | undefined;
  sidebarExpand: boolean;
  sidebarFixedMode: 'fixed' | 'float';
  sidebarSwap: boolean;
  sidebarWidth: number;
  soundCustomUrl: string;
  soundEnabled: boolean;
  soundError: boolean;
  soundName: 'chime' | 'bell' | 'soft' | 'pop' | 'arcade' | 'custom';
  soundVolume: number;
  soundWhen: 'always' | 'hidden';
  splashBackground: 'aurora' | 'mesh' | 'minimal' | 'nebula' | 'waves' | 'horizon' | 'bokeh' | 'image';
  /** darkening over the background, % */
  splashDim: number;
  splashEnabled: boolean;
  /** an image URL or a data: URL (uploaded) */
  splashImage: string | undefined;
  splashImageFit: 'cover' | 'contain';
  /** shortest time on screen, ms */
  splashMinTime: number;
  splashShowLogo: boolean;
  splashShowVersion: boolean;
  splashSubtitle: string | undefined;
  splashTitle: string | undefined;
  splashTransition: 'fade' | 'zoom' | 'slide' | 'blur' | 'curtain';
  statusBar: boolean;
  statusBarItems: ('cpu' | 'ram' | 'gpu' | 'vram' | 'temp' | 'power' | 'disk')[];
  statusBarPosition: 'bottom' | 'floating';
  statusBarWarnTemp: number;
  studioWidth: number;
  /** px, 0 = none */
  surfaceBlur: number;
  /** 0 none, 1 hairline, 2 strong */
  surfaceBorder: number;
  /** 0-100: how far panels stand apart from the page */
  surfaceContrast: number;
  /** the sliders below override the style's own values */
  surfaceCustom: boolean;
  /** panel opacity in % */
  surfaceOpacity: number;
  /** 0 none ... 3 deep */
  surfaceShadow: number;
  surfaceStyle: 'flat' | 'glass' | 'elevated';
  svgIcon: boolean;
}

export type WebuiSettingKeys = keyof WebuiSetting;

export const DEFAULT_SETTING: WebuiSetting = {
  accordionMode: 'free',
  colorMode: 'mono',
  confirmPageUnload: false,
  cornerStyle: 'soft',
  density: 'comfortable',
  enableChaoticSeeds: true,
  enableCommandPalette: true,
  enableExtraNetworkSidebar: true,
  enableHighlight: true,
  enableHistory: true,
  enableImageInfo: true,
  enableLoraTools: true,
  enableMemoryKeeper: true,
  enableNotification: false,
  enablePresets: true,
  enableSidebar: true,
  enableSizeTools: true,
  enableSystemMonitor: true,
  enableTabProgress: true,
  enableWebFont: true,
  extraNetworkCardSize: 86,
  extraNetworkFixedMode: 'fixed',
  extraNetworkFolderTree: true,
  extraNetworkSidebarExpand: true,
  extraNetworkSidebarWidth: 340,
  extraNetworkTabRail: true,
  fontFamily: 'harmony',
  fontMono: 'harmony',
  fontSize: 14,
  fontWeight: 400,
  i18n: 'en_US',
  iconStroke: 2,
  layoutGap: 16,
  layoutHideFooter: false,
  layoutImageButtonsTop: true,
  layoutPreset: 'classic',
  layoutSplitPreview: false,
  lineHeight: 1.57,
  liteAnimation: true,
  localAssets: true,
  logoCustomTitle: '',
  logoCustomUrl: '',
  logoSize: 100,
  logoSpacing: 0,
  logoType: 'lobe',
  motionHoverLift: false,
  motionLevel: 'full',
  motionPanels: false,
  motionPress: true,
  motionTabs: 'none',
  neutralColor: undefined,
  notifyError: true,
  notifyToast: true,
  notifyWhen: 'hidden',
  primaryColor: undefined,
  progressBarHeight: 26,
  progressBarLabel: true,
  progressBarStyle: 'aurora',
  promptEditor: false,
  promptSections: true,
  promptTextareaType: 'resizable',
  resultFrameFinish: true,
  resultFrameIntensity: 100,
  resultFrameSpeed: 100,
  resultFrameStyle: 'glow',
  resultSticky: true,
  secondaryColor: undefined,
  sidebarExpand: true,
  sidebarFixedMode: 'fixed',
  sidebarSwap: false,
  sidebarWidth: 280,
  soundCustomUrl: '',
  soundEnabled: false,
  soundError: true,
  soundName: 'chime',
  soundVolume: 60,
  soundWhen: 'always',
  splashBackground: 'aurora',
  splashDim: 35,
  splashEnabled: false,
  splashImage: '',
  splashImageFit: 'cover',
  splashMinTime: 800,
  splashShowLogo: true,
  splashShowVersion: true,
  splashSubtitle: '',
  splashTitle: '',
  splashTransition: 'fade',
  statusBar: false,
  statusBarItems: ['cpu', 'ram', 'gpu', 'vram', 'temp'],
  statusBarPosition: 'bottom',
  statusBarWarnTemp: 80,
  studioWidth: 36,
  surfaceBlur: 0,
  surfaceBorder: 1,
  surfaceContrast: 30,
  surfaceCustom: false,
  surfaceOpacity: 100,
  surfaceShadow: 0,
  surfaceStyle: 'flat',
  svgIcon: true,
};

export interface StroeState {
  currentTab: string;
  loading: boolean;
  localeOptions: SelectProps['options'];
  setting: WebuiSetting;
  themeMode: 'light' | 'dark';
  version: string;
}

export const initialState: StroeState = {
  currentTab: 'tab_txt2img',
  loading: true,
  localeOptions: DEFAULT_LOCALE_OPTIONS,
  setting: DEFAULT_SETTING,
  themeMode: 'dark',
  version: DEFAULT_VERSION,
};
