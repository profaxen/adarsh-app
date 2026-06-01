import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { RADIUS, SPACING } from '../../constants/theme';
import { Typography } from './Typography';
import { LucideProps } from 'lucide-react-native';
import { useTheme } from '../../context/ThemeContext';

interface ChipProps {
  label: string;
  icon?: React.FC<LucideProps>;
  variant?: 'primary' | 'secondary' | 'outline';
  style?: ViewStyle;
}

export const Chip: React.FC<ChipProps> = ({
  label,
  icon: Icon,
  variant = 'secondary',
  style,
}) => {
  const { colors } = useTheme();

  const getStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          container: [styles.primary, { backgroundColor: colors.primary }],
          text: '#FFFFFF',
          icon: '#FFFFFF',
        };
      case 'outline':
        return {
          container: [styles.outline, { borderColor: colors.primary }],
          text: colors.primary,
          icon: colors.primary,
        };
      default:
        return {
          container: [styles.secondary, { backgroundColor: colors.primaryLight + '15' }],
          text: colors.primary,
          icon: colors.primary,
        };
    }
  };

  const vStyles = getStyles();

  return (
    <View style={[styles.base, vStyles.container, style]}>
      {Icon && <Icon size={14} color={vStyles.icon} style={styles.icon} />}
      <Typography variant="caption" color={vStyles.text} style={styles.label}>
        {label}
      </Typography>
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: RADIUS.full,
    marginRight: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  primary: {
  },
  secondary: {
  },
  outline: {
    borderWidth: 1,
  },
  icon: {
    marginRight: 4,
  },
  label: {
    fontWeight: '600',
  },
});
