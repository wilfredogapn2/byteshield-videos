import React from 'react';
import {Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing} from 'remotion';
import '@fontsource/montserrat/700.css';
import '@fontsource/montserrat/800.css';
import '@fontsource/montserrat/900.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';
import TL from './timeline.json';

export const FPS = 30;
export const C = {fondo: '#070b16', azul: '#0b1226', blanco: '#F5F7FA', gris: '#8A96AE', cian: '#22D3EE', amarillo: '#FFD23F', rojo: '#FF3B4E', oro: '#E9B949', verde: '#34D399'};
export const FUENTE = 'Montserrat, sans-serif';
export const MONO = '"JetBrains Mono", monospace';
export const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export type Palabra = {w: string; s: number; e: number};
export type Frase = {text: string; start: number; end: number; words: Palabra[]};
export type Bloque = {id: string; start: number; end: number; sentences: Frase[]};
export const BLOQUES: Bloque[] = (TL as any).blocks;
export const TOTAL: number = (TL as any).total;
export const ULT = BLOQUES.length - 1;
export const BI = (id: string) => BLOQUES.findIndex((b) => b.id === id);
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9@_]/g, '');
// frame (absolute) at which word `w` (nth occurrence) is spoken inside block b
export const fp = (b: number, w: string, n = 1): number => {
  const target = norm(w);
  let k = 0;
  for (const s of BLOQUES[b].sentences)
    for (const p of s.words)
      if (norm(p.w).startsWith(target) && ++k === n) return Math.round(p.s * FPS);
  return Math.round(BLOQUES[b].start * FPS);
};
export const fb = (b: number) => Math.round(BLOQUES[b].start * FPS);
export const fe = (b: number) => Math.round(BLOQUES[b].end * FPS);
export const useSpring = (en: number, damping = 12) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - en, fps, config: {damping, mass: 0.7}});
};
// Strong ease-out curve (Emil Kowalski: cubic-bezier(0.23, 1, 0.32, 1))
export const EOUT = Easing.bezier(0.23, 1, 0.32, 1);
export const EIO = Easing.bezier(0.77, 0, 0.175, 1);
export const ent = (f: number, en: number, dur = 12) => interpolate(f, [en, en + dur], [0, 1], {...cl, easing: EOUT});
export const Sfx: React.FC<{en: number; src: string; vol?: number}> = ({en, src, vol = 0.3}) => (
  <Sequence from={Math.max(0, Math.round(en))} durationInFrames={45} layout="none">
    <Audio src={staticFile(`sfx/${src}.wav`)} volume={vol} />
  </Sequence>
);
export {useCurrentFrame, useVideoConfig, spring, interpolate, Easing};
