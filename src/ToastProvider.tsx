// yotost-native — ToastProvider (manages toast stack & rendering)

import React, { createContext, useContext, useCallback, useState, useRef } from 'react';
import { View, StyleSheet, Dimensions, Platform, StatusBar } from 'react-native';
import ToastItem from './ToastItem';
import { getTheme, type ThemeName } from './themes';
import type {
  ToastOptions, ToastType, ToastInstance, ActionDef,
  ActiveToastInfo, CountdownOptions, ActionOptions,
  SafetyScanOptions, StreamingOptions, MultiStepOptions,
} from './types';

const SCREEN_HEIGHT = Dimensions.get('window').height;
const STATUS_H = Platform.OS === 'ios' ? 44 : (StatusBar.currentHeight || 24);

// ----- Internal state -----
interface ToastRecord {
  id: string;
  type: ToastType | string;
  title: string;
  message: string;
  options: ToastOptions;
  actions?: ActionDef[];
  steps?: string[];
  findings?: string[];
  createdAt: number;
}

// ----- Context -----
interface ToastContextValue {
  show: (type: ToastType | string, title?: string, message?: string, opts?: ToastOptions) => ToastInstance;
  dismiss: (id: string) => void;
  dismissAll: () => void;
  dismissType: (type: string) => void;
  getActive: () => ActiveToastInfo[];
  updateLoading: (id: string, opts: { progress?: number; title?: string; message?: string }) => void;
  advanceStep: (id: string) => void;
  completeSteps: (id: string, opts?: { dismissAfter?: number }) => void;
  addFinding: (id: string, finding: string) => void;
  setScanResult: (id: string, result: string) => void;
  config: (opts: Partial<ToastOptions>) => void;
}

const ToastContext = createContext<ToastContextValue>(null as any);

// ----- Default config -----
let globalConfig: ToastOptions = {
  position: 'top',
  duration: 4000,
  animation: 'slide',
  theme: 'neural',
  mode: 'auto',
  maxVisible: 5,
  showProgress: true,
  closeable: true,
  glow: false,
  sticky: false,
};

let toastCounter = 0;

