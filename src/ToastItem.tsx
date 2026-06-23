// yotost-native — Individual Toast Item Component
// Handles all 27 types including extended: loading, countdown, multi-step, etc.

import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import type { ThemeColors } from './themes';
import type { ToastInstance, ActionDef, AnimationName, ToastOptions, ToastType } from './types';
import { ToastIcon } from './icons';

const SCREEN_WIDTH = Dimensions.get('window').width;

interface ToastItemProps {
  id: string;
  type: ToastType | string;
  title: string;
  message: string;
  theme: ThemeColors;
  options: ToastOptions;
  actions?: ActionDef[];
  steps?: string[];
  findings?: string[];
  onDismiss: (id: string) => void;
  onAction?: (id: string) => void;
}

const ToastItem: React.FC<ToastItemProps> = ({
  id, type, title, message, theme, options, actions, steps, findings,
  onDismiss, onAction,
}) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateX = useRef(new Animated.Value(80)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(1)).current;
  const scanAnim = useRef(new Animated.Value(0)).current;
  const [currentStep, setCurrentStep] = useState(0);
  const [streamText, setStreamText] = useState('');
  const [scanFindings, setScanFindings] = useState<string[]>(findings || []);
  const [scanDone, setScanDone] = useState(false);
  const [localMessage, setLocalMessage] = useState(message);
  const [localTitle, setLocalTitle] = useState(title);

  // Enter animation
  useEffect(() => {
    const anim = options.animation || 'slide';
    if (anim === 'fade') {
      Animated.timing(opacity, { toValue: 1, duration: 350, useNativeDriver: true }).start();
    } else if (anim === 'pop') {
      opacity.setValue(0);
      Animated.spring(opacity, { toValue: 1, friction: 6, tension: 100, useNativeDriver: true }).start();
    } else if (anim === 'float') {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: 0, duration: 400, useNativeDriver: true }),
      ]).start();
      translateY.setValue(20);
    } else {
      // slide (default)
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 350, useNativeDriver: true }),
        Animated.timing(translateX, { toValue: 0, duration: 350, useNativeDriver: true }),
      ]).start();
    }
  }, []);

  // Auto dismiss timer
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startTime = useRef(Date.now());
  const remaining = useRef(options.duration ?? 4000);

  const isSticky = options.sticky || type === 'loading' || type === 'with-action' || type === 'safety-scan' || type === 'streaming' || type === 'countdown';
  const hasProgress = options.showProgress !== false && !isSticky;

  useEffect(() => {
    if (isSticky) return;
    const dur = options.duration ?? 4000;
    if (dur <= 0 || dur >= 1e8) return;

    const animate = () => {
      progressAnim.setValue(1);
      Animated.timing(progressAnim, {
        toValue: 0,
        duration: remaining.current,
        useNativeDriver: false,
      }).start(({ finished }) => {
        if (finished) onDismiss(id);
      });
    };

    timerRef.current = setTimeout(animate, 50);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, []);

  // Loading animation — shimmer progress
  const shimmerAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (type !== 'loading') return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, { toValue: 1, duration: 1400, useNativeDriver: false }),
        Animated.timing(shimmerAnim, { toValue: 0, duration: 1400, useNativeDriver: false }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);

  // Loading shimmer width interpolation
  const shimmerWidth = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['20%', '60%'],
  });

  // Safety scan animation
  const scanPos = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (type !== 'safety-scan') return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scanPos, { toValue: 1, duration: 2500, useNativeDriver: true }),
        Animated.timing(scanPos, { toValue: 0, duration: 2500, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);

  // Streaming typewriter
  const streamIdx = useRef(0);
  const fullText = useRef(message || '');
  useEffect(() => {
    if (type !== 'streaming' || !message) return;
    const speed = options.speed || 30;
    const isVariable = options.variableSpeed;
    const startDelay = options.startDelay ?? 300;

    const timeout = setTimeout(() => {
      const tick = () => {
        if (streamIdx.current < fullText.current.length) {
          streamIdx.current += 1;
          setStreamText(fullText.current.slice(0, streamIdx.current));
          const delay = isVariable
            ? speed + Math.random() * speed * 1.5
            : speed;
          setTimeout(tick, delay);
        }
      };
      tick();
    }, startDelay);
    return () => clearTimeout(timeout);
  }, []);

  const displayMessage = type === 'streaming' ? streamText + '▊' : localMessage;

  // Countdown
  const [countdownVal, setCountdownVal] = useState<number | null>(null);
  useEffect(() => {
    if (type !== 'countdown') return;
    const duration = options.duration ?? 10000;
    const end = Date.now() + duration;
    const tick = () => {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setCountdownVal(left);
      if (left <= 0) {
        if ((options as any).onComplete) (options as any).onComplete(id);
        onDismiss(id);
        return;
      }
      requestAnimationFrame(() => setTimeout(tick, 100));
    };
    tick();
  }, []);

  const canClose = options.closeable !== false && !isSticky && type !== 'with-action';
  const isClickable = !isSticky || type === 'with-action';

  // Multi-step
  useEffect(() => {
    if (type !== 'multi-step' || !steps || steps.length === 0) return;
    // Step manager will be controlled externally via advanceStep/completeSteps
    // But we listen for updates via message changes
  }, []);

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: theme.bg,
          borderColor: theme.border,
          borderRadius: theme.borderRadius,
          shadowColor: theme.shadowColor,
          shadowOpacity: theme.shadowOpacity,
          opacity: opacity,
          transform: [
            { translateX: translateX },
            { translateY: translateY },
          ],
        },
      ]}
    >
      {/* Glow border overlay */}
      {options.glow && <View style={[styles.glowOverlay, { borderColor: theme.accent }]} />}

      {/* Scan line */}
      {type === 'safety-scan' && !scanDone && (
        <Animated.View
          style={[
            styles.scanLine,
            {
              backgroundColor: theme.accent,
              transform: [{
                translateY: scanPos.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 120],
                }),
              }],
            },
          ]}
        />
      )}

      {/* Main content row */}
      <TouchableOpacity
        activeOpacity={isClickable ? 0.8 : 1}
        onPress={() => { if (isClickable && type !== 'with-action') onDismiss(id); }}
        style={styles.inner}
      >
        {/* Icon */}
        <View style={styles.iconWrap}>
          {type === 'loading' ? (
            <View style={[styles.spinner, { borderColor: theme.progressBg, borderTopColor: theme.accent }]} />
          ) : (
            <ToastIcon type={type} />
          )}
        </View>

        {/* Body */}
        <View style={styles.body}>
          <Text style={[styles.title, { color: theme.text }]} numberOfLines={1}>
            {localTitle}
          </Text>
          <Text style={[styles.message, { color: theme.textSecondary }]} numberOfLines={type === 'streaming' ? 5 : 2}>
            {displayMessage}
          </Text>

          {/* Countdown */}
          {type === 'countdown' && countdownVal !== null && (
            <Text style={[styles.countdownNumber, { color: theme.accent }]}>
              {countdownVal}
            </Text>
          )}

          {/* Multi-step dots */}
          {type === 'multi-step' && steps && steps.length > 0 && (
            <View style={styles.stepsRow}>
              {steps.map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.stepDot,
                    { backgroundColor: i < currentStep ? theme.accent : i === currentStep ? theme.accent : theme.progressBg },
                    i === currentStep && { opacity: 0.7 },
                  ]}
                />
              ))}
            </View>
          )}
        </View>

        {/* Close */}
        {canClose && (
          <TouchableOpacity
            onPress={() => onDismiss(id)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            style={styles.closeBtn}
          >
            <Text style={[styles.closeText, { color: theme.textSecondary }]}>✕</Text>
          </TouchableOpacity>
        )}
      </TouchableOpacity>

      {/* Action buttons */}
      {type === 'with-action' && actions && actions.length > 0 && (
        <View style={styles.actionsRow}>
          {actions.map((action, i) => (
            <TouchableOpacity
              key={i}
              style={[
                styles.actionBtn,
                {
                  borderColor: theme.accent,
                  backgroundColor: action.primary ? theme.accent : 'transparent',
                },
              ]}
              onPress={() => {
                if (action.onPress) action.onPress(id);
              }}
            >
              <Text
                style={[
                  styles.actionBtnText,
                  { color: action.primary ? theme.bg : theme.accent },
                ]}
              >
                {action.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Scan findings */}
      {type === 'safety-scan' && scanFindings.length > 0 && (
        <View style={styles.scanFindings}>
          {scanFindings.map((f, i) => (
            <View key={i} style={styles.scanFinding}>
              <View style={[styles.scanDot, { backgroundColor: theme.accent }]} />
              <Text style={[styles.scanFindingText, { color: theme.textSecondary }]}>{f}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Gradient sweep overlay */}
      {type === 'gradient-sweep' && (
        <View
          style={[
            StyleSheet.absoluteFill,
            styles.gradSweep,
            { opacity: 0.08, borderRadius: theme.borderRadius },
          ]}
          pointerEvents="none"
        />
      )}

      {/* Progress bar */}
      {hasProgress && (
        <View style={[styles.progressTrack, { backgroundColor: theme.progressBg }]}>
          <Animated.View
            style={[
              styles.progressFill,
              {
                backgroundColor: typeof theme.progressFill === 'string'
                  ? theme.progressFill as string
                  : theme.accent,
                transform: [{ scaleX: progressAnim }],
              },
            ]}
          />
        </View>
      )}

      {/* Loading shimmer bar */}
      {type === 'loading' && (
        <View style={[styles.progressTrack, { backgroundColor: theme.progressBg }]}>
          <Animated.View
            style={[
              styles.shimmerBar,
              { backgroundColor: theme.accent, width: shimmerWidth },
            ]}
          />
        </View>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    overflow: 'hidden',
    marginBottom: 8,
    minWidth: SCREEN_WIDTH * 0.85,
    maxWidth: SCREEN_WIDTH * 0.92,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 8,
  },
  glowOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 12,
    borderWidth: 2,
    opacity: 0.3,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 12,
  },
  iconWrap: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    marginTop: 1,
  },
  spinner: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
  },
  body: { flex: 1 },
  title: {
    fontWeight: '700',
    fontSize: 14,
    marginBottom: 2,
  },
  message: {
    fontSize: 13,
    lineHeight: 18,
  },
  closeBtn: {
    padding: 4,
    marginLeft: 6,
  },
  closeText: {
    fontSize: 16,
    opacity: 0.6,
  },
  progressTrack: {
    height: 3,
    width: '100%',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    transformOrigin: 'left',
  },
  shimmerBar: {
    height: '100%',
  },
  stepsRow: {
    flexDirection: 'row',
    gap: 5,
    marginTop: 6,
  },
  stepDot: {
    flex: 1,
    height: 4,
    borderRadius: 2,
  },
  countdownNumber: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 4,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 12,
    paddingBottom: 10,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
  },
  actionBtnText: {
    fontSize: 13,
    fontWeight: '600',
  },
  scanFindings: {
    paddingHorizontal: 12,
    paddingBottom: 8,
  },
  scanFinding: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 1,
  },
  scanDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  scanFindingText: {
    fontSize: 12,
  },
  scanLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    zIndex: 10,
  },
  gradSweep: {
    backgroundColor: 'transparent',
    // Native gradient handled via linear gradient or simple tint
    // For simplicity we tint slightly
    borderWidth: 0,
  },
});

export default ToastItem;
