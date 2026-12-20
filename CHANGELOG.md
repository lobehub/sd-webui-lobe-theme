<a name="readme-top"></a>

# Changelog

Lobe Theme Redux (LTR) is a continuation of [Lobe Theme](https://github.com/lobehub/sd-webui-lobe-theme) 3.5.4 for Stable Diffusion WebUI Forge, Forge Classic (Neo) and reForge. Its versions are numbered from LTR v1.0, the start of Redux; newest first. The changelog of the original Lobe Theme follows below, unchanged.

| Version | What it brought |
| :-- | :-- |
| [v1.10](#ltr-v110--effects-and-layout-options) | An Effects tab: Spectrum, Segmented and Slim progress bars, a Rainbow result frame with strength and speed, UI animation levels; column width and gap for the layouts |
| [v1.9](#ltr-v19--colour-modes-and-fine-tuning) | Palettes, colour modes, a second accent, Balanced density, fine-tuned surfaces, type and logo settings, start-up splash, alerts with sound, a status bar |
| [v1.8.1](#ltr-v181--gradio-6-fixes) | Gradio 6 colours, icons and layout on reForge; Forge Neo's Settings page |
| [v1.8](#ltr-v18--gradio-6) | Gradio 6: reForge (6.33) and Forge Neo's `gradio6` branch, with Gradio 3.41 and 4.40 kept |
| [v1.7](#ltr-v17--workbench) | Workbench: a three-column layout for wide screens, with img2img's input image beside the controls and the result |
| [v1.6](#ltr-v16--vram-mode) | VRAM mode (High, Normal, Low) without a restart; this changelog |
| [v1.5](#ltr-v15--memory-keeper) | Memory Keeper in the System card, SeedVR2, Free RAM / Free VRAM / Free VRAM+RAM |
| [v1.4](#ltr-v14--chaotic-seeds) | Chaotic seeds, rolled on the server per image |
| [v1.3](#ltr-v13--studio-layouts-prompt-sections-extra-network-rail) | Studio layouts, prompt sections, Extra Network rail, Vietnamese |
| [v1.2](#ltr-v12--appearance-system-monitor-progress-effects) | Appearance, fonts, System monitor, folder tree, Aurora progress, result frames |
| [v1.1](#ltr-v11--aspect-ratios-and-image-buttons) | Aspect ratios and suggested settings, image buttons under Generate |
| [v1.0](#ltr-v10--redux-begins) | Forge, Neo and reForge; tab bar, command palette, history, presets, LoRA tools, offline assets |
| [Lobe Theme](#lobe-theme-original) | The original changelog, up to 3.5.4 |

### LTR v1.10 · Effects and layout options

#### ✨ Features

- **Effects tab** in Theme Settings: the progress bar, the result frame and the UI animations in one place (they were in Appearance).
- **Progress bar**: three more styles next to Classic and Aurora. Spectrum flows in calm rainbow hues, Segmented shows one block per sampling step, Slim is a thin line with the numbers above it. The height is adjustable (4 to 40 px) and the step, percent and ETA label can be turned off.
- **Result frame**: Rainbow, the whole spectrum turning round the result, with the done arc bright. Every frame has a strength (50 to 150 %) and a speed (25 to 200 %), and the finish ripple can be turned off.
- **UI animations**: a level (Full, Subtle, Off). Off stops every animation and transition of the page, the WebUI's and the extensions' included; Subtle slows the looping effects and halves the frame speed. Each small animation is a switch: buttons and network cards lift on hover, buttons give under a click, accordions slide open, tabs fade or slide in. Reduce animation moved here too.
- **Layout** tab: the layout preset moved here, with the width of the control column for Studio and Workbench (26 to 50 %), the gap between the columns (4 to 32 px) and, for Classic, whether the result column stays in view while the settings scroll (on, as in the WebUI) or scrolls with the page.

### LTR v1.9 · Colour modes and fine-tuning

#### ✨ Features

- **Palette** (Theme Settings, Appearance): fifteen ready-made looks (Graphite, Nordic, Mocha, Sage, Midnight, Lagoon, Rosé, Ember, Aurora, Sunset, and the playful Rainbow, Candy, Tropical, Citrus and Synthwave) that set the accent, the tinted greys and the colour mode in one click.
- **Colour mode** (Theme Settings, Appearance): Mono (the neutral greys, as before), Tinted (panels and borders take a little of the primary colour), Duotone (a second accent for sliders, checkboxes, links, the selected tab and a two-colour Generate button) and Aurora (tinted, with a soft glow of both colours behind the page), and Spectrum: a calm rainbow of seven hues of one lightness, on Generate, a thin line under the header and a different hue for each tab.
- **Second accent** for Duotone and Aurora: a preset or any colour; unset, it is the primary's complement.
- **Density** has three steps: Compact, Balanced (new) and Comfortable.
- **Fine-tune surfaces**: panel opacity, blur, border (none, hairline, strong), shadow (four depths) and contrast, over the Flat / Glass / Elevated style. Aurora lets its glow show through the panels unless the surfaces are set by hand.
- **Type**: font size, font weight and line height; Gradio's text follows.
- **Logo**: size and spacing, with a live preview of the header logo and the rail's mark for every logo type, the custom one included.
- **Icon stroke**: the line weight of the SVG icons.
- **Start-up splash** (Theme Settings, Splash): a full-screen splash while the WebUI loads, until the theme is ready. Eight backgrounds to pick from a row of previews: Aurora, Mesh, Minimal, Nebula (a star field), Waves, Horizon (a retro sun over a grid) and Bokeh (drifting lights), all in your colours, or your own image (a link or an upload, with fit and dim); the logo, a title and subtitle, a loading bar and the theme, WebUI and Gradio versions; Fade, Zoom, Slide, Blur or Curtain on the way out; a minimum time; a click skips it; a preview button. Off by default.
- **Alerts** (Theme Settings, Alerts tab): the system notification now carries the first image, the number of images and the time the job took, and can also tell you about failed jobs (never about Interrupt or Skip); it shows only while the page is in the background, or always. While the page is on screen a small card with the image can show in the corner instead.
- **Sound alert**: Chime, Bell, Soft, Pop or Arcade (made in the browser, no files shipped) or your own sound file; volume, background-only or always, a low two-tone for failed jobs, and buttons to try them.
- **Status bar**: CPU, RAM, GPU load, VRAM, temperature, power and free disk, with small meters that turn amber and red; along the bottom of the page with the GPU's name, or as a floating pill. You pick what it shows and the temperature that counts as hot. GPU load, temperature and power need an NVIDIA card.

#### 🐛 Fixes

- No horizontal scrollbar under accordion titles on Gradio 6 (reForge): the arrow's rotated box poked past the header.
- The status bar no longer covers the foot of the Studio / Workbench columns, the side rail and the sidebars: they end above it.

### LTR v1.8.1 · Gradio 6 fixes

#### 🐛 Fixes

- **Colours on Gradio 6**: its theme sets the dark values on `:root.dark, :root .dark`, which outranked the theme's own, so reForge showed Gradio's orange and grey (Generate, sliders, fields). The theme's tokens now win in every version.
- **Icons on Gradio 6**: the emoji buttons are swapped for icons again, also those Gradio renders after start-up or in tabs and accordions opened later.
- **Quick Setting**: no more 280px gap under every dropdown on Gradio 6; on Forge Neo the checkpoint field no longer runs past the sidebar.
- **Hires. fix / Refiner** on reForge: full width again, without the browser's grey button look on Gradio 6's accordion headers.
- **Studio / Workbench**: the prompts fill their column on Gradio 6 instead of leaving a gap between them.
- **Extra Network rail**: no ruled lines down the rail on Gradio 6.
- **Settings page**: one layout for every WebUI. In Forge Neo's new 15em column the list was 32px wide and the category titles stood one letter per line.

### LTR v1.8 · Gradio 6

#### ✨ Features

- **Gradio 6**, as reForge now runs it (6.33, with a vendored ComfyUI) and Forge Neo's `gradio6` branch. Gradio 3.41 and 4.40 work as before; all three were checked in a browser against the real Gradio of each version.
  - The tab row is found where Gradio 6 puts it (`.tab-wrapper > [role=tablist]`), and a button names its panel by `aria-controls`: the header, the Studio rail, the command palette and the Extra Network rail list every tab again, and the WebUI's own row stays hidden. Hidden, Gradio 6 no longer moves tabs into its "..." menu.
  - Gradio 6 mounts a tab only when it is first opened (img2img, Settings, the extensions' tabs, the Lora page...). What the theme adds there (the Extra Network sidebar of img2img, prompt highlight, image info, Share, Chaotic seeds, aspect ratios, image buttons, the split previewer) now waits for it instead of giving up after start-up.
  - Studio and Workbench lay out Gradio 6's columns (`.column`, where Gradio 4 had `.gap`); the Settings page keeps its tab list as a column.
- **Memory Keeper** finds reForge's new memory manager (`comfy.model_management`, now that `ldm_patched` and `backend` are gone): the list, the Free buttons and VRAM mode work there again.

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### LTR v1.7 · Workbench

#### ✨ Features

- **Workbench** layout preset, for windows over 1600 px wide (narrower ones get Studio): three columns, so the prompt never has to be switched to. txt2img: Prompt | Parameters or Extensions | Result. img2img: Input image | Prompt over Parameters or Extensions | Result, so the image going in and the image coming out sit side by side. Like Studio, nothing is moved: the input image stays in the WebUI's own block and is only placed over the first column.

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### LTR v1.6 · VRAM mode

#### ✨ Features

- **VRAM mode** in the System card: *High · Normal · Low*, switched without a restart on Forge, Forge Classic/Neo and reForge alike. The models are taken off the GPU and the checkpoint is unloaded, so the next generation places them under the new mode; Low keeps the text encoder in RAM. Not remembered across restarts ([f77b425](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/f77b425)).
- This changelog, with the Redux history by version ([1780f63](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/1780f63)).

#### 🐛 Bug Fixes

- **Sharp corners** square the switches too, track and knob, the theme's and the extensions' (whose knobs are often drawn with `::before` / `::after`); radio dots and spinners stay round. Soft and Round are unchanged.
- **Prompt sections in the Studio layouts**: the sections were squeezed into the height of the one prompt box, so they spilled over the negative prompt or wrapped into two columns cut off at the edge. They now stack in one column, each as tall as it needs, and the Prompt column scrolls.

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### LTR v1.5 · Memory Keeper

The *sd-webui-memory-keeper* extension, built into the theme: what holds the VRAM and the RAM, and letting go of it.

#### ✨ Features

- **Memory Keeper** under System in the Quick Setting sidebar: VRAM and RAM split into the WebUI, what it started (an LLM server...) and other programs; every holder by section (Checkpoint and its parts, LoRA, ControlNet & adapters, Upscalers, Face restore, Taggers, LLM / VLM, Other models, Other processes), with 🔒 to keep it, **→ RAM**, **Unload** or **Clear**. The server half runs from the theme's own `scripts/memory_keeper.py` at `/lobe/memory`; what was kept with the extension stays kept ([c74a883](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/c74a883)).
- Merged into the **System** card: its RAM and VRAM bars show who holds the memory, and the buttons sit under them. A Memory card of its own is kept for when the System monitor is off ([ffc5581](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/ffc5581)).
- **SeedVR2** ([seedvr2-webui-neo-extension](https://github.com/sca-285/seedvr2-webui-neo-extension)): its DiT and VAE, kept in RAM between images, are found and can be moved to RAM or unloaded ([1749e7d](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/1749e7d)).
- **Free RAM**, **Free VRAM** and **Free VRAM+RAM** by name. Free RAM is new: it lets go of what is only in RAM and leaves the GPU alone. Also offered after each generation in Settings → Memory Keeper ([dd41d0e](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/dd41d0e)).

#### 🐛 Bug Fixes

- The LoRA and ControlNet cache search no longer trips on `torch.classes` ("Tried to instantiate class ..."), which hid the whole cache section and printed the error on every refresh; errors are now printed once ([ffc5581](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/ffc5581)).

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### LTR v1.4 · Chaotic seeds

The reForge *Chaotic Seeds* extension, built into the theme.

#### ✨ Features

- **Chaotic seeds** under Seed in txt2img and img2img: each image gets a seed with a random number of digits between a min and a max (4 to 15 by default) ([02f4960](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/02f4960)).
- Rolled on the server by the theme's `scripts/chaotic_seeds.py`, one seed per image of a batch (and per variation seed), with `Chaotic seeds: 4-15` in the infotext; pasted parameters turn it on or off ([dbbf07d](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/dbbf07d)).

#### 🐛 Bug Fixes

- The digit lists open in the theme's colours instead of a blank white list, and the hint shows the Reuse seed button's own icon ([75f3288](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/75f3288)).

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### LTR v1.3 · Studio layouts, prompt sections, Extra Network rail

#### ✨ Features

- **Prompt sections**: the positive prompt as up to six boxes joined with `BREAK`, with a token count each ([f0db913](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/f0db913)).
- **Extra Network side rail**: the model types as a column of icons down the sidebar instead of wrapping tabs ([f0db913](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/f0db913)); controls other extensions add to the tabs row go to the sidebar's footer ([bb9ec50](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/bb9ec50)).
- **Layout presets**: *Classic*, *Studio* and *Studio, mirrored*, each shown as a small picture. Studio puts the tabs in a rail on the left and lays out txt2img and img2img as two full-height columns, Prompt / Parameters / Extensions on one side and the result on the other, with Generate always in view ([bfd1010](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/bfd1010)).
- An icon-only logo for the rail ([55e2135](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/55e2135)).
- **Vietnamese** (Tiếng Việt), and every translation complete for Redux's settings and tools ([208c1b2](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/208c1b2)).
- CI on every push to `main`: lint, types, tests and the build ([55e2135](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/55e2135)).

#### 🐛 Bug Fixes

- Studio: the result column keeps the image at full height, with the generation info and the Impact ADetailer comparer under it instead of squeezing it ([55e2135](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/55e2135)).
- Studio: the prompt's token counters keep their own size ([0c33a4d](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/0c33a4d)).
- The saved language is followed on load ([bfd1010](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/bfd1010)).

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### LTR v1.2 · Appearance, System monitor, progress effects

#### ✨ Features

- **Appearance**: corners (Sharp, Soft, Round), density (Comfortable, Compact), surfaces (Flat, Glass, Elevated), interface fonts (HarmonyOS Sans, Inter, Geist, Manrope, Be Vietnam Pro) and monospace fonts (Hack, Geist Mono, JetBrains Mono), all bundled so they work offline; a spark mark and a wordmark logo ([17ccb5b](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/17ccb5b)).
- **System monitor** under the quick settings: CPU, RAM, GPU load, VRAM, temperature, power and disk, with a history line; GPU readings through NVIDIA's NVML, installed on the next start ([17ccb5b](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/17ccb5b)).
- **Folder tree** for Extra Network folders ([17ccb5b](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/17ccb5b)), working with Windows paths and the leading-slash option ([b5e271d](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/b5e271d)).
- **Accordions one at a time**, without ever switching an extension off; **Swap sidebars** ([17ccb5b](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/17ccb5b)).
- The split previewer, prompt highlighting, prompt editor and image info are regular options, no longer experimental ([94e10f7](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/94e10f7)) ([17ccb5b](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/17ccb5b)).
- **Aurora progress bar** with the step, the batch position, the percent and the ETA; **result frames** around the image while it generates: Glow edge, Pulse, Ambient, Scan, Orbit ([b5e271d](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/b5e271d)).

#### ♻ Housekeeping

- The original project's issue bots are removed ([004f1d9](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/004f1d9)) ([2cbfec7](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/2cbfec7)).

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### LTR v1.1 · Aspect ratios and image buttons

#### ✨ Features

- **Aspect ratios and suggested settings** under Width and Height: ratios at the trained sizes, a base size that follows the model, a ratio lock, and steps / CFG for the loaded model's family and its fast variants ([cc49e87](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/cc49e87)) ([6133067](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/6133067)).
- **Image buttons under Generate** instead of under the gallery ([cc49e87](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/cc49e87)) ([72a410f](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/72a410f)).

#### 🐛 Bug Fixes

- Lint errors that failed CI ([66d46d0](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/66d46d0)).

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### LTR v1.0 · Redux begins

The theme brought from AUTOMATIC1111 on Gradio 3 to the Forge family: Forge and Forge Classic (Neo) on Gradio 4, and reForge on Gradio 3.41 ([460a78a](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/460a78a)) ([1120e4f](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/1120e4f)) ([8841441](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/8841441)) ([836c049](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/836c049)) ([02d3f64](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/02d3f64)).

#### ✨ Features

- **A tab bar that stays short**: only pinned tabs in the header, the rest under **All tabs**, grouped and searchable; saved on the server.
- **Command palette** (<kbd>Ctrl</kbd> + <kbd>K</kbd>): actions, tabs, samplers, checkpoints, LoRAs, presets, recent generations and every WebUI setting.
- **Generation history** kept on the server, with search, reuse, compare and save as preset.
- **Presets** for parameters, never the prompts.
- **LoRA card tools**: favourites, the model family the LoRA was trained for with a warning when it does not match, a weight control remembered per LoRA, trigger words, and an All / Favorites / Recent / Compatible filter.
- Progress on the browser tab (a ring, then a ✓), and optional desktop notifications.
- Logo, favicons and fonts shipped with the extension, so the theme works offline.

#### ⚡ Improvements

- Model families named after Neo's UI presets (SD1, SD2, XL, SD3, Flux, Klein, Qwen, Lumina, Z-Image, Wan, Anima, Ernie, PiD, Krea), read from the LoRA's training metadata, with short names matched as whole words ("animagine" is XL, not Anima; "rapid" is not PiD) ([2203281](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/2203281)) ([24aa6a2](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/24aa6a2)) ([016aeff](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/016aeff)) ([abaff30](https://github.com/sca-285/sd-webui-lobe-theme-redux/commit/abaff30)).

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

---

## Lobe Theme (original)

The changelog of Lobe Theme by LobeHub, up to 3.5.4, the version Redux continues from.

### [Version 3.5.4](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.5.3...v3.5.4)

<sup>Released on **2024-05-24**</sup>

#### ♻ Code Refactoring

- **misc**: Update formatInfo.ts.

#### 🐛 Bug Fixes

- **misc**: Fix lint error.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Code refactoring

- **misc**: Update formatInfo.ts, closes [#569](https://github.com/lobehub/sd-webui-lobe-theme/issues/569) ([2d33e85](https://github.com/lobehub/sd-webui-lobe-theme/commit/2d33e85))

#### What's fixed

- **misc**: Fix lint error ([7f6dc8a](https://github.com/lobehub/sd-webui-lobe-theme/commit/7f6dc8a))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.5.3](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.5.2...v3.5.3)

<sup>Released on **2024-05-16**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix extra network sidebar scroll.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix extra network sidebar scroll ([c729939](https://github.com/lobehub/sd-webui-lobe-theme/commit/c729939))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.5.2](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.5.1...v3.5.2)

<sup>Released on **2024-05-15**</sup>

#### ♻ Code Refactoring

- **misc**: Update shiki.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Code refactoring

- **misc**: Update shiki ([46757e3](https://github.com/lobehub/sd-webui-lobe-theme/commit/46757e3))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.5.1](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.5.0...v3.5.1)

<sup>Released on **2024-05-15**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix type.

#### 💄 Styles

- **misc**: Update style.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix type ([a070ab9](https://github.com/lobehub/sd-webui-lobe-theme/commit/a070ab9))

#### Styles

- **misc**: Update style ([8fd035c](https://github.com/lobehub/sd-webui-lobe-theme/commit/8fd035c))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## [Version 3.5.0](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.4.10...v3.5.0)

<sup>Released on **2024-05-15**</sup>

#### ✨ Features

- **misc**: Fit SD WebUI 1.9.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **misc**: Fit SD WebUI 1.9 ([3e01da0](https://github.com/lobehub/sd-webui-lobe-theme/commit/3e01da0))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.4.10](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.4.9...v3.4.10)

<sup>Released on **2024-01-16**</sup>

#### 🐛 Bug Fixes

- **misc**: CivitAI Helper and PromptEditor.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: CivitAI Helper and PromptEditor, closes [#520](https://github.com/lobehub/sd-webui-lobe-theme/issues/520) [#198](https://github.com/lobehub/sd-webui-lobe-theme/issues/198) ([c545f09](https://github.com/lobehub/sd-webui-lobe-theme/commit/c545f09))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.4.9](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.4.8...v3.4.9)

<sup>Released on **2024-01-15**</sup>

#### 💄 Styles

- **misc**: Add svg icon for "Create an upscaled version of the current image".

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Add svg icon for "Create an upscaled version of the current image" ([688a874](https://github.com/lobehub/sd-webui-lobe-theme/commit/688a874))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.4.8](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.4.7...v3.4.8)

<sup>Released on **2024-01-15**</sup>

#### 🐛 Bug Fixes

- **misc**: ComfyUI extension canvas height.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: ComfyUI extension canvas height, closes [#516](https://github.com/lobehub/sd-webui-lobe-theme/issues/516) ([4111c01](https://github.com/lobehub/sd-webui-lobe-theme/commit/4111c01))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.4.7](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.4.6...v3.4.7)

<sup>Released on **2024-01-14**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix extranetwork loading.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix extranetwork loading ([0be4a24](https://github.com/lobehub/sd-webui-lobe-theme/commit/0be4a24))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.4.6](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.4.5...v3.4.6)

<sup>Released on **2024-01-14**</sup>

#### 💄 Styles

- **misc**: Update lucide-static and fix some style problem.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Update lucide-static and fix some style problem ([2a651f6](https://github.com/lobehub/sd-webui-lobe-theme/commit/2a651f6))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.4.5](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.4.4...v3.4.5)

<sup>Released on **2023-12-26**</sup>

#### 🐛 Bug Fixes

- **misc**: Setting form submit.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Setting form submit ([340ca92](https://github.com/lobehub/sd-webui-lobe-theme/commit/340ca92))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.4.4](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.4.3...v3.4.4)

<sup>Released on **2023-12-26**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix share modal.

#### 💄 Styles

- **misc**: Update Modal style.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix share modal ([984efab](https://github.com/lobehub/sd-webui-lobe-theme/commit/984efab))

#### Styles

- **misc**: Update Modal style ([cb6fb2d](https://github.com/lobehub/sd-webui-lobe-theme/commit/cb6fb2d))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.4.3](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.4.2...v3.4.3)

<sup>Released on **2023-12-25**</sup>

#### 💄 Styles

- **misc**: Fix scroll layout and setting panel in mobile.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Fix scroll layout and setting panel in mobile ([2abac2d](https://github.com/lobehub/sd-webui-lobe-theme/commit/2abac2d))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.4.2](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.4.1...v3.4.2)

<sup>Released on **2023-12-23**</sup>

#### 🐛 Bug Fixes

- **misc**: Img2img Aspect Ratio Overlay.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Img2img Aspect Ratio Overlay, closes [#497](https://github.com/lobehub/sd-webui-lobe-theme/issues/497) ([04895e9](https://github.com/lobehub/sd-webui-lobe-theme/commit/04895e9))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.4.1](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.4.0...v3.4.1)

<sup>Released on **2023-12-18**</sup>

#### 💄 Styles

- **misc**: Minor UI fixes.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Minor UI fixes ([ae35a5b](https://github.com/lobehub/sd-webui-lobe-theme/commit/ae35a5b))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## [Version 3.4.0](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.3.11...v3.4.0)

<sup>Released on **2023-12-16**</sup>

#### ✨ Features

- **locale**: Add tr_TR.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **locale**: Add tr_TR ([6add1f3](https://github.com/lobehub/sd-webui-lobe-theme/commit/6add1f3))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.3.11](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.3.10...v3.3.11)

<sup>Released on **2023-12-16**</sup>

#### 💄 Styles

- **misc**: Style fixes.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Style fixes ([75b009d](https://github.com/lobehub/sd-webui-lobe-theme/commit/75b009d))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.3.10](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.3.9...v3.3.10)

<sup>Released on **2023-12-15**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix ImageInfo render error.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix ImageInfo render error ([3b5cde4](https://github.com/lobehub/sd-webui-lobe-theme/commit/3b5cde4))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.3.9](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.3.8...v3.3.9)

<sup>Released on **2023-12-14**</sup>

#### 💄 Styles

- **misc**: Fix Items are not highlighted in the list.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Fix Items are not highlighted in the list, closes [#454](https://github.com/lobehub/sd-webui-lobe-theme/issues/454) ([1f8f85c](https://github.com/lobehub/sd-webui-lobe-theme/commit/1f8f85c))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.3.8](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.3.7...v3.3.8)

<sup>Released on **2023-12-14**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix PWA.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix PWA ([21be524](https://github.com/lobehub/sd-webui-lobe-theme/commit/21be524))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.3.7](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.3.6...v3.3.7)

<sup>Released on **2023-12-12**</sup>

#### 💄 Styles

- **misc**: Fix style.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Fix style ([6d5d21f](https://github.com/lobehub/sd-webui-lobe-theme/commit/6d5d21f))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.3.6](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.3.5...v3.3.6)

<sup>Released on **2023-12-12**</sup>

#### ♻ Code Refactoring

- **misc**: Refactor inject with react hook.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Code refactoring

- **misc**: Refactor inject with react hook, closes [#489](https://github.com/lobehub/sd-webui-lobe-theme/issues/489) ([c376aa6](https://github.com/lobehub/sd-webui-lobe-theme/commit/c376aa6))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.3.5](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.3.4...v3.3.5)

<sup>Released on **2023-12-10**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix Gallery "position: sticky" for mobile UI.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix Gallery "position: sticky" for mobile UI, closes [#483](https://github.com/lobehub/sd-webui-lobe-theme/issues/483) [#483](https://github.com/lobehub/sd-webui-lobe-theme/issues/483) ([44a04bd](https://github.com/lobehub/sd-webui-lobe-theme/commit/44a04bd))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.3.4](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.3.3...v3.3.4)

<sup>Released on **2023-12-03**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix img2img Gallery image auto height.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix img2img Gallery image auto height, closes [#481](https://github.com/lobehub/sd-webui-lobe-theme/issues/481) ([a32cdec](https://github.com/lobehub/sd-webui-lobe-theme/commit/a32cdec))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.3.3](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.3.2...v3.3.3)

<sup>Released on **2023-11-29**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix scrollbar in screenshot of share.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix scrollbar in screenshot of share ([ffb74dc](https://github.com/lobehub/sd-webui-lobe-theme/commit/ffb74dc))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.3.2](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.3.1...v3.3.2)

<sup>Released on **2023-11-29**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix encoding.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix encoding ([a308dab](https://github.com/lobehub/sd-webui-lobe-theme/commit/a308dab))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.3.1](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.3.0...v3.3.1)

<sup>Released on **2023-11-29**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix ImageInfo reload.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix ImageInfo reload, closes [#474](https://github.com/lobehub/sd-webui-lobe-theme/issues/474) ([8b17a70](https://github.com/lobehub/sd-webui-lobe-theme/commit/8b17a70))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## [Version 3.3.0](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.2.2...v3.3.0)

<sup>Released on **2023-11-29**</sup>

#### ✨ Features

- **misc**: Add new prompt editor.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **misc**: Add new prompt editor ([03e67ba](https://github.com/lobehub/sd-webui-lobe-theme/commit/03e67ba))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.2.2](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.2.1...v3.2.2)

<sup>Released on **2023-11-29**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix feedback link.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix feedback link ([88c8c9c](https://github.com/lobehub/sd-webui-lobe-theme/commit/88c8c9c))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.2.1](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.2.0...v3.2.1)

<sup>Released on **2023-11-29**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix some style problem and image info bugs.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix some style problem and image info bugs ([3e0e942](https://github.com/lobehub/sd-webui-lobe-theme/commit/3e0e942))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## [Version 3.2.0](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.1.2...v3.2.0)

<sup>Released on **2023-11-28**</sup>

#### ✨ Features

- **misc**: Add Share Image.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **misc**: Add Share Image ([a0734ae](https://github.com/lobehub/sd-webui-lobe-theme/commit/a0734ae))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.1.2](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.1.1...v3.1.2)

<sup>Released on **2023-11-28**</sup>

#### 💄 Styles

- **misc**: Update i18n.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Update i18n ([db11c16](https://github.com/lobehub/sd-webui-lobe-theme/commit/db11c16))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.1.1](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.1.0...v3.1.1)

<sup>Released on **2023-11-28**</sup>

#### 💄 Styles

- **misc**: Update popup style.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Update popup style ([eda0dd4](https://github.com/lobehub/sd-webui-lobe-theme/commit/eda0dd4))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## [Version 3.1.0](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.0.15...v3.1.0)

<sup>Released on **2023-11-28**</sup>

#### ✨ Features

- **misc**: Add ImageInfo modules.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **misc**: Add ImageInfo modules ([d1d079b](https://github.com/lobehub/sd-webui-lobe-theme/commit/d1d079b))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.0.15](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.0.14...v3.0.15)

<sup>Released on **2023-11-27**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix highlight trim.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix highlight trim ([c701c9f](https://github.com/lobehub/sd-webui-lobe-theme/commit/c701c9f))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.0.14](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.0.13...v3.0.14)

<sup>Released on **2023-11-27**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix typo in setting.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix typo in setting, closes [#470](https://github.com/lobehub/sd-webui-lobe-theme/issues/470) ([120ebe8](https://github.com/lobehub/sd-webui-lobe-theme/commit/120ebe8))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.0.13](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.0.12...v3.0.13)

<sup>Released on **2023-11-23**</sup>

#### 💄 Styles

- **misc**: Add locales and improve devops, Add locales and improve devops.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Add locales and improve devops ([7a6b37d](https://github.com/lobehub/sd-webui-lobe-theme/commit/7a6b37d))
- **misc**: Add locales and improve devops ([a03f1b3](https://github.com/lobehub/sd-webui-lobe-theme/commit/a03f1b3))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.0.12](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.0.11...v3.0.12)

<sup>Released on **2023-11-23**</sup>

#### ♻ Code Refactoring

- **misc**: Organize project file structure.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Code refactoring

- **misc**: Organize project file structure ([3cb2702](https://github.com/lobehub/sd-webui-lobe-theme/commit/3cb2702))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.0.11](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.0.10...v3.0.11)

<sup>Released on **2023-11-18**</sup>

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.0.10](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.0.9...v3.0.10)

<sup>Released on **2023-10-23**</sup>

#### 💄 Styles

- **misc**: Fix Context Menu style.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Fix Context Menu style ([e5f09d5](https://github.com/lobehub/sd-webui-lobe-theme/commit/e5f09d5))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.0.9](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.0.8...v3.0.9)

<sup>Released on **2023-10-19**</sup>

#### 💄 Styles

- **misc**: Update theme style.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Update theme style ([98b3d86](https://github.com/lobehub/sd-webui-lobe-theme/commit/98b3d86))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.0.8](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.0.7...v3.0.8)

<sup>Released on **2023-09-17**</sup>

#### 💄 Styles

- **misc**: Fix some style problem.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Fix some style problem ([75c1e99](https://github.com/lobehub/sd-webui-lobe-theme/commit/75c1e99))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.0.7](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.0.6...v3.0.7)

<sup>Released on **2023-09-12**</sup>

#### 💄 Styles

- **misc**: Fix prompt higlight.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Fix prompt higlight ([f190c1a](https://github.com/lobehub/sd-webui-lobe-theme/commit/f190c1a))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.0.6](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.0.5...v3.0.6)

<sup>Released on **2023-09-12**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix build.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix build ([410c22f](https://github.com/lobehub/sd-webui-lobe-theme/commit/410c22f))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.0.5](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.0.4...v3.0.5)

<sup>Released on **2023-09-12**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix ci.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix ci ([45c831d](https://github.com/lobehub/sd-webui-lobe-theme/commit/45c831d))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.0.4](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.0.3...v3.0.4)

<sup>Released on **2023-09-08**</sup>

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.0.3](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.0.2...v3.0.3)

<sup>Released on **2023-09-04**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix build, Update .gitignore.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix build ([d83c494](https://github.com/lobehub/sd-webui-lobe-theme/commit/d83c494))
- **misc**: Update .gitignore ([c39ac28](https://github.com/lobehub/sd-webui-lobe-theme/commit/c39ac28))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.0.2](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.0.1...v3.0.2)

<sup>Released on **2023-09-04**</sup>

#### 🐛 Bug Fixes

- **split-view**: Fix split view style.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **split-view**: Fix split view style ([f258eb0](https://github.com/lobehub/sd-webui-lobe-theme/commit/f258eb0))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 3.0.1](https://github.com/lobehub/sd-webui-lobe-theme/compare/v3.0.0...v3.0.1)

<sup>Released on **2023-09-04**</sup>

#### 🐛 Bug Fixes

- **format**: Fix format button and preview sticky position.
- **hightlight**: Fix prompt highlight.
- **split-view**: Fix split view.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **format**: Fix format button and preview sticky position ([c320ec2](https://github.com/lobehub/sd-webui-lobe-theme/commit/c320ec2))
- **hightlight**: Fix prompt highlight ([a2698af](https://github.com/lobehub/sd-webui-lobe-theme/commit/a2698af))
- **split-view**: Fix split view ([f1d5ab2](https://github.com/lobehub/sd-webui-lobe-theme/commit/f1d5ab2))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## [Version 3.0.0](https://github.com/lobehub/sd-webui-lobe-theme/compare/v2.8.8...v3.0.0)

<sup>Released on **2023-08-31**</sup>

#### ✨ Features

- **breaking-changes**: Compatible with sd webui v1.6 \[force major].

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **breaking-changes**: Compatible with sd webui v1.6 \[force major] ([76c3b08](https://github.com/lobehub/sd-webui-lobe-theme/commit/76c3b08))

</details>

#### 💥 BREAKING CHANGES

- **breaking-changes**: `Lobe Theme v3` is compatible with `SD WebUI v1.6` and is not backwards compatible. Versions below `< 1.6` should be moved to the branch [legacy-sd-webui-1.5](https://github.com/lobehub/sd-webui-lobe-theme/tree/legacy-sd-webui-1.5)

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 2.8.8](https://github.com/lobehub/sd-webui-lobe-theme/compare/v2.8.7...v2.8.8)

<sup>Released on **2023-08-24**</sup>

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 2.8.7](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.8.6...v2.8.7)

<sup>Released on **2023-08-15**</sup>

#### ♻ Code Refactoring

- **misc**: Replace CDN.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Code refactoring

- **misc**: Replace CDN ([bb1627f](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/bb1627f))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 2.8.6](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.8.5...v2.8.6)

<sup>Released on **2023-08-03**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix types and extranetworks button style.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix types and extranetworks button style ([fa4d296](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/fa4d296))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 2.8.5](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.8.4...v2.8.5)

<sup>Released on **2023-07-20**</sup>

#### 💄 Styles

- **sidebar**: Add `minWidth` to DraggablePanelContainer.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **sidebar**: Add `minWidth` to DraggablePanelContainer ([8c6f9da](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/8c6f9da))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 2.8.4](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.8.3...v2.8.4)

<sup>Released on **2023-07-20**</sup>

#### ♻ Code Refactoring

- **misc**: Refactor store.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Code refactoring

- **misc**: Refactor store ([c220794](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/c220794))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 2.8.3](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.8.2...v2.8.3)

<sup>Released on **2023-07-17**</sup>

#### 🐛 Bug Fixes

- **misc**: Locale.py.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Locale.py ([cc48800](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/cc48800))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 2.8.2](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.8.1...v2.8.2)

<sup>Released on **2023-07-16**</sup>

#### 🐛 Bug Fixes

- **misc**: I18n load.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: I18n load ([9decee2](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/9decee2))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 2.8.1](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.8.0...v2.8.1)

<sup>Released on **2023-07-08**</sup>

#### 🐛 Bug Fixes

- **setting**: Fix setting.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **setting**: Fix setting ([0305fc0](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/0305fc0))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## [Version 2.8.0](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.7.2...v2.8.0)

<sup>Released on **2023-07-08**</sup>

#### ✨ Features

- **local-setting**: Add local setting support.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **local-setting**: Add local setting support ([cb7f77e](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/cb7f77e))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 2.7.2](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.7.1...v2.7.2)

<sup>Released on **2023-07-06**</sup>

#### 💄 Styles

- **giscus**: Update giscus style.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **giscus**: Update giscus style ([de6f8eb](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/de6f8eb))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 2.7.1](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.7.0...v2.7.1)

<sup>Released on **2023-07-06**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix quicksetting sidebar default width.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix quicksetting sidebar default width ([43bc9bf](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/43bc9bf))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## [Version 2.7.0](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.6.5...v2.7.0)

<sup>Released on **2023-07-05**</sup>

#### ✨ Features

- **misc**: Support `PWA` progressive web app.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **misc**: Support `PWA` progressive web app ([05728b8](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/05728b8))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 2.6.5](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.6.4...v2.6.5)

<sup>Released on **2023-07-05**</sup>

#### 💄 Styles

- **highlight**: Fix highlight select color and support wildcards.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **highlight**: Fix highlight select color and support wildcards ([34547c4](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/34547c4))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 2.6.4](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.6.3...v2.6.4)

<sup>Released on **2023-07-05**</sup>

#### 🐛 Bug Fixes

- **giscus**: Fix giscus lang.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **giscus**: Fix giscus lang ([a198ffb](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/a198ffb))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 2.6.3](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.6.2...v2.6.3)

<sup>Released on **2023-07-05**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix setting render \[force patch].

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix setting render \[force patch] ([f147b11](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/f147b11))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 2.6.2](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.6.1...v2.6.2)

<sup>Released on **2023-07-01**</sup>

#### 🐛 Bug Fixes

- **autocomplete**: Fix some style bug on autocomplete.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **autocomplete**: Fix some style bug on autocomplete ([6e290e2](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/6e290e2))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 2.6.1](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.6.0...v2.6.1)

<sup>Released on **2023-06-30**</sup>

#### 💄 Styles

- **theme**: Add radial gradient background in reduce animation mode, and fix Negative Prompt Weight support.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **theme**: Add radial gradient background in reduce animation mode, and fix Negative Prompt Weight support ([4fdf4a8](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/4fdf4a8))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## [Version 2.6.0](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.5.0...v2.6.0)

<sup>Released on **2023-06-30**</sup>

#### ✨ Features

- **prompt**: Add prompt syntax highlighting.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **prompt**: Add prompt syntax highlighting ([b51301d](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/b51301d))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## [Version 2.5.0](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.4.1...v2.5.0)

<sup>Released on **2023-06-30**</sup>

#### ✨ Features

- **theme**: Better gray scales neutral color in theme settings.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **theme**: Better gray scales neutral color in theme settings ([cfb0e5a](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/cfb0e5a))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 2.4.1](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.4.0...v2.4.1)

<sup>Released on **2023-06-29**</sup>

#### 🐛 Bug Fixes

- **i18n**: Fix i18n load fail.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **i18n**: Fix i18n load fail ([2434caa](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/2434caa))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## [Version 2.4.0](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.3.0...v2.4.0)

<sup>Released on **2023-06-29**</sup>

#### ✨ Features

- **i18n**: Support i18n and welcome PR contributions.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **i18n**: Support i18n and welcome PR contributions ([a61f3b4](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/a61f3b4))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## [Version 2.3.0](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.2.2...v2.3.0)

<sup>Released on **2023-06-29**</sup>

#### ✨ Features

- **theme-setting**: Add legacy kitchen color in setting panel.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **theme-setting**: Add legacy kitchen color in setting panel ([3e71048](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/3e71048))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 2.2.2](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.2.1...v2.2.2)

<sup>Released on **2023-06-28**</sup>

#### 🐛 Bug Fixes

- **nav**: Fix nav click func.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **nav**: Fix nav click func ([8dbb992](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/8dbb992))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 2.2.1](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.2.0...v2.2.1)

<sup>Released on **2023-06-28**</sup>

#### 🐛 Bug Fixes

- **split-preview**: Update unsplit preivew style and set the default value to false.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **split-preview**: Update unsplit preivew style and set the default value to false ([7b05f05](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/7b05f05))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## [Version 2.2.0](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.1.0...v2.2.0)

<sup>Released on **2023-06-28**</sup>

#### ✨ Features

- **setting**: Add split preview setting.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **setting**: Add split preview setting ([d17bab4](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/d17bab4))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## [Version 2.1.0](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.0.4...v2.1.0)

<sup>Released on **2023-06-28**</sup>

#### ✨ Features

- **misc**: Allow prompt textarea resize.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **misc**: Allow prompt textarea resize ([8fa7dcf](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/8fa7dcf))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 2.0.4](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.0.3...v2.0.4)

<sup>Released on **2023-06-28**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix build actions.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix build actions ([ea62ee2](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/ea62ee2))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 2.0.3](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.0.2...v2.0.3)

<sup>Released on **2023-06-28**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix gradio button min width.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix gradio button min width ([0256795](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/0256795))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### [Version 2.0.2](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v2.0.1...v2.0.2)

<sup>Released on **2023-06-28**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix extra network cards style.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix extra network cards style ([34dc891](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/34dc891))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## [Version 2.0.0](https://github.com/canisminor1990/sd-webui-lobe-theme/compare/v1.8.3...v2.0.0)

<sup>Released on **2023-06-28**</sup>

#### ♻ Code Refactoring

- **wip**: Refactor with @lobehub/ui.
- **misc**: Refactor layout and styles, refactor project.

#### ✨ Features

- **wip**: Theme modify.
- **misc**: Add custom logo, add primary color setting, add split t2i i2t layout.

#### 🐛 Bug Fixes

- **build**: Fix rollup-plugin-terser config.
- **misc**: Fix extra button, fix gallery style, fix setting typo.

#### 💄 Styles

- **misc**: Update, update, update grenerate button style, update layout style, update svg icon.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Code refactoring

- **wip**: Refactor with @lobehub/ui ([e116458](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/e116458))
- **misc**: Refactor layout and styles ([438cd1f](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/438cd1f))
- **misc**: Refactor project ([b9046f1](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/b9046f1))

#### What's improved

- **wip**: Theme modify ([7cdb48d](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/7cdb48d))
- **misc**: Add custom logo ([34ea7aa](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/34ea7aa))
- **misc**: Add primary color setting ([406aba7](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/406aba7))
- **misc**: Add split t2i i2t layout ([149d1d8](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/149d1d8))

#### What's fixed

- **build**: Fix rollup-plugin-terser config ([b46c7d4](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/b46c7d4))
- **misc**: Fix extra button ([079083b](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/079083b))
- **misc**: Fix gallery style ([dd17dad](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/dd17dad))
- **misc**: Fix setting typo ([9419345](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/9419345))

#### Styles

- **misc**: Update ([6e6dad8](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/6e6dad8))
- **misc**: Update ([ba811e6](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/ba811e6))
- **misc**: Update grenerate button style ([48321e5](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/48321e5))
- **misc**: Update layout style ([ac76d7a](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/ac76d7a))
- **misc**: Update svg icon ([d7e13b6](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/d7e13b6))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.8.3

<sup>Released on **2023-05-30**</sup>

#### 💄 Styles

- **misc**: Add remarkrc.js.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Add remarkrc.js ([32c7be2](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/32c7be2))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.8.2

<sup>Released on **2023-05-30**</sup>

#### 💄 Styles

- **misc**: Update ESLint configuration and add Prettier configuration.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Update ESLint configuration and add Prettier configuration ([fefad8c](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/fefad8c))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.8.1

<sup>Released on **2023-05-19**</sup>

#### 🐛 Bug Fixes

- **style**: Header render.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **style**: Header render ([35125b4](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/35125b4))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## Version 1.8.0

<sup>Released on **2023-05-19**</sup>

#### ✨ Features

- **header**: Better navbar.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **header**: Better navbar ([37e2230](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/37e2230))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.7.1

<sup>Released on **2023-05-19**</sup>

#### 🐛 Bug Fixes

- **extranetworks**: Card mode display.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **extranetworks**: Card mode display ([1b3376e](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/1b3376e))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## Version 1.7.0

<sup>Released on **2023-04-26**</sup>

#### ✨ Features

- **misc**: Add giscus feedback.

#### 🐛 Bug Fixes

- **misc**: Ci, firefox scroll fixed \[47], setting reset button.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **misc**: Add giscus feedback ([42c7590](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/42c7590))

#### What's fixed

- **misc**: Ci ([ed2401d](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/ed2401d))
- **misc**: Firefox scroll fixed \[47] ([87e774d](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/87e774d))
- **misc**: Setting reset button ([2a0f468](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/2a0f468))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.6.3

<sup>Released on **2023-04-23**</sup>

#### 🐛 Bug Fixes

- **misc**: GradioApp append.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: GradioApp append ([4751e78](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/4751e78))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.6.2

<sup>Released on **2023-04-22**</sup>

#### 🐛 Bug Fixes

- **misc**: Setting crash, try to fix header bug.

#### 💄 Styles

- **misc**: Format of the code.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Setting crash, closes [#46](https://github.com/canisminor1990/sd-webui-lobe-theme/issues/46) ([4f1a030](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/4f1a030))
- **misc**: Try to fix header bug, closes [#46](https://github.com/canisminor1990/sd-webui-lobe-theme/issues/46) ([afdbe53](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/afdbe53))

#### Styles

- **misc**: Format of the code ([f6b11ae](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/f6b11ae))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.6.1

<sup>Released on **2023-04-22**</sup>

#### 🐛 Bug Fixes

- **misc**: Fix typo.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Fix typo ([9faf33e](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/9faf33e))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## Version 1.6.0

<sup>Released on **2023-04-22**</sup>

#### ✨ Features

- **misc**: Add setting panel.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **misc**: Add setting panel, closes [#44](https://github.com/canisminor1990/sd-webui-lobe-theme/issues/44) ([f2beaaa](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/f2beaaa))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.5.2

<sup>Released on **2023-04-22**</sup>

#### 💄 Styles

- **misc**: Update tags style.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Update tags style ([5f6185c](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/5f6185c))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.5.1

<sup>Released on **2023-04-22**</sup>

#### 💄 Styles

- **misc**: Fix sidebar style.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Fix sidebar style ([8738409](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/8738409))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## Version 1.5.0

<sup>Released on **2023-04-22**</sup>

#### ✨ Features

- **misc**: Add extra network sidebar.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **misc**: Add extra network sidebar ([b6dc1f4](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/b6dc1f4))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.4.7

<sup>Released on **2023-04-22**</sup>

#### 💄 Styles

- **misc**: Better tool button.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Better tool button ([096acaf](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/096acaf))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.4.6

<sup>Released on **2023-04-22**</sup>

#### 💄 Styles

- **misc**: Fix tabs padding.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Fix tabs padding ([598ba55](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/598ba55))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.4.5

<sup>Released on **2023-04-22**</sup>

#### 🐛 Bug Fixes

- **misc**: Bug Croped outpaint extention fiexed, Bug Croped outpaint extention fixed.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Bug Croped outpaint extention fiexed, closes [#41](https://github.com/canisminor1990/sd-webui-lobe-theme/issues/41) ([ee2765d](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/ee2765d))
- **misc**: Bug Croped outpaint extention fixed, closes [#41](https://github.com/canisminor1990/sd-webui-lobe-theme/issues/41) ([157bd50](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/157bd50))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.4.4

<sup>Released on **2023-04-21**</sup>

#### 💄 Styles

- **misc**: Better block style.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Better block style ([c428e6e](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/c428e6e))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.4.3

<sup>Released on **2023-04-21**</sup>

#### 💄 Styles

- **misc**: Fix code format.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Fix code format ([560a768](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/560a768))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.4.2

<sup>Released on **2023-04-21**</sup>

#### 🐛 Bug Fixes

- **misc**: Init theme error.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Init theme error ([edaa043](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/edaa043))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.4.1

<sup>Released on **2023-04-21**</sup>

#### 🐛 Bug Fixes

- **misc**: Dragpanel auto hide in mobile view, fixed.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Dragpanel auto hide in mobile view, fixed, closes [#35](https://github.com/canisminor1990/sd-webui-lobe-theme/issues/35) ([a7e5d47](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/a7e5d47))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## Version 1.4.0

<sup>Released on **2023-04-21**</sup>

#### ✨ Features

- **misc**: Add suggestions to prompt editor.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **misc**: Add suggestions to prompt editor ([bebebe4](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/bebebe4))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.3.2

<sup>Released on **2023-04-21**</sup>

#### 🐛 Bug Fixes

- **misc**: Sidebar height.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Sidebar height ([74a4d2c](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/74a4d2c))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.3.1

<sup>Released on **2023-04-21**</sup>

#### 🐛 Bug Fixes

- **misc**: Send func, tags lost.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Send func, tags lost ([0be6f28](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/0be6f28))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## Version 1.3.0

<sup>Released on **2023-04-20**</sup>

#### ✨ Features

- **misc**: Add prompt editor.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **misc**: Add prompt editor ([1428cc1](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/1428cc1))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.2.2

<sup>Released on **2023-04-20**</sup>

#### 💄 Styles

- **misc**: Update sidebar.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Update sidebar ([25665df](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/25665df))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.2.1

<sup>Released on **2023-04-20**</sup>

#### 💄 Styles

- **misc**: Update layout style.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Update layout style ([09f69da](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/09f69da))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## Version 1.2.0

<sup>Released on **2023-04-20**</sup>

#### ✨ Features

- **misc**: Add react layout.

#### 🐛 Bug Fixes

- **misc**: Build.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **misc**: Add react layout ([b1b6263](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/b1b6263))

#### What's fixed

- **misc**: Build ([c84f2cb](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/c84f2cb))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.1.2

<sup>Released on **2023-04-18**</sup>

#### 💄 Styles

- **misc**: Update types.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Update types ([1830004](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/1830004))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.1.1

<sup>Released on **2023-04-14**</sup>

#### 🐛 Bug Fixes

- **misc**: Scrollbar.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's fixed

- **misc**: Scrollbar ([2dce630](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/2dce630))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## Version 1.1.0

<sup>Released on **2023-04-14**</sup>

#### ✨ Features

- **misc**: Support light/dark mode.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **misc**: Support light/dark mode ([135f4fc](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/135f4fc))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

### Version 1.0.1

<sup>Released on **2023-04-10**</sup>

#### 💄 Styles

- **misc**: Support mobile view.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### Styles

- **misc**: Support mobile view ([38cb555](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/38cb555))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>

## Version 1.0.0

<sup>Released on **2023-04-08**</sup>

#### ✨ Features

- **break-change**: Full support gradio-3.23.0, full support gradio-3.23.0.
- **misc**: Add antd token support, update style.

#### 🐛 Bug Fixes

- **misc**: Ci, ci, ci, style, style, style, style.

#### 💄 Styles

- **misc**: Add stylelint, update button/scroll/draopdown style and fix some bug.

<br/>

<details>
<summary><kbd>Improvements and Fixes</kbd></summary>

#### What's improved

- **break-change**: Full support gradio-3.23.0 ([0fb84da](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/0fb84da))
- **break-change**: Full support gradio-3.23.0 ([e47578c](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/e47578c))
- **misc**: Add antd token support ([6c71223](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/6c71223))
- **misc**: Update style ([9509e3d](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/9509e3d))

#### What's fixed

- **misc**: Ci ([c850bf1](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/c850bf1))
- **misc**: Ci ([87b56f2](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/87b56f2))
- **misc**: Ci ([bb22f1b](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/bb22f1b))
- **misc**: Style ([1e4f99a](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/1e4f99a))
- **misc**: Style ([f237f16](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/f237f16))
- **misc**: Style ([56df1ae](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/56df1ae))
- **misc**: Style ([30e2b7b](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/30e2b7b))

#### Styles

- **misc**: Add stylelint ([d7b0b0a](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/d7b0b0a))
- **misc**: Update button/scroll/draopdown style and fix some bug ([71a8728](https://github.com/canisminor1990/sd-webui-lobe-theme/commit/71a8728))

</details>

<div align="right">

[![](https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square)](#readme-top)

</div>
