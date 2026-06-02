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

import { LinearGradient } from 'expo-linear-gradient';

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
        message: `Check out Adarsh's professional portfolio! Contact: ${PROFILE.email}`,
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
      label: 'Share App', 
      type: 'link',
      onPress: handleShare
    },
    { 
      icon: Info, 
      label: 'About Version', 
      value: 'v1.0.0', 
      type: 'text',
      onPress: () => Alert.alert('About', `Developed & Engineered by Adarsh. A production-grade portfolio experience.`)
    },
  ];

  const header = (
    <View style={styles.headerContainer}>
      <Animated.View entering={FadeIn.duration(600)} style={styles.header}>
        <TouchableOpacity 
          style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
          onPress={() => navigation.canGoBack() ? navigation.goBack() : navigation.navigate('Home')}
        >
          <ChevronLeft size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Typography variant="h3" color={colors.text}>Settings</Typography>
          <Typography variant="caption" color={colors.textMuted}>App preferences</Typography>
        </View>
        <View style={{ width: 40 }} />
      </Animated.View>
    </View>
  );

  return (
    <ScreenWrapper header={header} contentContainerStyle={styles.scrollContent}>
      <Animated.View entering={FadeInDown.delay(200).springify()}>
        <Typography variant="label" color={colors.primary} style={styles.sectionLabel}>
          APPEARANCE
        </Typography>
        
        <Card variant="premium" padding="none" style={styles.settingsCard}>
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <LinearGradient
                colors={['#3B82F620', '#3B82F605']}
                style={styles.settingIcon}
              >
                <Moon size={18} color="#3B82F6" />
              </LinearGradient>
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
              <LinearGradient
                colors={['#8B5CF620', '#8B5CF605']}
                style={styles.settingIcon}
              >
                <Zap size={18} color="#8B5CF6" />
              </LinearGradient>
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

      <Animated.View entering={FadeInDown.delay(400).springify()}>
        <Typography variant="label" color={colors.primary} style={[styles.sectionLabel, { marginTop: SPACING.xl }]}>
          CUSTOMIZATION
        </Typography>
        
        <Card variant="premium" padding="none" style={styles.settingsCard}>
          {settingItems.map((item, index) => (
            <React.Fragment key={item.label}>
              <TouchableOpacity 
                style={styles.settingItem}
                onPress={item.onPress}
                activeOpacity={0.7}
              >
                <View style={styles.settingLeft}>
                  <LinearGradient
                    colors={[colors.primary + '20', colors.primary + '05']}
                    style={styles.settingIcon}
                  >
                    <item.icon size={18} color={colors.primary} />
                  </LinearGradient>
                  <Typography variant="bodyBold" color={colors.text}>{item.label}</Typography>
                </View>
                <View style={styles.settingRight}>
                  {item.value && (
                    <Typography variant="body" color={colors.textMuted} style={{ marginRight: 8, fontSize: 13 }}>
                      {item.value}
                    </Typography>
                  )}
                  {item.type === 'link' && (
                    <ChevronRight size={16} color={colors.textMuted} />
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
        <Typography variant="label" color={colors.textMuted} align="center" style={{ fontSize: 10, letterSpacing: 2 }}>
          PRODUCTION READY v1.0.0
        </Typography>
        <Typography variant="caption" color={colors.textMuted} align="center" style={{ marginTop: 8 }}>
          Engineered with precision by Adarsh
        </Typography>
      </Animated.View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    paddingBottom: SPACING.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  headerTitleContainer: {
    alignItems: 'center',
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
    marginBottom: SPACING.sm,
    marginLeft: SPACING.xs,
    fontSize: 10,
    letterSpacing: 1,
  },
  settingsCard: {
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.lg,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  divider: {
    height: 1,
    marginHorizontal: SPACING.lg,
    opacity: 0.5,
  },
  footerInfo: {
    marginTop: SPACING.xxxl,
    paddingBottom: 100,
  },
});
