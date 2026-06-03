import React from 'react';
import { 
  TouchableOpacity, 
  StyleSheet, 
  ViewStyle, 
  TextStyle, 
  ActivityIndicator,
  View,
  StyleProp
} from 'react-native';
import { RADIUS, SPACING, SHADOWS } from '../../constants/theme';
import { Typography } from './Typography';
import { LucideProps } from 'lucide-react-native';
import { useTheme } from '../../context/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';

import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring
} from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(TouchableOpacity);

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent' | 'gradient' | 'premium';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.FC<LucideProps>;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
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
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return {
          container: [styles.secondary, { backgroundColor: colors.surface }, disabled && styles.disabled],
          textColor: colors.primary,
          icon: colors.primary,
        };
      case 'accent':
        return {
          container: [styles.primary, { backgroundColor: colors.accent }, disabled && styles.disabled, SHADOWS.medium],
          textColor: '#FFFFFF',
          icon: '#FFFFFF',
        };
      case 'gradient':
        return {
          container: [styles.primary, { backgroundColor: 'transparent' }, disabled && styles.disabled, SHADOWS.medium],
          textColor: '#FFFFFF',
          icon: '#FFFFFF',
        };
      case 'premium':
        return {
          container: [styles.primary, { backgroundColor: 'transparent' }, disabled && styles.disabled, SHADOWS.premium],
          textColor: '#FFFFFF',
          icon: '#FFFFFF',
        };
      case 'outline':
        return {
          container: [styles.outline, { borderColor: colors.border }, disabled && styles.disabled],
          textColor: colors.text,
          icon: colors.text,
        };
      case 'ghost':
        return {
          container: [styles.ghost, disabled && styles.disabled],
          textColor: colors.primary,
          icon: colors.primary,
        };
      default:
        return {
          container: [styles.primary, { backgroundColor: colors.primary }, disabled && styles.disabled, SHADOWS.medium],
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

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const onPressIn = () => {
    scale.value = withSpring(0.95, { damping: 12, stiffness: 200 });
    opacity.value = withSpring(0.85);
  };

  const onPressOut = () => {
    scale.value = withSpring(1, { damping: 12, stiffness: 200 });
    opacity.value = withSpring(1);
  };

  const content = (
    <View style={styles.content}>
      {loading ? (
        <ActivityIndicator color={vStyles.icon} size="small" />
      ) : (
        <>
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
        </>
      )}
    </View>
  );

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      disabled={disabled || loading}
      style={[
        styles.base,
        vStyles.container,
        sStyles.container,
        animatedStyle,
        style,
      ]}
      activeOpacity={0.9}
    >
      {(variant === 'gradient' || variant === 'premium') ? (
        <LinearGradient
          colors={variant === 'premium' ? colors.gradients.premium : colors.gradients.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[StyleSheet.absoluteFill, styles.gradient]}
        >
          {content}
        </LinearGradient>
      ) : content}
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: RADIUS.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  gradient: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center', 
  },
  primary: {
    borderWidth: 0,
  },
  secondary: {
    borderWidth: 0,
  },
  outline: {
    borderWidth: 1.5,
    backgroundColor: 'transparent',
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  disabled: {
    opacity: 0.5,
  },
  smContainer: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    height: 36,
  },
  mdContainer: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    height: 48,
  },
  lgContainer: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    height: 56,
  },
  leftIcon: {
    marginRight: SPACING.xs,
  },
  rightIcon: {
    marginLeft: SPACING.xs,
  },
});
