import React from 'react';
import { Text as RNText, TextStyle, StyleSheet, StyleProp, Platform } from 'react-native';
import { COLORS } from '../../constants/theme';

import { useTheme } from '../../context/ThemeContext';

interface TypographyProps {
  children: React.ReactNode;
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'subtitle' | 'body' | 'bodyBold' | 'caption' | 'label' | 'small';
  color?: string;
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
  align?: 'auto' | 'left' | 'center' | 'right' | 'justify';
  italic?: boolean;
}

export const Typography: React.FC<TypographyProps> = ({
  children,
  variant = 'body',
  color,
  style,
  numberOfLines,
  align = 'auto',
  italic = false,
}) => {
  const { colors } = useTheme();
  const textColor = color || colors.text;

  const getVariantStyle = () => {
    switch (variant) {
      case 'h1':
        return styles.h1;
      case 'h2':
        return styles.h2;
      case 'h3':
        return styles.h3;
      case 'h4':
        return styles.h4;
      case 'subtitle':
        return styles.subtitle;
      case 'bodyBold':
        return styles.bodyBold;
      case 'caption':
        return styles.caption;
      case 'label':
        return styles.label;
      case 'small':
        return styles.small;
      default:
        return styles.body;
    }
  };

  return (
    <RNText
      numberOfLines={numberOfLines}
      style={[
        getVariantStyle(),
        { color: textColor, textAlign: align, fontStyle: italic ? 'italic' : 'normal' },
        style,
      ]}
    >
      {children}
    </RNText>
  );
};

const styles = StyleSheet.create({
  h1: {
    fontSize: 38,
    fontWeight: '900',
    lineHeight: 46,
    letterSpacing: -1.5,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif-medium',
  },
  h2: {
    fontSize: 28,
    fontWeight: '800',
    lineHeight: 36,
    letterSpacing: -1,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif-medium',
  },
  h3: {
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 30,
    letterSpacing: -0.6,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif-medium',
  },
  h4: {
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 24,
    letterSpacing: -0.4,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif-medium',
  },
  subtitle: {
    fontSize: 17,
    fontWeight: '500',
    lineHeight: 26,
    letterSpacing: -0.3,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  body: {
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 23,
    letterSpacing: -0.1,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  bodyBold: {
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 23,
    letterSpacing: -0.1,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif-medium',
  },
  caption: {
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
    letterSpacing: 0,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  small: {
    fontSize: 11,
    fontWeight: '500',
    lineHeight: 15,
    letterSpacing: 0.2,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  label: {
    fontSize: 12,
    fontWeight: '800',
    lineHeight: 16,
    textTransform: 'uppercase',
    letterSpacing: 1.8,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif-condensed',
  },
});
