import { useEffect } from 'react';

const KONAMI_SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
] as const;

/**
 * Listens globally for the Konami Code sequence (↑↑↓↓←→←→BA).
 * Uses `e.key` for letter matching so Dvorak, Colemak, and QWERTY layouts all work.
 */
export function useKonamiCode(onTrigger: () => void): void {
  useEffect(() => {
    const buffer: string[] = [];

    const normalizeKey = (e: KeyboardEvent): string => {
      const k = e.key.toLowerCase();
      if (k === 'b' || k === 'a') return k;
      if (e.code === 'ArrowUp' || e.key === 'ArrowUp') return 'ArrowUp';
      if (e.code === 'ArrowDown' || e.key === 'ArrowDown') return 'ArrowDown';
      if (e.code === 'ArrowLeft' || e.key === 'ArrowLeft') return 'ArrowLeft';
      if (e.code === 'ArrowRight' || e.key === 'ArrowRight') return 'ArrowRight';
      return k;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      buffer.push(normalizeKey(e));
      if (buffer.length > KONAMI_SEQUENCE.length) buffer.shift();
      if (
        buffer.length === KONAMI_SEQUENCE.length &&
        KONAMI_SEQUENCE.every((k, i) => buffer[i] === k)
      ) {
        buffer.length = 0;
        onTrigger();
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [onTrigger]);
}
