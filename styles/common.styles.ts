/**
 * Common/Shared Styles
 * Reusable style patterns used across the Flower Shop app
 */

import type { Theme } from '@/hooks/use-theme';
import { StyleSheet } from 'react-native';

// Common text styles
export const createTextStyles = (theme: Theme) =>
  StyleSheet.create({
    h1: {
      fontSize: theme.typography.fontSize.display,
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.text,
    },
    h2: {
      fontSize: theme.typography.fontSize.xxxl,
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.text,
    },
    h3: {
      fontSize: theme.typography.fontSize.xxl,
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.text,
    },
    h4: {
      fontSize: theme.typography.fontSize.xl,
      fontWeight: theme.typography.fontWeight.semibold,
      color: theme.colors.text,
    },
    body: {
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.text,
      lineHeight: theme.typography.fontSize.md * theme.typography.lineHeight.relaxed,
    },
    bodySecondary: {
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.textSecondary,
      lineHeight: theme.typography.fontSize.md * theme.typography.lineHeight.relaxed,
    },
    small: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.textSecondary,
    },
    caption: {
      fontSize: theme.typography.fontSize.xs,
      color: theme.colors.textMuted,
    },
    price: {
      fontSize: theme.typography.fontSize.xl,
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.price,
    },
    priceSmall: {
      fontSize: theme.typography.fontSize.md,
      fontWeight: theme.typography.fontWeight.semibold,
      color: theme.colors.price,
    },
    discount: {
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.discount,
      textDecorationLine: 'line-through',
    },
  });

// Common container styles
export const createContainerStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    container: {
      flex: 1,
      paddingHorizontal: theme.spacing.md,
    },
    section: {
      marginBottom: theme.spacing.xl,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
    rowSpaceBetween: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    centered: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });

// Common card styles
export const createCardStyles = (theme: Theme) =>
  StyleSheet.create({
    default: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.lg,
      padding: theme.spacing.md,
      ...theme.shadows.md,
    },
    elevated: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.lg,
      padding: theme.spacing.md,
      ...theme.shadows.lg,
    },
    flat: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.lg,
      padding: theme.spacing.md,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    secondary: {
      backgroundColor: theme.colors.backgroundSecondary,
      borderRadius: theme.borderRadius.lg,
      padding: theme.spacing.md,
    },
  });

// Common button styles
export const createButtonStyles = (theme: Theme) =>
  StyleSheet.create({
    primary: {
      ...theme.componentStyles.button,
      backgroundColor: theme.colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    secondary: {
      ...theme.componentStyles.button,
      backgroundColor: 'transparent',
      borderWidth: 2,
      borderColor: theme.colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    success: {
      ...theme.componentStyles.button,
      backgroundColor: theme.colors.success,
      justifyContent: 'center',
      alignItems: 'center',
    },
    buttonText: {
      color: '#FFFFFF',
      fontSize: theme.typography.fontSize.md,
      fontWeight: theme.typography.fontWeight.semibold,
    },
    buttonTextSecondary: {
      color: theme.colors.primary,
      fontSize: theme.typography.fontSize.md,
      fontWeight: theme.typography.fontWeight.semibold,
    },
  });

// Common input styles
export const createInputStyles = (theme: Theme) =>
  StyleSheet.create({
    default: {
      ...theme.componentStyles.input,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.background,
      color: theme.colors.text,
    },
    focused: {
      ...theme.componentStyles.input,
      borderColor: theme.colors.primary,
      backgroundColor: theme.colors.background,
      color: theme.colors.text,
      borderWidth: 2,
    },
    error: {
      ...theme.componentStyles.input,
      borderColor: theme.colors.error,
      backgroundColor: theme.colors.background,
      color: theme.colors.text,
    },
  });

// Common dividers and spacers
export const createUtilityStyles = (theme: Theme) =>
  StyleSheet.create({
    divider: {
      height: 1,
      backgroundColor: theme.colors.divider,
      marginVertical: theme.spacing.md,
    },
    dividerThick: {
      height: 2,
      backgroundColor: theme.colors.border,
      marginVertical: theme.spacing.md,
    },
    spacerSmall: {
      height: theme.spacing.sm,
    },
    spacerMedium: {
      height: theme.spacing.md,
    },
    spacerLarge: {
      height: theme.spacing.lg,
    },
  });
