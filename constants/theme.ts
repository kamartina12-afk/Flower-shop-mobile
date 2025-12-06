import { Platform } from 'react-native';

const flowerPink = '#FF6B9D';
const petalPink = '#FFB5D6';
const leafGreen = '#4CAF50';
const lavenderPurple = '#9C27B0';
const sunflowerYellow = '#FFD54F';
const earthBrown = '#795548';

export const Colors = {
  light: {
    text: '#2C2C2C',
    textSecondary: '#666666',
    textMuted: '#999999',
    
    background: '#FFFFFF',
    backgroundSecondary: '#FFF5F8',
    backgroundTertiary: '#F5F5F5',
    
    primary: flowerPink,
    primaryLight: petalPink,
    primaryDark: '#E91E63',
    
    secondary: leafGreen,
    secondaryLight: '#81C784',
    secondaryDark: '#388E3C',
    
    accent: lavenderPurple,
    accentLight: '#BA68C8',
    
    tint: flowerPink,
    icon: '#666666',
    tabIconDefault: '#999999',
    tabIconSelected: flowerPink,
    
    success: leafGreen,
    warning: sunflowerYellow,
    error: '#F44336',
    info: '#2196F3',
    
    border: '#E0E0E0',
    divider: '#F0F0F0',
    
    card: '#FFFFFF',
    cardShadow: 'rgba(0, 0, 0, 0.08)',
    
    price: earthBrown,
    discount: '#FF5252',
    badge: flowerPink,
  },
  dark: {
    text: '#FFFFFF',
    textSecondary: '#B0B0B0',
    textMuted: '#808080',
    
    background: '#121212',
    backgroundSecondary: '#1E1E1E',
    backgroundTertiary: '#2C2C2C',
    
    primary: '#FF8FB5',
    primaryLight: '#FFB5D6',
    primaryDark: '#FF4081',
    
    secondary: '#66BB6A',
    secondaryLight: '#81C784',
    secondaryDark: '#4CAF50',
    
    accent: '#BA68C8',
    accentLight: '#CE93D8',
    
    tint: '#FF8FB5',
    icon: '#B0B0B0',
    tabIconDefault: '#808080',
    tabIconSelected: '#FF8FB5',
    
    success: '#66BB6A',
    warning: '#FFD54F',
    error: '#EF5350',
    info: '#42A5F5',
    
    border: '#333333',
    divider: '#262626',
    
    card: '#1E1E1E',
    cardShadow: 'rgba(0, 0, 0, 0.3)',
    
    price: '#A1887F',
    discount: '#FF5252',
    badge: '#FF8FB5',
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

export const BorderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  full: 9999,
} as const;

export const Typography = {
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    display: 40,
  },
  
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
  
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
} as const;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
} as const;

export const Animations = {
  fast: 150,
  normal: 300,
  slow: 500,
} as const;

export const ComponentStyles = {
  button: {
    height: 48,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  buttonSmall: {
    height: 36,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  buttonLarge: {
    height: 56,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.xl,
  },
  
  input: {
    height: 48,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
  
  card: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
  },
  
  container: {
    paddingHorizontal: Spacing.md,
  },
  
  section: {
    marginBottom: Spacing.lg,
  },
} as const;
