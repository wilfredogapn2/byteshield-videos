import React from 'react';
import {Composition} from 'remotion';
import {Historia} from './Video';
import {TOTAL, FPS} from './base';
export const Root: React.FC = () => (
  <Composition id="Alerta" component={Historia} durationInFrames={Math.ceil(TOTAL * FPS)} fps={FPS} width={1080} height={1920} />
);
