export const COLORS = {
  // Brand Colors
  primary: '#6366F1', // Indigo 500
  primaryLight: '#818CF8', // Indigo 400
  primaryDark: '#4338CA', // Indigo 700
  secondary: '#0EA5E9', // Sky 500
  accent: '#8B5CF6', // Violet 500 (Changed from Rose to avoid "redness")
  accentLight: '#A78BFA', // Violet 400
  
  // Base Colors
  background: '#FFFFFF',
  surface: '#F8FAFC',
  card: '#FFFFFF',
  
  // Text Colors
  text: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#94A3B8',
  
  // Neutral Colors
  border: '#E2E8F0',
  divider: '#F1F5F9',
  
  // Functional Colors
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',
  
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',

  // Premium Gradients
  gradients: {
    primary: ['#6366F1', '#8B5CF6'],
    secondary: ['#0EA5E9', '#6366F1'],
    accent: ['#8B5CF6', '#D946EF'], // Violet to Fuchsia
    dark: ['#0F172A', '#1E293B'],
    glass: ['rgba(255, 255, 255, 0.7)', 'rgba(255, 255, 255, 0.3)'],
    premium: ['#1E293B', '#0F172A'],
    surface: ['#F8FAFC', '#F1F5F9'],
    success: ['#10B981', '#059669'],
    warning: ['#F59E0B', '#D97706'],
    royal: ['#4F46E5', '#7C3AED'],
    sky: ['#0EA5E9', '#2563EB'],
    sunset: ['#6366F1', '#3B82F6'], // Changed from Rose/Orange to Indigo/Blue to remove redness
  }
};

export const SPACING = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
  huge: 80,
};

export const RADIUS = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
  xxxl: 48,
  full: 9999,
};

export const SHADOWS = {
  none: {
    elevation: 0,
    shadowOpacity: 0,
  },
  soft: {
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 2,
  },
  medium: {
    shadowColor: '#475569',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 4,
  },
  premium: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 8,
  },
  glow: {
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 10,
  },
  glowAccent: {
    shadowColor: '#F43F5E',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  }
};
