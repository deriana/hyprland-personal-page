export interface ThemePalette {
  id: string;
  name: string;
  author: string;
  swatches: [string, string, string, string, string]; // [ink, deep, mid, accent, surface]
  wallpaperBg: string;
  glowPrimary: string;
  glowSecondary: string;
  trackTitle: string;
  trackArtist: string;
  lyrics: string[];
}

export const THEME_PALETTES: ThemePalette[] = [
  {
    id: 'amethyst-dusk',
    name: 'Amethyst Dusk',
    author: 'Caelestia Rice',
    swatches: ['#170B16', '#4F4056', '#7D688D', '#B797B1', '#E5D7E2'],
    wallpaperBg:
      'radial-gradient(circle at 50% 32%, #7D688D55 0%, #4F405688 38%, #170B16 82%)',
    glowPrimary: '#B797B1',
    glowSecondary: '#7D688D',
    trackTitle: 'Tiba-Tiba Cinta Datang',
    trackArtist: 'Maudy Ayunda',
    lyrics: [
      'Ku harap dia rasakan yang sama',
      'Saat senja menyapa ruang kerja kita',
      'Baris kode mengalir di antara nada',
    ],
  },
  {
    id: 'catppuccin-mocha',
    name: 'Catppuccin Mocha',
    author: 'Hyprdots',
    swatches: ['#181825', '#313244', '#6C7086', '#89B4FA', '#CDD6F4'],
    wallpaperBg:
      'radial-gradient(circle at 55% 30%, #89B4FA33 0%, #31324499 45%, #181825 85%)',
    glowPrimary: '#89B4FA',
    glowSecondary: '#CBA6F7',
    trackTitle: 'Nightcall (Synthwave)',
    trackArtist: 'Kavinsky',
    lyrics: [
      'There is something inside you',
      'Running terminal sessions past midnight',
      'Wayland compositing at 144Hz',
    ],
  },
  {
    id: 'sakura-breeze',
    name: 'Sakura Breeze',
    author: 'End-4 Dots',
    swatches: ['#1F1218', '#52303F', '#9E546D', '#E598AE', '#F9E4EB'],
    wallpaperBg:
      'radial-gradient(circle at 48% 35%, #E598AE44 0%, #52303F99 42%, #1F1218 85%)',
    glowPrimary: '#E598AE',
    glowSecondary: '#9E546D',
    trackTitle: 'Haruka Kanata',
    trackArtist: 'Lofi Tokyo',
    lyrics: [
      'Kelopak sakura jatuh di atas keyboard',
      'Menulis arsitektur sistem yang rapi',
      'Minimalis, cepat, dan penuh karakter',
    ],
  },
  {
    id: 'matcha-cyber',
    name: 'Matcha Cyber',
    author: 'Arch Minimal',
    swatches: ['#0F1A14', '#263F31', '#4D8B68', '#8FD1A6', '#E2F3E8'],
    wallpaperBg:
      'radial-gradient(circle at 50% 30%, #8FD1A633 0%, #263F3199 45%, #0F1A14 85%)',
    glowPrimary: '#8FD1A6',
    glowSecondary: '#4D8B68',
    trackTitle: 'Emerald Protocol',
    trackArtist: '2077 Beats',
    lyrics: [
      'Zero latency across every workspace',
      'Green packets flowing through the kernel',
      'Crafted with precision in Hyprland',
    ],
  },
  {
    id: 'midnight-amber',
    name: 'Midnight Amber',
    author: 'Gruvbox Dusk',
    swatches: ['#14110F', '#3B312B', '#9A6B42', '#E0A86F', '#F5E9DC'],
    wallpaperBg:
      'radial-gradient(circle at 50% 35%, #E0A86F38 0%, #3B312B99 45%, #14110F 85%)',
    glowPrimary: '#E0A86F',
    glowSecondary: '#9A6B42',
    trackTitle: 'Warm Coffee & Neovim',
    trackArtist: 'Jazzhop Studio',
    lyrics: [
      'Kopi hangat di sebelah monitor ultrawide',
      'Refaktor bersih sebelum matahari terbit',
      'Every pixel tells a story',
    ],
  },
];
