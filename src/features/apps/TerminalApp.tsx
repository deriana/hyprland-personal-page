import React, { useEffect, useRef, useState } from 'react';
import {
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  VIRTUAL_FS,
  type VfsNode,
} from '../../data/portfolio';
import { THEME_PALETTES, type ThemePalette } from '../../data/themes';
import type { AppId } from '../../types/window';

interface TerminalAppProps {
  theme: ThemePalette;
  onOpenApp: (appId: AppId) => void;
  onSelectWorkspace: (ws: number) => void;
  onSelectTheme: (theme: ThemePalette) => void;
  initialCommand?: string;
}

interface TermLine {
  id: number;
  type: 'input' | 'output' | 'accent' | 'error';
  text: string;
  cwd?: string;
}

function resolvePath(parts: string[]): VfsNode | null {
  let curr: VfsNode = VIRTUAL_FS;
  for (const p of parts) {
    if (!curr.children) return null;
    const found = curr.children.find((c) => c.name === p);
    if (!found) return null;
    curr = found;
  }
  return curr;
}

const WAIFU_ART = `⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⡤⠤⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⠁⣬⡳⣄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⢠⠊⣰⠀⣦⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⡎⠀⢳⠈⢺⣦⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⢠⡃⡁⡇⠀⠈⠛⢤⡀⠀⠀⠀⠀⠀⣀⣀⣀⣀⡀⠀⠀⢀⠔⠋⠀⠀⢸⢼⡄⠈⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⡏⣀⡏⡇⠀⠀⠉⠢⠈⣖⣉⡉⠉⣹⢧⣀⣀⠤⠬⠭⢹⣋⠀⠀⠀⠀⡜⠈⠹⣄⢹⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⢸⠻⡁⠀⢧⠀⠀⢀⡤⠚⠉⠀⠀⠀⠘⡾⣷⡀⠀⠀⠀⠀⠈⢍⡒⢤⣰⠃⠀⠀⣼⢸⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⢸⢶⡃⠀⠈⣦⠞⠁⠀⢠⣮⣤⣴⣾⣿⣷⠹⣿⣿⣷⣿⣿⣶⣦⣷⣄⣈⡳⣄⠀⡬⣿⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⣠⣟⢀⡜⠁⠀⠀⢠⣿⣿⣿⣿⣿⣿⣽⣧⠹⣿⣿⣿⣯⣵⣾⣿⣶⣲⠃⠈⢳⣳⠃⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⣸⠃⢸⠏⠀⠀⠀⢀⣿⣿⣿⠿⡿⢿⠿⠟⠛⢧⠙⢟⠉⠙⠛⠛⢻⠛⠻⡄⠀⢄⠹⣇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⣰⡏⢀⠏⠀⠀⠀⠀⡜⠁⠀⠀⢠⡇⡜⠀⠀⠀⠀⠳⡌⢻⡀⠀⠀⠈⡆⠀⢸⡀⠈⠆⠹⡄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⢰⠻⠀⡼⠀⠀⠀⠀⢰⠃⠀⠀⢠⠇⡇⣷⠀⣧⠀⠦⠀⢸⢦⡹⣄⠀⠀⢧⠀⠀⡇⠠⠘⡄⢱⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⢼⡇⢀⠇⠀⠀⠀⠀⢸⠀⠀⣾⣸⠀⡇⡿⡀⣿⡆⠀⠀⢸⡀⣷⢮⣦⡀⢸⡆⠀⢸⠀⠀⢱⡀⣇⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⣾⠀⢸⠀⠀⠀⠀⠀⠸⡆⢰⢹⡇⠀⢸⡇⢧⣷⣽⡄⠀⢸⣧⣻⣎⣿⡿⣾⣿⠀⢸⠀⠀⠀⢃⢸⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⡍⠀⡇⢀⠀⠀⠀⠀⠀⣷⢼⠬⣧⣀⣈⣷⠘⢧⣹⢿⣄⠈⣏⢻⣞⣿⣷⣼⠿⡷⣦⣀⠀⠀⠘⠌⡆⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⡇⠀⡆⠀⣇⠀⠀⠀⠀⡿⣼⠀⠀⠀⠀⠙⣍⠉⠃⠀⠉⠓⠾⣉⣙⣈⣈⠃⠀⣷⠃⠉⠓⡦⣄⡀⣇⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⡇⠀⡇⠀⠘⣆⠀⠀⠀⣇⠙⠟⠛⣻⣿⡏⠉⠀⠀⠀⠀⠀⠈⠉⢛⣿⣟⡟⠋⢸⠆⠀⣠⠇⠀⠈⡏⠙⠒⠲⠦⠤⠄⠀⠀
⠀⠀⠀⡇⠀⡷⡀⠀⠘⣆⠀⠀⢹⠀⠀⠀⠙⠛⠃⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠛⠋⠀⢸⠀⣠⠋⠀⠀⢀⡇⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠃⠀⣧⠱⡄⠀⠈⢧⡀⠘⣇⠀⣴⡶⡢⠾⠂⠀⠀⠀⠀⠀⠀⠀⠺⠊⢴⡷⢴⣏⡴⠃⠀⠀⢠⣾⠁⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⢧⠀⢸⡀⠙⢄⠀⠀⠙⢦⣘⣆⠉⠀⠀⠀⠀⠀⠀⠀⠀⠈⠀⠀⠀⠀⠀⢀⢾⡟⠀⠀⠀⡴⠃⡞⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⢸⡀⠀⢳⡀⠈⠣⡀⠀⠈⢻⡙⠃⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⡼⠀⠀⢠⠞⠀⡼⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⢸⢃⠀⠀⠳⣄⠀⠈⢦⡀⠀⢧⣀⠀⠀⠀⠀⠀⠀⠉⠉⠀⠀⠀⠀⢀⡴⣾⠁⢀⡔⠁⢀⢾⠃⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⡇⢸⡆⠀⠀⠈⡷⣦⡀⠙⢄⠘⣿⡝⠲⣤⣀⡀⠀⠀⠀⢀⣠⡴⠚⠁⣷⠇⡰⠋⣀⡴⠋⣸⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⡼⣡⢣⢷⠀⠀⢰⠀⡇⠈⠳⣄⠃⢹⣷⡿⠷⣄⣉⡉⠒⣊⡩⠿⣿⠀⠀⡟⣰⠕⣫⣾⠀⠀⣇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⣴⡵⠁⡜⠘⠀⣀⡦⠴⠥⢤⠤⢾⠳⣜⡏⡷⣤⠶⠤⣍⣷⣣⡤⠴⢻⢳⣶⣧⢣⠾⠖⠛⠒⠤⣼⣄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⡾⠋⢀⡜⠀⢠⠏⠁⠀⠀⠀⠈⣦⠎⠀⠘⢿⡇⢸⠀⢐⣺⣧⣿⣋⣀⣼⣀⣿⢰⢳⠀⠰⡄⠀⠀⠀⠙⡷⣄⠀⠀⠀⠀⠀⠀⠀⠀
⠀⣠⠎⠀⢠⠇⠀⠀⡄⠀⢀⠔⠃⠀⠀⢠⠟⡇⠈⡏⢡⣾⡿⠿⣿⡍⢹⡏⢹⡇⠈⠣⡀⡇⠀⠀⠀⠀⠘⡄⠉⠒⠒⠒⠢⣤⡶⠞
⠞⠁⠀⠀⡸⠀⠀⠀⢸⣶⠋⢦⣀⣀⣴⡟⠀⢧⠀⡼⠼⣇⠀⠀⢀⠗⠛⣿⠘⣦⣀⠀⠈⢳⣄⠀⠀⠀⠀⢻⢿⣉⠉⠉⠉⠁⠀⠀`;

