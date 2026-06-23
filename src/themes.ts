// yotost-native — Theme definitions (10 themes × light/dark)

export interface ThemeColors {
  bg: string;
  border: string;
  shadowColor: string;
  shadowOpacity: number;
  text: string;
  textSecondary: string;
  accent: string;
  progressBg: string;
  progressFill: string;
  iconColor: string;
  backdrop: string;
  borderRadius: number;
  fontFamily?: string;
}

export interface ThemePair {
  dark: ThemeColors;
  light: ThemeColors;
}

export type ThemeName =
  | 'neural'
  | 'cyberpunk'
  | 'matrix'
  | 'quantum'
  | 'aurora'
  | 'hologram'
  | 'deep-mind'
  | 'digital'
  | 'void'
  | 'synthetic';

export const THEMES: Record<ThemeName, ThemePair> = {
  neural: {
    dark: {
      bg: 'rgba(15,15,30,0.92)', border: 'rgba(100,140,255,0.35)', shadowColor: '#5060cc', shadowOpacity: 0.25,
      text: '#e0e8ff', textSecondary: 'rgba(200,210,255,0.7)', accent: '#6c8cff',
      progressBg: 'rgba(108,140,255,0.3)', progressFill: '#6c8cff', iconColor: '#6c8cff',
      backdrop: 'rgba(0,0,0,0.3)', borderRadius: 12,
    },
    light: {
      bg: 'rgba(245,248,255,0.92)', border: 'rgba(100,140,255,0.25)', shadowColor: '#000', shadowOpacity: 0.08,
      text: '#1a1a2e', textSecondary: 'rgba(60,60,100,0.65)', accent: '#5b7cfa',
      progressBg: 'rgba(91,124,250,0.15)', progressFill: '#5b7cfa', iconColor: '#5b7cfa',
      backdrop: 'rgba(255,255,255,0.4)', borderRadius: 12,
    },
  },
  cyberpunk: {
    dark: {
      bg: 'rgba(10,0,25,0.95)', border: '#ff00ff', shadowColor: '#ff00ff', shadowOpacity: 0.4,
      text: '#f0e0ff', textSecondary: 'rgba(255,100,255,0.7)', accent: '#ff44ff',
      progressBg: 'rgba(255,68,255,0.3)', progressFill: '#ff44ff', iconColor: '#ff44ff',
      backdrop: 'rgba(255,0,255,0.08)', borderRadius: 4,
    },
    light: {
      bg: 'rgba(255,240,255,0.95)', border: '#d633d6', shadowColor: '#d633d6', shadowOpacity: 0.12,
      text: '#2d0a3e', textSecondary: 'rgba(150,40,150,0.6)', accent: '#d633d6',
      progressBg: 'rgba(214,51,214,0.15)', progressFill: '#d633d6', iconColor: '#d633d6',
      backdrop: 'rgba(240,220,255,0.3)', borderRadius: 4,
    },
  },
  matrix: {
    dark: {
      bg: 'rgba(0,10,0,0.93)', border: '#00ff41', shadowColor: '#00ff41', shadowOpacity: 0.3,
      text: '#b2ffba', textSecondary: 'rgba(0,200,50,0.7)', accent: '#00ff41',
      progressBg: 'rgba(0,255,65,0.2)', progressFill: '#00ff41', iconColor: '#00ff41',
      backdrop: 'rgba(0,0,0,0)', borderRadius: 2, fontFamily: 'Courier',
    },
    light: {
      bg: 'rgba(235,255,235,0.95)', border: '#1a9e3a', shadowColor: '#1a9e3a', shadowOpacity: 0.1,
      text: '#0a2e0a', textSecondary: 'rgba(30,120,40,0.6)', accent: '#1a9e3a',
      progressBg: 'rgba(26,158,58,0.12)', progressFill: '#1a9e3a', iconColor: '#1a9e3a',
      backdrop: 'rgba(200,255,200,0.2)', borderRadius: 2, fontFamily: 'Courier',
    },
  },
  quantum: {
    dark: {
      bg: 'rgba(5,0,20,0.92)', border: 'rgba(0,200,255,0.5)', shadowColor: '#00b4ff', shadowOpacity: 0.2,
      text: '#d0eeff', textSecondary: 'rgba(0,200,255,0.6)', accent: '#00c8ff',
      progressBg: 'rgba(0,200,255,0.2)', progressFill: '#00c8ff', iconColor: '#00c8ff',
      backdrop: 'rgba(0,180,255,0.05)', borderRadius: 16,
    },
    light: {
      bg: 'rgba(235,245,255,0.95)', border: 'rgba(0,150,220,0.4)', shadowColor: '#0078c8', shadowOpacity: 0.1,
      text: '#0a1a2e', textSecondary: 'rgba(0,120,180,0.55)', accent: '#0096dc',
      progressBg: 'rgba(0,150,220,0.15)', progressFill: '#0096dc', iconColor: '#0096dc',
      backdrop: 'rgba(200,230,255,0.3)', borderRadius: 16,
    },
  },
  aurora: {
    dark: {
      bg: 'rgba(10,12,30,0.9)', border: 'rgba(0,255,180,0.4)', shadowColor: '#00ff96', shadowOpacity: 0.2,
      text: '#d0ffee', textSecondary: 'rgba(0,220,150,0.6)', accent: '#00ffb0',
      progressBg: 'rgba(0,255,180,0.2)', progressFill: '#00ffb0', iconColor: '#00ffb0',
      backdrop: 'rgba(0,255,150,0.06)', borderRadius: 18,
    },
    light: {
      bg: 'rgba(235,255,248,0.94)', border: 'rgba(0,200,140,0.3)', shadowColor: '#00a064', shadowOpacity: 0.08,
      text: '#0a2e20', textSecondary: 'rgba(0,160,100,0.5)', accent: '#00c87a',
      progressBg: 'rgba(0,200,140,0.12)', progressFill: '#00c87a', iconColor: '#00c87a',
      backdrop: 'rgba(200,255,230,0.25)', borderRadius: 18,
    },
  },
  hologram: {
    dark: {
      bg: 'rgba(0,20,40,0.85)', border: 'rgba(100,200,255,0.25)', shadowColor: '#64c8ff', shadowOpacity: 0.12,
      text: '#c0e8ff', textSecondary: 'rgba(150,210,255,0.5)', accent: '#64c8ff',
      progressBg: 'rgba(100,200,255,0.15)', progressFill: '#64c8ff', iconColor: '#64c8ff',
      backdrop: 'rgba(100,200,255,0.04)', borderRadius: 8,
    },
    light: {
      bg: 'rgba(235,248,255,0.92)', border: 'rgba(50,170,230,0.2)', shadowColor: '#3296c8', shadowOpacity: 0.06,
      text: '#0a2030', textSecondary: 'rgba(50,150,200,0.5)', accent: '#3aa8e0',
      progressBg: 'rgba(50,170,230,0.12)', progressFill: '#3aa8e0', iconColor: '#3aa8e0',
      backdrop: 'rgba(210,240,255,0.2)', borderRadius: 8,
    },
  },
  'deep-mind': {
    dark: {
      bg: 'rgba(8,8,20,0.94)', border: 'rgba(150,120,255,0.3)', shadowColor: '#6450c8', shadowOpacity: 0.2,
      text: '#ccccee', textSecondary: 'rgba(160,140,220,0.6)', accent: '#9678ff',
      progressBg: 'rgba(150,120,255,0.2)', progressFill: '#9678ff', iconColor: '#9678ff',
      backdrop: 'rgba(100,80,200,0.04)', borderRadius: 14,
    },
    light: {
      bg: 'rgba(240,238,255,0.94)', border: 'rgba(120,100,220,0.25)', shadowColor: '#6450c8', shadowOpacity: 0.08,
      text: '#1a1030', textSecondary: 'rgba(100,80,180,0.5)', accent: '#7b5cf8',
      progressBg: 'rgba(120,100,220,0.12)', progressFill: '#7b5cf8', iconColor: '#7b5cf8',
      backdrop: 'rgba(220,210,255,0.25)', borderRadius: 14,
    },
  },
  digital: {
    dark: {
      bg: 'rgba(0,5,15,0.95)', border: 'rgba(0,255,200,0.5)', shadowColor: '#00ffc8', shadowOpacity: 0.2,
      text: '#b0f0e0', textSecondary: 'rgba(0,200,180,0.6)', accent: '#00ffc8',
      progressBg: 'rgba(0,255,200,0.15)', progressFill: '#00ffc8', iconColor: '#00ffc8',
      backdrop: 'rgba(0,0,0,0)', borderRadius: 0, fontFamily: 'monospace',
    },
    light: {
      bg: 'rgba(235,250,248,0.95)', border: 'rgba(0,200,160,0.35)', shadowColor: '#00b48a', shadowOpacity: 0.08,
      text: '#0a2820', textSecondary: 'rgba(0,160,130,0.5)', accent: '#00c8a0',
      progressBg: 'rgba(0,200,160,0.12)', progressFill: '#00c8a0', iconColor: '#00c8a0',
      backdrop: 'rgba(200,240,230,0.2)', borderRadius: 0, fontFamily: 'monospace',
    },
  },
  void: {
    dark: {
      bg: 'rgba(0,0,0,0.96)', border: 'rgba(255,255,255,0.08)', shadowColor: '#000', shadowOpacity: 0.8,
      text: '#ffffff', textSecondary: 'rgba(255,255,255,0.4)', accent: '#ffffff',
      progressBg: 'rgba(255,255,255,0.08)', progressFill: '#ffffff', iconColor: '#ffffff',
      backdrop: 'rgba(0,0,0,0)', borderRadius: 0,
    },
    light: {
      bg: 'rgba(255,255,255,0.96)', border: 'rgba(0,0,0,0.06)', shadowColor: '#000', shadowOpacity: 0.06,
      text: '#000000', textSecondary: 'rgba(60,60,60,0.45)', accent: '#333333',
      progressBg: 'rgba(0,0,0,0.06)', progressFill: '#333333', iconColor: '#333333',
      backdrop: 'rgba(255,255,255,0.9)', borderRadius: 0,
    },
  },
  synthetic: {
    dark: {
      bg: 'rgba(30,20,40,0.9)', border: 'rgba(255,160,60,0.35)', shadowColor: '#ff7800', shadowOpacity: 0.15,
      text: '#ffe8d0', textSecondary: 'rgba(255,180,100,0.6)', accent: '#ffa030',
      progressBg: 'rgba(255,160,60,0.2)', progressFill: '#ffa030', iconColor: '#ffa030',
      backdrop: 'rgba(255,160,60,0.06)', borderRadius: 20,
    },
    light: {
      bg: 'rgba(255,248,240,0.94)', border: 'rgba(220,140,40,0.3)', shadowColor: '#c87800', shadowOpacity: 0.08,
      text: '#2e1a0a', textSecondary: 'rgba(180,120,40,0.55)', accent: '#e89030',
      progressBg: 'rgba(220,140,40,0.12)', progressFill: '#e89030', iconColor: '#e89030',
      backdrop: 'rgba(255,235,210,0.25)', borderRadius: 20,
    },
  },
};

export function getTheme(name: ThemeName, mode: 'light' | 'dark'): ThemeColors {
  return THEMES[name]?.[mode] ?? THEMES.neural[mode];
}
