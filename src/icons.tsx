// yotost-native — Icon definitions (emoji fallback, no external deps)
// Users can supply custom icon renderers via config if desired

import React from 'react';
import { Text, StyleSheet } from 'react-native';
import type { ToastType } from './types';

interface IconDef {
  emoji: string;
  color: string;
}

const ICON_MAP: Record<string, IconDef> = {
  success:      { emoji: '✓',  color: '#4ade80' },
  error:        { emoji: '✕',  color: '#ff4466' },
  warning:      { emoji: '⚠',  color: '#fbbf24' },
  info:         { emoji: 'ℹ',  color: '#6c8cff' },
  neural:       { emoji: '🧠', color: '#a78bfa' },
  thinking:     { emoji: '⟳',  color: '#60a5fa' },
  training:     { emoji: '⚡',  color: '#f472b6' },
  token:        { emoji: '◆',  color: '#34d399' },
  inception:    { emoji: '🔄', color: '#c084fc' },
  singularity:  { emoji: '◈',  color: '#fb923c' },
  loading:      { emoji: '◌',  color: '#6c8cff' },
  countdown:    { emoji: '⏱',  color: '#f59e0b' },
  'multi-step': { emoji: '✓✓', color: '#8b5cf6' },
  'with-action':{ emoji: '☝',  color: '#f97316' },
  'gradient-sweep':{ emoji: '🎨', color: '#ec4899' },
  'safety-scan':{ emoji: '🛡',  color: '#10b981' },
  streaming:    { emoji: '〰',  color: '#38bdf8' },
  prompt:       { emoji: '✉',  color: '#f472b6' },
  inference:    { emoji: '👁',  color: '#818cf8' },
  deploy:       { emoji: '☁',  color: '#22d3ee' },
  experiment:   { emoji: '⚗',  color: '#e879f9' },
  metric:       { emoji: '📊', color: '#fbbf24' },
  alert:        { emoji: '🔔', color: '#fb923c' },
  memory:       { emoji: '📖', color: '#a78bfa' },
  feedback:     { emoji: '👍', color: '#34d399' },
  dataset:      { emoji: '🗂', color: '#38bdf8' },
};

function getIcon(type: string): IconDef {
  return ICON_MAP[type] || { emoji: 'ℹ', color: '#6c8cff' };
}

interface ToastIconProps {
  type: ToastType | string;
  size?: number;
}

export const ToastIcon: React.FC<ToastIconProps> = ({ type, size = 22 }) => {
  const def = getIcon(type);
  return (
    <Text style={[styles.icon, { color: def.color, fontSize: size }]}>
      {def.emoji}
    </Text>
  );
};

const styles = StyleSheet.create({
  icon: {
    textAlign: 'center',
    lineHeight: 26,
  },
});