const FASTFETCH_ART = `⣇⣿⠘⣿⣿⣿⡿⡿⣟⣟⢟⢟⢝⠵⡝⣿⡿⢂⣼⣿⣷⣌⠩⡫⡻⣝⠹⢿⣿⣷   ${PROFILE.name.toLowerCase()}@${PROFILE.host}
⡆⣿⣆⠱⣝⡵⣝⢅⠙⣿⢕⢕⢕⢕⢝⣥⢒⠅⣿⣿⣿⡿⣳⣌⠪⡪⣡⢑⢝⣇   -------------------------
⡆⣿⣿⣦⠹⣳⣳⣕⢅⠈⢗⢕⢕⢕⢕⢕⢈⢆⠟⠋⠉⠁⠉⠉⠁⠈⠼⢐⢕⢽   OS      : ${PROFILE.distro}
⡗⢰⣶⣶⣦⣝⢝⢕⢕⠅⡆⢕⢕⢕⢕⢕⣴⠏⣠⡶⠛⡉⡉⡛⢶⣦⡀⠐⣕⢕   WM      : ${PROFILE.desktop} (Wayland)
⡝⡄⢻⢟⣿⣿⣷⣕⣕⣅⣿⣔⣕⣵⣵⣿⣿⢠⣿⢠⣮⡈⣌⠨⠅⠹⣷⡀⢱⢕   Shell   : ${PROFILE.shell}
⡝⡵⠟⠈⢀⣀⣀⡀⠉⢿⣿⣿⣿⣿⣿⣿⣿⣼⣿⢈⡋⠴⢿⡟⣡⡇⣿⡇⡀⢕   Role    : ${PROFILE.role}
⡝⠁⣠⣾⠟⡉⡉⡉⠻⣦⣻⣿⣿⣿⣿⣿⣿⣿⣿⣧⠸⣿⣦⣥⣿⡇⡿⣰⢗⢄   Location: ${PROFILE.location}
⠁⢰⣿⡏⣴⣌⠈⣌⠡⠈⢻⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣬⣉⣉⣁⣄⢖⢕⢕⢕   Uptime  : ${PROFILE.uptime}
⡀⢻⣿⡇⢙⠁⠴⢿⡟⣡⡆⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣷⣵⣵⣿   Status  : ${PROFILE.availability}
⡻⣄⣻⣿⣌⠘⢿⣷⣥⣿⠇⣿⣿⣿⣿⣿⣿⠛⠻⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿   Companion: Azuki
⣷⢄⠻⣿⣟⠿⠦⠍⠉⣡⣾⣿⣿⣿⣿⣿⣿⢸⣿⣦⠙⣿⣿⣿⣿⣿⣿⣿⣿⠟
⡕⡑⣑⣈⣻⢗⢟⢞⢝⣻⣿⣿⣿⣿⣿⣿⣿⠸⣿⠿⠃⣿⣿⣿⣿⣿⣿⡿⠁⣠
⡝⡵⡈⢟⢕⢕⢕⢕⣵⣿⣿⣿⣿⣿⣿⣿⣿⣿⣶⣶⣿⣿⣿⣿⣿⠿⠋⣀⣈⠙
⡝⡵⡕⡀⠑⠳⠿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠿⠛⢉⡠⡲⡫⡪⡪⡣`;

