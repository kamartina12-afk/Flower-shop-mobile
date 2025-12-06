/**
 * Common style utilities and helper functions
 * Use these for consistent styling across your Flower Shop app
 */

import type { Theme } from '@/hooks/use-theme';
import { StyleSheet, type TextStyle, type ViewStyle } from 'react-native';

/**
 * Creates a flex container with common patterns
 */
export const flexStyles = {
  row: { flexDirection: 'row' } as ViewStyle,
  column: { flexDirection: 'column' } as ViewStyle,
  center: { justifyContent: 'center', alignItems: 'center' } as ViewStyle,
  spaceBetween: { justifyContent: 'space-between' } as ViewStyle,
  spaceAround: { justifyContent: 'space-around' } as ViewStyle,
  alignCenter: { alignItems: 'center' } as ViewStyle,
  alignStart: { alignItems: 'flex-start' } as ViewStyle,
  alignEnd: { alignItems: 'flex-end' } as ViewStyle,
  justifyCenter: { justifyContent: 'center' } as ViewStyle,
  justifyStart: { justifyContent: 'flex-start' } as ViewStyle,
  justifyEnd: { justifyContent: 'flex-end' } as ViewStyle,
  wrap: { flexWrap: 'wrap' } as ViewStyle,
  flex1: { flex: 1 } as ViewStyle,
};

/**
 * Creates text styles with theme
 */
export function createTextStyles(theme: Theme) {
  return StyleSheet.create({
    // Headings
    h1: {
      fontSize: theme.typography.fontSize.display,
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.text,
      lineHeight: theme.typography.fontSize.display * theme.typography.lineHeight.tight,
    } as TextStyle,
    h2: {
      fontSize: theme.typography.fontSize.xxxl,
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.text,
      lineHeight: theme.typography.fontSize.xxxl * theme.typography.lineHeight.tight,
    } as TextStyle,
    h3: {
      fontSize: theme.typography.fontSize.xxl,
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.text,
      lineHeight: theme.typography.fontSize.xxl * theme.typography.lineHeight.normal,
    } as TextStyle,
    h4: {
      fontSize: theme.typography.fontSize.xl,
      fontWeight: theme.typography.fontWeight.semibold,
      color: theme.colors.text,
      lineHeight: theme.typography.fontSize.xl * theme.typography.lineHeight.normal,
    } as TextStyle,
    
    // Body text
    body: {
      fontSize: theme.typography.fontSize.md,
      fontWeight: theme.typography.fontWeight.regular,
      color: theme.colors.text,
      lineHeight: theme.typography.fontSize.md * theme.typography.lineHeight.relaxed,
    } as TextStyle,
    bodyBold: {
      fontSize: theme.typography.fontSize.md,
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.text,
      lineHeight: theme.typography.fontSize.md * theme.typography.lineHeight.relaxed,
    } as TextStyle,
    small: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: theme.typography.fontWeight.regular,
      color: theme.colors.textSecondary,
      lineHeight: theme.typography.fontSize.sm * theme.typography.lineHeight.normal,
    } as TextStyle,
    caption: {
      fontSize: theme.typography.fontSize.xs,
      fontWeight: theme.typography.fontWeight.regular,
      color: theme.colors.textMuted,
      lineHeight: theme.typography.fontSize.xs * theme.typography.lineHeight.normal,
    } as TextStyle,
    
    // Special text
    price: {
      fontSize: theme.typography.fontSize.xl,
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.price,
    } as TextStyle,
    discount: {
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.discount,
      textDecorationLine: 'line-through',
    } as TextStyle,
    link: {
      fontSize: theme.typography.fontSize.md,
      fontWeight: theme.typography.fontWeight.medium,
      color: theme.colors.primary,
      textDecorationLine: 'underline',
    } as TextStyle,
  });
}

/**
 * Creates common container styles
 */
export function createContainerStyles(theme: Theme) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: theme.colors.background,
    } as ViewStyle,
    container: {
      paddingHorizontal: theme.spacing.md,
    } as ViewStyle,
    section: {
      marginBottom: theme.spacing.xl,
    } as ViewStyle,
    card: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.lg,
      padding: theme.spacing.md,
      ...theme.shadows.md,
    } as ViewStyle,
    divider: {
      height: 1,
      backgroundColor: theme.colors.divider,
      marginVertical: theme.spacing.md,
    } as ViewStyle,
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
    } as ViewStyle,
    spacer: {
      height: theme.spacing.md,
    } as ViewStyle,
  });
}

/**
 * Creates an input field style
 */
export function createInputStyle(theme: Theme, isFocused: boolean = false): TextStyle {
  return {
    ...theme.componentStyles.input,
    borderColor: isFocused ? theme.colors.primary : theme.colors.border,
    backgroundColor: theme.colors.background,
    color: theme.colors.text,
  };
}

/**
 * Creates a card with optional shadow
 */
export function createCardStyle(theme: Theme, shadowLevel: 'sm' | 'md' | 'lg' | 'xl' = 'md'): ViewStyle {
  return {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    ...theme.shadows[shadowLevel],
  };
}

/**
 * Creates spacing utilities
 */
export function createSpacingStyles(theme: Theme) {
  return {
    // Padding
    p: (size: keyof typeof theme.spacing) => ({ padding: theme.spacing[size] }),
    px: (size: keyof typeof theme.spacing) => ({ paddingHorizontal: theme.spacing[size] }),
    py: (size: keyof typeof theme.spacing) => ({ paddingVertical: theme.spacing[size] }),
    pt: (size: keyof typeof theme.spacing) => ({ paddingTop: theme.spacing[size] }),
    pb: (size: keyof typeof theme.spacing) => ({ paddingBottom: theme.spacing[size] }),
    pl: (size: keyof typeof theme.spacing) => ({ paddingLeft: theme.spacing[size] }),
    pr: (size: keyof typeof theme.spacing) => ({ paddingRight: theme.spacing[size] }),
    
    // Margin
    m: (size: keyof typeof theme.spacing) => ({ margin: theme.spacing[size] }),
    mx: (size: keyof typeof theme.spacing) => ({ marginHorizontal: theme.spacing[size] }),
    my: (size: keyof typeof theme.spacing) => ({ marginVertical: theme.spacing[size] }),
    mt: (size: keyof typeof theme.spacing) => ({ marginTop: theme.spacing[size] }),
    mb: (size: keyof typeof theme.spacing) => ({ marginBottom: theme.spacing[size] }),
    ml: (size: keyof typeof theme.spacing) => ({ marginLeft: theme.spacing[size] }),
    mr: (size: keyof typeof theme.spacing) => ({ marginRight: theme.spacing[size] }),
    
    // Gap
    gap: (size: keyof typeof theme.spacing) => ({ gap: theme.spacing[size] }),
  };
}

/**
 * Example usage:
 * 
 * const theme = useTheme();
 * const textStyles = createTextStyles(theme);
 * const containerStyles = createContainerStyles(theme);
 * const spacing = createSpacingStyles(theme);
 * 
 * <View style={[containerStyles.screen, spacing.p('md')]}>
 *   <Text style={textStyles.h1}>Welcome</Text>
 *   <Text style={textStyles.body}>This is body text</Text>
 *   <View style={[containerStyles.card, spacing.mb('lg')]}>
 *     <Text style={textStyles.price}>$49.99</Text>
 *   </View>
 * </View>
 */
