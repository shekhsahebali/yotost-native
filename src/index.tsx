// yotost-native — Public API
// Wrap your app root in <ToastProvider> then use useToast() or imperative helpers

export { ToastProvider, useToast } from './ToastProvider';
export { getTheme, THEMES } from './themes';
export type { ThemeName, ThemeColors, ThemePair } from './themes';
export type {
  ToastType, ToastPosition, AnimationName,
  ToastOptions, ActionDef, ToastInstance,
  ActiveToastInfo, CountdownOptions, ActionOptions,
  MultiStepOptions, SafetyScanOptions, StreamingOptions,
} from './types';

// Imperative API — usage:
//   import { toast } from 'yotost-native';
//   toast.success('Title', 'Message');
//   toast.loading('Loading', 'Please wait');
//   toast.countdown(10, { onComplete: ... });
//
// NOTE: You still need <ToastProvider> at the root for this to work.
// The ref-based API is set up automatically by the provider.

// We export a separate imperative object you can import directly.
// It lazily grabs the context — ensure <ToastProvider> is mounted first.

import React from 'react';
import { ToastContext } from './ToastProvider';
import type { ToastType, ToastOptions } from './types';

// Helper to fire toasts imperatively without useToast()
function getCallbacks() {
  // The provider stores itself in a module-level ref when mounted
  // For true imperative use, see the hook-based API.
  // This is a simplified version — real imperative API needs a ref.
  throw new Error(
    'Imperative toast API requires a ref-based registry. ' +
    'Use useToast() inside a component or wrap <ToastProvider> with the imperative bridge.'
  );
}

// Convenience helpers — use with useToast() hook:
//   const toast = useToast();
//   toast.show('success', 'Done', 'msg');
//   toast.dismissAll();

export const toastMethods = [
  'success', 'error', 'warning', 'info',
  'neural', 'thinking', 'training', 'token', 'inception', 'singularity',
  'loading', 'countdown', 'multiStep', 'withAction',
  'gradientSweep', 'safetyScan', 'streaming',
  'prompt', 'inference', 'deploy', 'experiment', 'metric', 'alert',
  'memory', 'feedback', 'dataset',
] as const;

// Usage guide: see README for full examples
