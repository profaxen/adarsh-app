import React from 'react';
import { 
  View, 
  StyleSheet, 
  TouchableOpacity,
  Switch,
  Share,
  Alert,
  Platform
} from 'react-native';
import { 
  ChevronLeft, 
  Moon, 
  Palette, 
  Type, 
  Info,
  ChevronRight,
  Share2,
  Zap
} from 'lucide-react-native';
import { SPACING, RADIUS } from '../constants/theme';
import { Typography } from '../components/common/Typography';
import { Card } from '../components/common/Card';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../data/data';

import { ScreenWrapper } from '../components/common/ScreenWrapper';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';

export const SettingsScreen = ({ navigation }: any) => {
  const { isDark, toggleTheme, colors, animationsEnabled, setAnimationsEnabled } = useTheme();

  const handleComingSoon = (feature: string) => {
    Alert.alert(
      '✨ Premium Feature',
      `${feature} is part of our upcoming "Pro Pack". Stay tuned for the next update!`,
      [{ text: 'Cool!', style: 'default' }]
    );
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out ${PROFILE.name}'s professional portfolio! Contact: ${PROFILE.email}`,
      });
    } catch (error) {
      Alert.alert('Error', 'Could not share the app.');
    }
  };

  const settingItems = [
    { 
      icon: Palette, 
      label: 'Accent Color', 
      value: 'Indigo', 
      type: 'link',
      onPress: () => handleComingSoon('Custom accent colors')
    },
    { 
      icon: Type, 
      label: 'Font Size', 
      value: 'Medium', 
      type: 'link',
      onPress: () => handleComingSoon('Font size customization')
    },
    { 
      icon: Share2, 
      label: 'Share Portfolio', 
      type: 'link',
      onPress: handleShare
    },
    { 
      icon: Info, 
      label: 'About App', 
      value: 'v1.0.0', 
      type: 'text',
      onPress: () => Alert.alert('About', `Developed with ❤️ by ${PROFILE.name}`)
    },
  ];

  const header = (
    <View style={styles.header}>
      <TouchableOpacity 
        style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
        onPress={() => navigation.canGoBack() ? navigation.goBack() : navigation.navigate('Home')}
      >
        <ChevronLeft size={24} color={colors.text} />
      </TouchableOpacity>
      <Typography variant="h2" color={colors.text}>Settings</Typography>
      <View style={{ width: 40 }} />
    </View>
  );

  return (
    <ScreenWrapper header={header} contentContainerStyle={styles.scrollContent}>
      <Animated.View entering={FadeInDown.delay(200).duration(600)}>
        <Typography variant="label" color={colors.textSecondary} style={styles.sectionLabel}>
          Appearance
        </Typography>
        
        <Card style={{ backgroundColor: colors.card }} padding="none">
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIcon, { backgroundColor: '#3B82F615' }]}>
                <Moon size={20} color="#3B82F6" />
              </View>
              <Typography variant="bodyBold" color={colors.text}>Dark Mode</Typography>
            </View>
            <Switch 
              value={isDark} 
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={Platform.OS === 'android' ? '#FFFFFF' : undefined}
            />
          </View>
          
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIcon, { backgroundColor: '#8B5CF615' }]}>
                <Zap size={20} color="#8B5CF6" />
              </View>
              <Typography variant="bodyBold" color={colors.text}>Animations</Typography>
            </View>
            <Switch 
              value={animationsEnabled} 
              onValueChange={setAnimationsEnabled}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={Platform.OS === 'android' ? '#FFFFFF' : undefined}
            />
          </View>
        </Card>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(400).duration(600)}>
        <Typography variant="label" color={colors.textSecondary} style={[styles.sectionLabel, { marginTop: SPACING.xl }]}>
          Customization
        </Typography>
        
        <Card style={{ backgroundColor: colors.card }} padding="none">
          {settingItems.map((item, index) => (
            <React.Fragment key={item.label}>
              <TouchableOpacity 
                style={styles.settingItem}
                onPress={item.onPress}
                activeOpacity={0.7}
              >
                <View style={styles.settingLeft}>
                  <View style={[styles.settingIcon, { backgroundColor: colors.primary + '15' }]}>
                    <item.icon size={20} color={colors.primary} />
                  </View>
                  <Typography variant="bodyBold" color={colors.text}>{item.label}</Typography>
                </View>
                <View style={styles.settingRight}>
                  {item.value && (
                    <Typography variant="body" color={colors.textSecondary} style={{ marginRight: 8 }}>
                      {item.value}
                    </Typography>
                  )}
                  {item.type === 'link' && (
                    <ChevronRight size={18} color={colors.textMuted} />
                  )}
                </View>
              </TouchableOpacity>
              {index < settingItems.length - 1 && (
                <View style={[styles.divider, { backgroundColor: colors.border }]} />
              )}
            </React.Fragment>
          ))}
        </Card>
      </Animated.View>

      <Animated.View 
        entering={FadeIn.delay(800).duration(1000)}
        style={styles.footerInfo}
      >
        <Typography variant="caption" color={colors.textMuted} align="center">
          Portfolio App Version 1.0.0
        </Typography>
        <Typography variant="caption" color={colors.textMuted} align="center" style={{ marginTop: 4 }}>
          Created by Adarsh
        </Typography>
      </Animated.View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
  },
  sectionLabel: {
    marginTop: SPACING.xl,
    marginBottom: SPACING.sm,
    marginLeft: SPACING.xs,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.md,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  settingValue: {
    marginRight: 4,
  },
  divider: {
    height: 1,
    marginHorizontal: SPACING.md,
  },
  footerInfo: {
    marginTop: SPACING.xxl,
    gap: 4,
    paddingBottom: SPACING.xl,
  },
});
