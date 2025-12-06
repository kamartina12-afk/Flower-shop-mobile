import { useTheme } from '@/hooks/use-theme';
import React from 'react';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    type TextStyle,
    type TouchableOpacityProps,
    type ViewStyle,
} from 'react-native';

// Primary Button Component
export function PrimaryButton({ 
  children, 
  onPress, 
  disabled,
  size = 'medium',
  ...props 
}: TouchableOpacityProps & { 
  children: React.ReactNode;
  size?: 'small' | 'medium' | 'large';
}) {
  const theme = useTheme();
  
  const buttonStyle: ViewStyle = {
    ...(size === 'small' ? theme.componentStyles.buttonSmall : 
        size === 'large' ? theme.componentStyles.buttonLarge : 
        theme.componentStyles.button),
    backgroundColor: disabled ? theme.colors.border : theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.shadows.md,
  };

  const textStyle: TextStyle = {
    color: '#FFFFFF',
    fontSize: theme.typography.fontSize.md,
    fontWeight: theme.typography.fontWeight.semibold,
  };

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      {...props}
    >
      <Text style={textStyle}>{children}</Text>
    </TouchableOpacity>
  );
}

// Secondary Button Component
export function SecondaryButton({ 
  children, 
  onPress, 
  disabled,
  size = 'medium',
  ...props 
}: TouchableOpacityProps & { 
  children: React.ReactNode;
  size?: 'small' | 'medium' | 'large';
}) {
  const theme = useTheme();
  
  const buttonStyle: ViewStyle = {
    ...(size === 'small' ? theme.componentStyles.buttonSmall : 
        size === 'large' ? theme.componentStyles.buttonLarge : 
        theme.componentStyles.button),
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: disabled ? theme.colors.border : theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  };

  const textStyle: TextStyle = {
    color: disabled ? theme.colors.textMuted : theme.colors.primary,
    fontSize: theme.typography.fontSize.md,
    fontWeight: theme.typography.fontWeight.semibold,
  };

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      {...props}
    >
      <Text style={textStyle}>{children}</Text>
    </TouchableOpacity>
  );
}

// Product Card Component
export function ProductCard({ 
  title,
  price,
  discount,
  imageUrl,
  onPress,
}: {
  title: string;
  price: string;
  discount?: string;
  imageUrl?: string;
  onPress?: () => void;
}) {
  const theme = useTheme();

  const styles = StyleSheet.create({
    card: {
      ...theme.componentStyles.card,
      backgroundColor: theme.colors.card,
      ...theme.shadows.md,
      marginBottom: theme.spacing.md,
    },
    imagePlaceholder: {
      height: 200,
      backgroundColor: theme.colors.backgroundSecondary,
      borderRadius: theme.borderRadius.md,
      marginBottom: theme.spacing.sm,
      justifyContent: 'center',
      alignItems: 'center',
    },
    title: {
      fontSize: theme.typography.fontSize.lg,
      fontWeight: theme.typography.fontWeight.semibold,
      color: theme.colors.text,
      marginBottom: theme.spacing.xs,
    },
    priceContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
    price: {
      fontSize: theme.typography.fontSize.xl,
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.price,
    },
    discount: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.discount,
      textDecorationLine: 'line-through',
    },
  });

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.imagePlaceholder}>
        <Text style={{ color: theme.colors.textMuted }}>🌸 Image</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.priceContainer}>
        <Text style={styles.price}>{price}</Text>
        {discount && <Text style={styles.discount}>{discount}</Text>}
      </View>
    </TouchableOpacity>
  );
}

// Section Header Component
export function SectionHeader({ 
  title, 
  action,
  onActionPress,
}: { 
  title: string;
  action?: string;
  onActionPress?: () => void;
}) {
  const theme = useTheme();

  const styles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
    },
    title: {
      fontSize: theme.typography.fontSize.xl,
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.text,
    },
    action: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: theme.typography.fontWeight.medium,
      color: theme.colors.primary,
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {action && (
        <TouchableOpacity onPress={onActionPress}>
          <Text style={styles.action}>{action}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// Badge Component
export function Badge({ 
  label,
  variant = 'primary',
}: { 
  label: string;
  variant?: 'primary' | 'success' | 'warning' | 'error';
}) {
  const theme = useTheme();

  const getBackgroundColor = () => {
    switch (variant) {
      case 'success': return theme.colors.success;
      case 'warning': return theme.colors.warning;
      case 'error': return theme.colors.error;
      default: return theme.colors.badge;
    }
  };

  const styles = StyleSheet.create({
    badge: {
      backgroundColor: getBackgroundColor(),
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing.xs,
      borderRadius: theme.borderRadius.full,
      alignSelf: 'flex-start',
    },
    text: {
      color: '#FFFFFF',
      fontSize: theme.typography.fontSize.xs,
      fontWeight: theme.typography.fontWeight.semibold,
      textTransform: 'uppercase',
    },
  });

  return (
    <View style={styles.badge}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}