export const TerminalApp: React.FC<TerminalAppProps> = ({
  theme,
  onOpenApp,
  onSelectWorkspace,
  onSelectTheme,
  initialCommand,
}) => {
  const [cwdParts, setCwdParts] = useState<string[]>([]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [lines, setLines] = useState<TermLine[]>([
    {
      id: 1,
      type: 'accent',
      text: `Welcome to fish 3.7.1 — ${PROFILE.name}'s Interactive Hyprland Shell`,
    },
    {
      id: 2,
      type: 'output',
      text: `Type 'help' to see available commands, or click a quick chip above.\n`,
    },
    { id: 3, type: 'accent', text: FASTFETCH_ART },
  ]);

  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const ranInitial = useRef(false);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const cwdDisplay = cwdParts.length === 0 ? '~' : `~/${cwdParts.join('/')}`;

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    const promptLine: TermLine = {
      id: Date.now() + Math.random(),
      type: 'input',
      text: trimmed,
      cwd: cwdDisplay,
    };

    if (!trimmed) {
      setLines((prev) => [...prev, promptLine]);
      return;
    }

    setHistory((h) => [trimmed, ...h]);
    setHistIdx(-1);

    const [cmd, ...args] = trimmed.split(/\s+/);
    const arg = args.join(' ');
    const out: TermLine[] = [];
    const push = (text: string, type: TermLine['type'] = 'output') =>
      out.push({ id: Date.now() + Math.random(), type, text });

    switch (cmd.toLowerCase()) {
      case 'clear':
        setLines([]);
        return;
      case 'help':
        push(
          [
            'Available commands:',
            '  fastfetch / neofetch  — Display system & profile summary',
            '  whoami / about        — Personal branding summary',
            '  projects              — List featured engineering projects',
            '  skills                — Tech stack & capabilities',
            '  experience            — Work experience timeline',
            '  contact               — Contact information',
            '  ls / cd / cat / pwd   — Explore virtual filesystem',
            '  open <app>            — Open app (files, about, projects, resume, contact)',
            '  ws <1-5>              — Switch Hyprland workspace',
            '  theme <name>          — Switch palette (amethyst, catppuccin, sakura, matcha, amber)',
            '  clear                 — Clear terminal output',
          ].join('\n'),
          'accent'
        );
        break;
      case 'fastfetch':
      case 'neofetch':
        if (arg.toLowerCase().includes('--waifu')) {
          push(
            `${WAIFU_ART}\n\nWaifu Mode: ACTIVE  |  Host: ${PROFILE.host}\nSecret: Double-click the profile avatar on the landing page!`,
            'accent'
          );
        } else {
          push(`${FASTFETCH_ART}\nCompanion: Azuki`, 'accent');
        }
        break;
      case 'anime':
        push(
          `${WAIFU_ART}\n\nNekopara / Hyprland Rice  |  Double-click the hero avatar to flip!`,
          'accent'
        );
        break;
      case 'coffee':
      case 'caffeine':
        push(
          `☕ Espresso shots today : ∞\n⚡ Deploy readiness     : 100%\n🕒 Uptime               : ${PROFILE.uptime} (sleep is optional)`,
          'accent'
        );
        break;
      case 'sudo':
        if (arg.toLowerCase().includes('rm -rf')) {
          push(`Nice try. Only ${PROFILE.name} has root access on ${PROFILE.host}.`, 'error');
        } else {
          push(`[sudo] password for ${PROFILE.name.toLowerCase()}: permission denied (nice try 👀)`, 'error');
        }
        break;
      case 'secrets':
      case 'easter':
        push(
          [
            'Hidden Easter Eggs on deryana.my.id:',
            '  1. Double-click the Hero profile avatar (3D flip)',
            '  2. Click the deryana.my.id navbar logo 5×',
            '  3. Triple-click the desktop hero clock (Unix epoch)',
            '  4. Enter Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A',
            '  5. Midnight greeting active between 00:00 – 04:59',
          ].join('\n'),
          'accent'
        );
        break;
      case 'whoami':
      case 'about':
        push(
          `${PROFILE.fullName} (${PROFILE.handle})\n${PROFILE.role} • ${PROFILE.location}\nCompanion: Azuki\n\n${PROFILE.bio}`
        );
        break;
      case 'projects':
        push(
          PROJECTS.map(
            (p, i) =>
              `[${i + 1}] ${p.name} (${p.year}) — ${p.status}\n    ${p.tagline}\n    Stack: ${p.stack.join(', ')} | ${p.metrics}`
          ).join('\n\n')
        );
        break;
      case 'skills':
        push(
          SKILL_GROUPS.map(
            (g) =>
              `▸ ${g.category}\n` +
              g.items.map((i) => `  • ${i.name.padEnd(24, ' ')} ${i.level}% (${i.note})`).join('\n')
          ).join('\n\n')
        );
        break;
      case 'experience':
        push(
          EXPERIENCES.map(
            (e) =>
              `▸ ${e.role} @ ${e.company} (${e.period})\n  ${e.summary}`
          ).join('\n\n')
        );
        break;
      case 'contact':
        push(
          `Email   : ${PROFILE.email}\nGitHub  : ${PROFILE.github}\nLinkedIn: ${PROFILE.linkedin}\nStatus  : ${PROFILE.availability}`
        );
        break;
      case 'pwd':
        push(`/home/${PROFILE.name.toLowerCase()}${cwdParts.length ? '/' + cwdParts.join('/') : ''}`);
        break;
      case 'ls': {
        const node = resolvePath(cwdParts);
        if (!node || !node.children) {
          push('ls: cannot access directory', 'error');
        } else {
          const items = node.children.map((c) => (c.type === 'dir' ? `${c.name}/` : c.name));
          if (cwdParts.length === 0 && arg.includes('-a')) {
            items.unshift('.secret');
          }
          push(items.join('   '));
        }
        break;
      }
      case 'cd': {
        if (!arg || arg === '~') {
          setCwdParts([]);
        } else if (arg === '..') {
          setCwdParts((p) => p.slice(0, -1));
        } else {
          const target = arg.replace(/\/$/, '');
          const nextParts = [...cwdParts, ...target.split('/').filter(Boolean)];
          const node = resolvePath(nextParts);
          if (node && node.type === 'dir') {
            setCwdParts(nextParts);
          } else {
            push(`cd: no such directory: ${arg}`, 'error');
          }
        }
        break;
      }
      case 'cat': {
        if (!arg) {
          push('usage: cat <filename>', 'error');
        } else if (arg === '.secret') {
          push(
            [
              '// .secret — curious minds find cool things',
              '• Double-click profile avatar on landing page -> 3D flip',
              '• Click deryana.my.id navbar logo 5x -> Achievement',
              '• Triple-click desktop clock -> Unix Epoch mode',
              '• Try Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A',
              '• Try: anime | coffee | sudo rm -rf /',
            ].join('\n'),
            'accent'
          );
        } else {
          const node = resolvePath(cwdParts);
          const file = node?.children?.find((c) => c.name === arg && c.type === 'file');
          if (file) {
            push(file.content || '(empty file)');
          } else {
            push(`cat: ${arg}: No such file`, 'error');
          }
        }
        break;
      }
      case 'open': {
        const target = arg.toLowerCase() as AppId;
        const valid: AppId[] = ['terminal', 'files', 'about', 'projects', 'resume', 'contact'];
        if (valid.includes(target)) {
          onOpenApp(target);
          push(`Launching ${target}...`, 'accent');
        } else {
          push(`open: unknown app '${arg}'. Try: ${valid.join(', ')}`, 'error');
        }
        break;
      }
      case 'ws': {
        const num = parseInt(arg, 10);
        if (num >= 1 && num <= 5) {
          onSelectWorkspace(num);
          push(`Switched to Workspace ${num}`, 'accent');
        } else {
          push('usage: ws <1-5>', 'error');
        }
        break;
      }
      case 'theme': {
        const found = THEME_PALETTES.find((t) =>
          t.name.toLowerCase().includes(arg.toLowerCase()) || t.id.includes(arg.toLowerCase())
        );
        if (found) {
          onSelectTheme(found);
          push(`Applied palette: ${found.name}`, 'accent');
        } else {
          push(
            `Available themes: ${THEME_PALETTES.map((t) => t.name).join(', ')}`,
            'error'
          );
        }
        break;
      }
      default:
        push(`fish: Unknown command '${cmd}'. Type 'help' for commands.`, 'error');
    }

    setLines((prev) => [...prev, promptLine, ...out]);
  };

  useEffect(() => {
    if (initialCommand && !ranInitial.current) {
      ranInitial.current = true;
      runCommand(initialCommand);
    }
  });

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      runCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = Math.min(histIdx + 1, history.length - 1);
        setHistIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx > 0) {
        const nextIdx = histIdx - 1;
        setHistIdx(nextIdx);
        setInput(history[nextIdx]);
      } else {
        setHistIdx(-1);
        setInput('');
      }
    }
  };

  return (
    <div
      className="h-full flex flex-col font-mono-code text-xs sm:text-[13px] backdrop-blur-md"
      style={{
        backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 58%, transparent)`,
        color: theme.swatches[4],
      }}
      onClick={() => inputRef.current?.focus()}
    >
      {/* Quick command bar */}
      <div
        className="flex items-center gap-1.5 px-3 py-1.5 border-b overflow-x-auto hypr-scroll shrink-0"
        style={{
          borderColor: `color-mix(in srgb, ${theme.swatches[3]} 20%, transparent)`,
          backgroundColor: `color-mix(in srgb, ${theme.swatches[1]} 35%, transparent)`,
        }}
      >
        <span className="text-[10px] opacity-60 mr-1 shrink-0">Quick:</span>
        {['fastfetch', 'projects', 'skills', 'ls', 'open files', 'open about', 'help'].map(
          (cmd) => (
            <button
              key={cmd}
              onClick={(e) => {
                e.stopPropagation();
                runCommand(cmd);
              }}
              className="px-2 py-0.5 rounded-md text-[11px] font-semibold transition hover:brightness-125 shrink-0 cursor-pointer"
              style={{
                backgroundColor: `color-mix(in srgb, ${theme.swatches[2]} 45%, transparent)`,
                color: theme.swatches[4],
              }}
            >
              {cmd}
            </button>
          )
        )}
      </div>

      {/* Output area */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-2 hypr-scroll select-text">
        {lines.map((line) => (
          <div key={line.id} className="whitespace-pre-wrap leading-relaxed break-words">
            {line.type === 'input' ? (
              <div>
                <span style={{ color: theme.swatches[3] }} className="font-bold">
                  {PROFILE.name.toLowerCase()}@{PROFILE.host}
                </span>{' '}
                <span className="text-emerald-400 font-bold">{line.cwd}</span>{' '}
                <span className="opacity-70">❯</span> {line.text}
              </div>
            ) : (
              <div
                className={
                  line.text === FASTFETCH_ART
                    ? 'text-[10px] sm:text-[10.5px] leading-[1.15] whitespace-pre overflow-x-auto no-scrollbar'
                    : undefined
                }
                style={{
                  color:
                    line.type === 'error'
                      ? '#fca5a5'
                      : line.type === 'accent'
                        ? theme.swatches[3]
                        : theme.swatches[4],
                }}
              >
                {line.text}
              </div>
            )}
          </div>
        ))}

        {/* Active prompt */}
        <div className="flex items-center gap-1.5 pt-1">
          <span style={{ color: theme.swatches[3] }} className="font-bold shrink-0">
            {PROFILE.name.toLowerCase()}@{PROFILE.host}
          </span>
          <span className="text-emerald-400 font-bold shrink-0">{cwdDisplay}</span>
          <span className="opacity-70 shrink-0">❯</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            spellCheck={false}
            className="flex-1 bg-transparent outline-none caret-current"
            placeholder="type a command (e.g. help, projects, open files)..."
          />
        </div>
        <div ref={endRef} />
      </div>
    </div>
  );
};
