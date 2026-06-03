import React from 'react';
import { 
  StyleSheet, 
  View, 
  ScrollView, 
  KeyboardAvoidingView, 
  Platform,
  ViewStyle,
  ScrollViewProps
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { SPACING } from '../../constants/theme';

interface ScreenWrapperProps {
  children: React.ReactNode;
  scrollable?: boolean;
  style?: ViewStyle;
  contentContainerStyle?: ViewStyle;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  keyboardAvoiding?: boolean;
  scrollViewProps?: ScrollViewProps;
}

import Animated from 'react-native-reanimated';

export const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
  children,
  scrollable = true,
  style,
  contentContainerStyle,
  header,
  footer,
  keyboardAvoiding = true,
  scrollViewProps
}) => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  // Calculate bottom padding: 
  // 1. If inside a Tab Navigator, the tab bar height is already accounted for if not absolute
  // 2. We add extra padding to ensure the last element is well above the tab bar
  const bottomPadding = Platform.OS === 'ios' ? SPACING.xl : SPACING.lg;

  const content = (
    <View style={styles.contentInner}>
      {children}
      {/* Dynamic spacer to ensure content clears the bottom navigation area */}
      <View style={{ height: bottomPadding + (scrollable ? 80 : 0) }} />
    </View>
  );

  const MainView = scrollable ? (
    <Animated.ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.scrollContent, contentContainerStyle]}
      scrollEventThrottle={16}
      decelerationRate="normal"
      {...scrollViewProps}
    >
      {content}
    </Animated.ScrollView>
  ) : (
    <View style={[styles.flex, contentContainerStyle]}>
      {content}
    </View>
  );

  const Container = keyboardAvoiding ? KeyboardAvoidingView : View;
  const containerProps = keyboardAvoiding 
    ? { behavior: Platform.OS === 'ios' ? 'padding' as const : 'height' as const, style: styles.flex }
    : { style: styles.flex };

  return (
    <SafeAreaView 
      style={[styles.container, { backgroundColor: colors.background }, style]}
      edges={['top', 'left', 'right'] as any} // We handle bottom manually or via navigation
    >
      {header}
      <Container {...(containerProps as any)}>
        {MainView}
      </Container>
      {footer}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  contentInner: {
  }
});
