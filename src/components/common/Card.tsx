import React, { ReactNode } from 'react';
import { StyleSheet, ViewStyle, Pressable, StyleProp } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withTiming,
  withDelay
} from 'react-native-reanimated';
import { RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { useTheme } from '../../context/ThemeContext';

interface CardProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  variant?: 'elevated' | 'outlined' | 'flat';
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
  const { colors } = useTheme();
  const scale = useSharedValue(1);
  const opacity = useSharedValue(animate ? 0 : 1);
  const translateY = useSharedValue(animate ? 20 : 0);

  React.useEffect(() => {
    if (animate) {
      opacity.value = withDelay(delay, withTiming(1, { duration: 600 }));
      translateY.value = withDelay(delay, withSpring(0, { damping: 12 }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
  }));

  const onPressIn = () => {
    scale.value = withSpring(0.97);
  };

  const onPressOut = () => {
    scale.value = withSpring(1);
  };

  const getVariantStyle = () => {
    switch (variant) {
      case 'outlined':
        return [styles.outlined, { borderColor: colors.border }];
      case 'flat':
        return [styles.flat, { backgroundColor: colors.surface }];
      default:
        return styles.elevated;
    }
  };

  const getPadding = () => {
    if (padding === 'none') return 0;
    return SPACING[padding];
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={onPress ? onPressIn : undefined}
      onPressOut={onPress ? onPressOut : undefined}
      style={[
        styles.base,
        { backgroundColor: colors.card },
        getVariantStyle(),
        { padding: getPadding() },
        animatedStyle,
        style,
      ]}
    >
      {children}
    </AnimatedPressable>
  );
};




const styles = StyleSheet.create({
  base: {
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
  },
  elevated: {
    ...SHADOWS.soft,
  },
  outlined: {
    borderWidth: 1,
  },
  flat: {
  },
});
