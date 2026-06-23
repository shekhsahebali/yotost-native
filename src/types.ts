// yotost-native — Type definitions

import type { ThemeName } from './themes';

export type ToastType =
  | 'success' | 'error' | 'warning' | 'info'
  | 'neural' | 'thinking' | 'training' | 'token' | 'inception' | 'singularity'
  | 'loading' | 'countdown' | 'multi-step' | 'with-action'
  | 'gradient-sweep' | 'safety-scan' | 'streaming'
  | 'prompt' | 'inference' | 'deploy' | 'experiment' | 'metric' | 'alert'
  | 'memory' | 'feedback' | 'dataset';

export type ToastPosition = 'top' | 'bottom';
export type AnimationName = 'slide' | 'fade' | 'pop' | 'float';

export interface ToastOptions {
  position?: ToastPosition;
  duration?: number;
  animation?: AnimationName;
  theme?: ThemeName;
  mode?: 'auto' | 'light' | 'dark';
  maxVisible?: number;
  showProgress?: boolean;
  pauseOnHover?: boolean;
  closeable?: boolean;
  glow?: boolean;
  sticky?: boolean;
}

export interface ActionDef {
  label: string;
  primary?: boolean;
  onPress: (id: string) => void;
}

export interface MultiStepOptions extends ToastOptions {
  message?: string;
}

export interface CountdownOptions extends ToastOptions {
  message?: string;
  onComplete?: (id: string) => void;
}

export interface ActionOptions extends ToastOptions {
  actions: ActionDef[];
}

export interface SafetyScanOptions extends ToastOptions {
  findings?: string[];
}

export interface StreamingOptions extends ToastOptions {
  speed?: number;
  variableSpeed?: boolean;
  startDelay?: number;
}

export interface ToastInstance {
  id: string;
  type: ToastType;
  title: string;
  message: string;
  dismiss: () => void;
  update: (opts: { title?: string; message?: string; theme?: ThemeName; glow?: boolean }) => void;
}

export interface ActiveToastInfo {
  id: string;
  type: ToastType;
  title: string;
  message: string;
}
