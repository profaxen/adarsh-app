import React, { ReactNode } from 'react';
import { StyleSheet, ViewStyle, Pressable, StyleProp, View } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withTiming,
  withDelay
} from 'react-native-reanimated';
import { RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { useTheme } from '../../context/ThemeContext';

import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';

interface CardProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  variant?: 'elevated' | 'outlined' | 'flat' | 'glass' | 'premium' | 'gradient';
  padding?: keyof typeof SPACING | 'none';
  animate?: boolean;
  delay?: number;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const Card: React.FC<CardProps> = ({
  children,
  style,
  onPress,
  variant = 'elevated',
  padding = 'md',
  animate = true,
  delay = 0,
}) => {
  const { colors, isDark, animationsEnabled } = useTheme();
  const scale = useSharedValue(1);
  const opacity = useSharedValue((animate && animationsEnabled) ? 0 : 1);
  const translateY = useSharedValue((animate && animationsEnabled) ? 20 : 0);

  React.useEffect(() => {
    if (animate && animationsEnabled) {
      opacity.value = 0;
      translateY.value = 20;
      opacity.value = withDelay(delay, withTiming(1, { duration: 800 }));
      translateY.value = withDelay(delay, withSpring(0, { damping: 15, stiffness: 90 }));
    } else {
      opacity.value = 1;
      translateY.value = 0;
    }
  }, [animate, animationsEnabled, delay]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
  }));

  const onPressIn = () => {
    scale.value = withSpring(0.98, { damping: 10, stiffness: 300 });
  };

  const onPressOut = () => {
    scale.value = withSpring(1, { damping: 10, stiffness: 300 });
  };

  const getVariantStyle = () => {
    switch (variant) {
      case 'outlined':
        return [styles.outlined, { borderColor: colors.border }];
      case 'flat':
        return [styles.flat, { backgroundColor: colors.surface }];
      case 'glass':
        return [styles.glass, { 
          borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)',
          backgroundColor: isDark ? 'rgba(30, 41, 59, 0.4)' : 'rgba(255, 255, 255, 0.5)'
        }];
      case 'premium':
        return [styles.premium, { backgroundColor: colors.card }, SHADOWS.premium];
      case 'gradient':
        return [styles.gradient, SHADOWS.medium];
      default:
        return [styles.elevated, { backgroundColor: colors.card }, SHADOWS.soft];
    }
  };

  const getPadding = () => {
    if (padding === 'none') return 0;
    return SPACING[padding];
  };

  const renderContent = () => (
    <View style={[{ padding: getPadding() }, styles.contentContainer]}>
      {children}
    </View>
  );

  const Container = animate ? AnimatedPressable : Pressable;

  return (
    <Container
      onPress={onPress}
      onPressIn={onPress ? onPressIn : undefined}
      onPressOut={onPress ? onPressOut : undefined}
      style={[
        styles.base,
        getVariantStyle(),
        animate ? animatedStyle : undefined,
        style,
      ] as any}
    >
      {variant === 'glass' && (
        <BlurView 
          intensity={isDark ? 30 : 50} 
          tint={isDark ? 'dark' : 'light'}
          style={StyleSheet.absoluteFill}
        />
      )}
      {variant === 'gradient' && (
        <LinearGradient
          colors={colors.gradients.surface}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      )}
      {renderContent()}
    </Container>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
  },
  elevated: {},
  outlined: {
    borderWidth: 1,
  },
  flat: {},
  glass: {
    borderWidth: 1,
    backgroundColor: 'transparent',
  },
  premium: {},
  gradient: {},
  contentContainer: {
    flex: 1,
  },
});
