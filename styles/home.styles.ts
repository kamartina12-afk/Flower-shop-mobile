/**
 * Styles for Home Screen
 * Separated stylesheet using theme
 */

import type { Theme } from '@/hooks/use-theme';
import { StyleSheet } from 'react-native';

export const createHomeStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    header: {
      paddingTop: theme.spacing.xxxl,
      paddingHorizontal: theme.spacing.md,
      paddingBottom: theme.spacing.lg,
      backgroundColor: theme.colors.primary,
    },
    headerContent: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    headerLeft: {
      flex: 1,
    },
    headerText: {
      fontSize: theme.typography.fontSize.xxl,
      fontWeight: theme.typography.fontWeight.bold,
      color: '#FFFFFF',
      marginBottom: theme.spacing.xs,
    },
    headerSubtext: {
      fontSize: theme.typography.fontSize.md,
      color: '#FFFFFF',
      opacity: 0.9,
    },
    userIconButton: {
      width: 48,
      height: 48,
      borderRadius: theme.borderRadius.full,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      justifyContent: 'center',
      alignItems: 'center',
      marginLeft: theme.spacing.md,
    },
    userIcon: {
      fontSize: 24,
      color: '#FFFFFF',
    },
    content: {
      padding: theme.spacing.md,
    },
    section: {
      marginBottom: theme.spacing.xl,
    },
    buttonContainer: {
      gap: theme.spacing.md,
      marginTop: theme.spacing.md,
    },
    grid: {
      gap: theme.spacing.md,
    },
    badgeContainer: {
      flexDirection: 'row',
      gap: theme.spacing.sm,
      flexWrap: 'wrap',
      marginTop: theme.spacing.md,
    },
    infoCard: {
      ...theme.componentStyles.card,
      backgroundColor: theme.colors.backgroundSecondary,
      borderRadius: theme.borderRadius.lg,
      padding: theme.spacing.lg,
      marginTop: theme.spacing.md,
    },
    infoText: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.textSecondary,
      lineHeight:
        theme.typography.fontSize.sm * theme.typography.lineHeight.relaxed,
    },
  });
