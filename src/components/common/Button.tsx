import React from 'react';
import { 
  TouchableOpacity, 
  StyleSheet, 
  ViewStyle, 
  TextStyle, 
  ActivityIndicator,
  View
} from 'react-native';
import { RADIUS, SPACING } from '../../constants/theme';
import { Typography } from './Typography';
import { LucideProps } from 'lucide-react-native';
import { useTheme } from '../../context/ThemeContext';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.FC<LucideProps>;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  style,
}) => {
  const { colors } = useTheme();

  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return {
          container: [styles.secondary, { backgroundColor: colors.surface }, disabled && styles.disabled],
          textColor: colors.primary,
          icon: colors.primary,
        };
      case 'outline':
        return {
          container: [styles.outline, { borderColor: colors.primary }, disabled && styles.disabled],
          textColor: colors.primary,
          icon: colors.primary,
        };
      case 'ghost':
        return {
          container: [styles.ghost, disabled && styles.disabled],
          textColor: colors.primary,
          icon: colors.primary,
        };
      default:
        return {
          container: [styles.primary, { backgroundColor: colors.primary }, disabled && styles.disabled],
          textColor: '#FFFFFF',
          icon: '#FFFFFF',
        };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return {
          container: styles.smContainer,
          text: 'caption' as const,
          iconSize: 16,
        };
      case 'lg':
        return {
          container: styles.lgContainer,
          text: 'subtitle' as const,
          iconSize: 24,
        };
      default:
        return {
          container: styles.mdContainer,
          text: 'bodyBold' as const,
          iconSize: 20,
        };
    }
  };

  const vStyles = getVariantStyles();
  const sStyles = getSizeStyles();

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.base,
        vStyles.container,
        sStyles.container,
        style,
      ]}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={vStyles.icon} size="small" />
      ) : (
        <View style={styles.content}>
          {Icon && iconPosition === 'left' && (
            <Icon 
              size={sStyles.iconSize} 
              color={vStyles.icon} 
              style={styles.leftIcon} 
            />
          )}
          <Typography
            variant={sStyles.text}
            color={vStyles.textColor}
          >
            {title}
          </Typography>
          {Icon && iconPosition === 'right' && (
            <Icon 
              size={sStyles.iconSize} 
              color={vStyles.icon} 
              style={styles.rightIcon} 
            />
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  primary: {
  },
  secondary: {
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  disabled: {
    opacity: 0.5,
  },
  smContainer: {
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
  },
  mdContainer: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
  },
  lgContainer: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
  },
  leftIcon: {
    marginRight: SPACING.xs,
  },
  rightIcon: {
    marginLeft: SPACING.xs,
  },
});
