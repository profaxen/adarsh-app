import React from 'react';
import { 
  View, 
  StyleSheet, 
  TouchableOpacity,
  Dimensions
} from 'react-native';
import { 
  ChevronLeft, 
  Trophy, 
  Award, 
  GraduationCap, 
  Rocket,
  Star,
  Code,
  Layout,
  Briefcase
} from 'lucide-react-native';
import { SPACING, RADIUS, SHADOWS } from '../constants/theme';
import { Typography } from '../components/common/Typography';
import { Card } from '../components/common/Card';
import { ACHIEVEMENTS } from '../data/data';
import { useTheme } from '../context/ThemeContext';
import { ScreenWrapper } from '../components/common/ScreenWrapper';
import Animated, {
  FadeInDown,
  FadeIn,
  ZoomIn
} from 'react-native-reanimated';

const AchievementIcon = React.memo(({ name, color }: { name: string, color: string }) => {
  switch (name) {
    case 'trophy': return <Trophy size={28} color={color} />;
    case 'award': return <Award size={28} color={color} />;
    case 'graduation-cap': return <GraduationCap size={28} color={color} />;
    case 'rocket': return <Rocket size={28} color={color} />;
    case 'code': return <Code size={28} color={color} />;
    case 'layout': return <Layout size={28} color={color} />;
    case 'briefcase': return <Briefcase size={28} color={color} />;
    default: return <Star size={28} color={color} />;
  }
});

import { LinearGradient } from 'expo-linear-gradient';

export const AchievementsScreen = ({ navigation }: any) => {
  const { colors, isDark } = useTheme();

  const header = (
    <View style={styles.headerContainer}>
      <Animated.View entering={FadeIn.duration(600)} style={styles.header}>
        <TouchableOpacity 
          style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
          onPress={() => navigation.canGoBack() ? navigation.canGoBack() : navigation.navigate('Home')}
        >
          <ChevronLeft size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Typography variant="h3" color={colors.text}>Achievements</Typography>
          <Typography variant="caption" color={colors.textMuted}>Professional milestones</Typography>
        </View>
        <View style={{ width: 40 }} />
      </Animated.View>
    </View>
  );

  return (
    <ScreenWrapper header={header} contentContainerStyle={styles.scrollContent}>
      {/* Summary Stats */}
      <Animated.View 
        entering={FadeInDown.delay(200).duration(600)} 
        style={styles.statsRow}
      >
        <Card variant="premium" style={styles.summaryCard} padding="md">
          <Typography variant="h2" color={colors.primary}>10+</Typography>
          <Typography variant="label" color={colors.textMuted} style={{ fontSize: 9 }}>AI SOLUTIONS</Typography>
        </Card>
        <Card variant="premium" style={styles.summaryCard} padding="md">
          <Typography variant="h2" color={colors.accent}>15+</Typography>
          <Typography variant="label" color={colors.textMuted} style={{ fontSize: 9 }}>PROJECTS BUILT</Typography>
        </Card>
      </Animated.View>

      {/* Achievements List */}
      <View style={styles.listContainer}>
        {ACHIEVEMENTS.map((item, idx) => (
          <Animated.View 
            key={idx} 
            entering={FadeInDown.delay(300 + (idx * 150)).springify()}
          >
            <Card variant="premium" style={styles.achievementCard} padding="lg">
              <View style={styles.achievementContent}>
                <Animated.View 
                  entering={ZoomIn.delay(500 + (idx * 150)).duration(500)}
                >
                  <LinearGradient
                    colors={[colors.primary + '20', colors.primary + '05']}
                    style={styles.iconContainer}
                  >
                    <AchievementIcon name={item.icon} color={colors.primary} />
                  </LinearGradient>
                </Animated.View>
                <View style={styles.achievementInfo}>
                  <Typography variant="h4" color={colors.text}>{item.title}</Typography>
                  <Typography variant="caption" color={colors.textSecondary} style={styles.itemDesc}>
                    {item.description}
                  </Typography>
                </View>
              </View>
            </Card>
          </Animated.View>
        ))}
      </View>
      
      <View style={{ height: 100 }} />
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
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  summaryCard: {
    flex: 1,
    alignItems: 'center',
  },
  listContainer: {
    gap: SPACING.lg,
  },
  achievementCard: {
    width: '100%',
  },
  achievementContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  achievementInfo: {
    flex: 1,
  },
  itemDesc: {
    marginTop: 6,
    lineHeight: 20,
  },
});
