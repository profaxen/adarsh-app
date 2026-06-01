import React from 'react';
import { View, StyleSheet, ViewStyle, Pressable, StyleProp } from 'react-native';
import { RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { useTheme } from '../../context/ThemeContext';

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  variant?: 'elevated' | 'outlined' | 'flat';
  padding?: keyof typeof SPACING | 'none';
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  onPress,
  variant = 'elevated',
  padding = 'md',
}) => {
  const { colors } = useTheme();
  const Container = onPress ? Pressable : View;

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
    <Container
      onPress={onPress}
      style={[
        styles.base,
        { backgroundColor: colors.card },
        getVariantStyle(),
        { padding: getPadding() },
        style,
      ]}
    >
      {children}
    </Container>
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