// ----- Provider -----
export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const toastsRef = useRef<ToastRecord[]>([]);
  const [configState, setConfigState] = useState<ToastOptions>(globalConfig);

  // Mode resolution
  const resolvedMode = (): 'light' | 'dark' => {
    if (configState.mode === 'light') return 'light';
    if (configState.mode === 'dark') return 'dark';
    // 'auto' — default to dark on RN (no OS preference API in basic RN)
    return 'dark';
  };

  const currentTheme: ThemeName = (configState.theme as ThemeName) || 'neural';
  const themeColors = getTheme(currentTheme, resolvedMode());

  const removeToast = useCallback((id: string) => {
    toastsRef.current = toastsRef.current.filter(t => t.id !== id);
    setToasts([...toastsRef.current]);
  }, []);

  const show = useCallback((
    type: ToastType | string,
    title?: string,
    message?: string,
    opts?: ToastOptions,
  ): ToastInstance => {
    const merged = { ...configState, ...opts };
    const id = `yto-${++toastCounter}`;

    const record: ToastRecord = {
      id,
      type,
      title: title || '',
      message: message || '',
      options: merged,
      actions: (opts as ActionOptions)?.actions,
      steps: (opts as MultiStepOptions)?.steps,
      findings: (opts as SafetyScanOptions)?.findings,
      createdAt: Date.now(),
    };

    toastsRef.current = [...toastsRef.current, record];

    // Enforce max visible
    while (toastsRef.current.length > (merged.maxVisible || 5)) {
      toastsRef.current.shift();
    }

    setToasts([...toastsRef.current]);

    return {
      id,
      type: type as ToastType,
      title: record.title,
      message: record.message,
      dismiss: () => removeToast(id),
      update: (u) => updateToast(id, u),
    };
  }, [configState]);

  const updateToast = (id: string, u: { title?: string; message?: string; theme?: ThemeName; glow?: boolean }) => {
    const idx = toastsRef.current.findIndex(t => t.id === id);
    if (idx === -1) return;
    const t = { ...toastsRef.current[idx] };
    if (u.title !== undefined) t.title = u.title;
    if (u.message !== undefined) t.message = u.message;
    if (u.theme) t.options = { ...t.options, theme: u.theme };
    if (u.glow !== undefined) t.options = { ...t.options, glow: u.glow };
    toastsRef.current[idx] = t;
    setToasts([...toastsRef.current]);
  };

  // Extended type methods
  const updateLoading = (id: string, opts: { progress?: number; title?: string; message?: string }) => {
    updateToast(id, { title: opts.title, message: opts.message });
  };

  const advanceStep = (id: string) => {
    // Multi-step advance handled via message change
    const idx = toastsRef.current.findIndex(t => t.id === id);
    if (idx === -1) return;
    const t = toastsRef.current[idx];
    if (t.steps) {
      const curStep = t.steps.findIndex((s, i) => t.message === s);
      const next = curStep + 1;
      if (next < t.steps.length) {
        toastsRef.current[idx] = { ...t, message: t.steps[next] };
        setToasts([...toastsRef.current]);
      }
    }
  };

  const completeSteps = (id: string, _opts?: { dismissAfter?: number }) => {
    updateToast(id, { message: '✓ Complete' });
    setTimeout(() => removeToast(id), _opts?.dismissAfter || 1500);
  };

  const addFinding = (id: string, finding: string) => {
    const idx = toastsRef.current.findIndex(t => t.id === id);
    if (idx === -1) return;
    const t = toastsRef.current[idx];
    const findings = [...(t.findings || []), finding];
    toastsRef.current[idx] = { ...t, findings };
    setToasts([...toastsRef.current]);
  };

  const setScanResult = (id: string, result: string) => {
    updateToast(id, { message: result });
    setTimeout(() => {
      // Make dismissable
      const idx = toastsRef.current.findIndex(t => t.id === id);
      if (idx === -1) return;
      toastsRef.current[idx].options = { ...toastsRef.current[idx].options, sticky: false, duration: 2000 };
      setToasts([...toastsRef.current]);
      setTimeout(() => removeToast(id), 2000);
    }, 1500);
  };

  const ctx: ToastContextValue = {
    show,
    dismiss: removeToast,
    dismissAll: () => {
      toastsRef.current = [];
      setToasts([]);
    },
    dismissType: (type: string) => {
      toastsRef.current = toastsRef.current.filter(t => t.type !== type);
      setToasts([...toastsRef.current]);
    },
    getActive: () => toastsRef.current.map(t => ({
      id: t.id, type: t.type as ToastType,
      title: t.title, message: t.message,
    })),
    updateLoading,
    advanceStep,
    completeSteps,
    addFinding,
    setScanResult,
    config: (opts: Partial<ToastOptions>) => {
      globalConfig = { ...globalConfig, ...opts };
      setConfigState({ ...globalConfig });
    },
  };

  const position = configState.position || 'top';

  return (
    <ToastContext.Provider value={ctx}>
      {children}
      {/* Toast overlay */}
      <View
        style={[
          styles.overlay,
          position === 'top'
            ? { top: STATUS_H, justifyContent: 'flex-start' }
            : { bottom: 0, justifyContent: 'flex-end' },
        ]}
        pointerEvents="box-none"
      >
        {toasts.slice(0, configState.maxVisible || 5).map((t) => (
          <ToastItem
            key={t.id}
            id={t.id}
            type={t.type}
            title={t.title}
            message={t.message}
            theme={getTheme(
              (t.options.theme || currentTheme) as ThemeName,
              resolvedMode(),
            )}
            options={t.options}
            actions={t.actions}
            steps={t.steps}
            findings={t.findings}
            onDismiss={removeToast}
          />
        ))}
      </View>
    </ToastContext.Provider>
  );
};

// ----- Hook -----
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within a ToastProvider');
  return ctx;
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: 12,
    zIndex: 9999,
    elevation: 9999,
    pointerEvents: 'box-none',
  },
});

export { ToastContext };
