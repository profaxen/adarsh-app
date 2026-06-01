import React from 'react';
import { 
  View, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity,
  Switch,
  Linking,
  Share,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  ChevronLeft, 
  Moon, 
  Palette, 
  Zap, 
  Type, 
  Info,
  ChevronRight,
  Share2
} from 'lucide-react-native';
import { SPACING, RADIUS, SHADOWS } from '../constants/theme';
import { Typography } from '../components/common/Typography';
import { Card } from '../components/common/Card';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../data/data';

export const SettingsScreen = ({ navigation }: any) => {
  const { isDark, toggleTheme, colors, animationsEnabled, setAnimationsEnabled } = useTheme();

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out ${PROFILE.name}'s portfolio app! Built with React Native and AI.`,
        url: 'https://github.com/profaxen',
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
      onPress: () => Alert.alert('Premium Feature', 'Custom accent colors are coming soon!')
    },
    { 
      icon: Type, 
      label: 'Font Size', 
      value: 'Medium', 
      type: 'link',
      onPress: () => Alert.alert('Premium Feature', 'Font size customization is coming soon!')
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

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
          onPress={() => navigation.goBack()}
        >
          <ChevronLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <Typography variant="h2" color={colors.text}>Settings</Typography>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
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
              trackColor={{ false: colors.divider, true: colors.primaryLight }}
              thumbColor={isDark ? colors.primary : '#FFFFFF'}
            />
          </View>
          
          <View style={[styles.divider, { backgroundColor: colors.divider }]} />
          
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
              trackColor={{ false: colors.divider, true: colors.primaryLight }}
              thumbColor={animationsEnabled ? colors.primary : '#FFFFFF'}
            />
          </View>
        </Card>

        <Typography variant="label" color={colors.textSecondary} style={styles.sectionLabel}>
          Customization
        </Typography>

        <Card style={{ backgroundColor: colors.card }} padding="none">
          {settingItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <React.Fragment key={idx}>
                <TouchableOpacity style={styles.settingItem} onPress={item.onPress}>
                  <View style={styles.settingLeft}>
                    <View style={[styles.settingIcon, { backgroundColor: colors.primary + '10' }]}>
                      <Icon size={20} color={colors.primary} />
                    </View>
                    <Typography variant="bodyBold" color={colors.text}>{item.label}</Typography>
                  </View>
                  <View style={styles.settingRight}>
                    {item.value && (
                      <Typography variant="body" color={colors.textMuted} style={styles.settingValue}>
                        {item.value}
                      </Typography>
                    )}
                    {item.type === 'link' && <ChevronRight size={18} color={colors.textMuted} />}
                  </View>
                </TouchableOpacity>
                {idx !== settingItems.length - 1 && <View style={[styles.divider, { backgroundColor: colors.divider }]} />}
              </React.Fragment>
            );
          })}
        </Card>

        <View style={styles.footer}>
          <Typography variant="caption" color={colors.textMuted} align="center">
            Designed & Developed by {PROFILE.name}
          </Typography>
          <Typography variant="caption" color={colors.textMuted} align="center">
            © 2024 All Rights Reserved
          </Typography>
        </View>
        
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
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
  footer: {
    marginTop: SPACING.xxl,
    gap: 4,
  },
});
