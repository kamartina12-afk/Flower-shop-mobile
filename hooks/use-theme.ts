import {
    Animations,
    BorderRadius,
    Colors,
    ComponentStyles,
    Fonts,
    Shadows,
    Spacing,
    Typography
} from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export function useTheme() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return {
    colors,
    spacing: Spacing,
    borderRadius: BorderRadius,
    typography: Typography,
    fonts: Fonts,
    shadows: Shadows,
    animations: Animations,
    componentStyles: ComponentStyles,
    isDark: colorScheme === 'dark',
  };
}

export type Theme = ReturnType<typeof useTheme>;
