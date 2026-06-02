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
    case 'trophy': return <Trophy size={32} color={color} />;
    case 'award': return <Award size={32} color={color} />;
    case 'graduation-cap': return <GraduationCap size={32} color={color} />;
    case 'rocket': return <Rocket size={32} color={color} />;
    case 'code': return <Code size={32} color={color} />;
    case 'layout': return <Layout size={32} color={color} />;
    case 'briefcase': return <Briefcase size={32} color={color} />;
    default: return <Star size={32} color={color} />;
  }
});

export const AchievementsScreen = ({ navigation }: any) => {
  const { colors } = useTheme();

  const header = (
    <Animated.View entering={FadeIn.duration(600)} style={styles.header}>
      <TouchableOpacity 
        style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
        onPress={() => navigation.canGoBack() ? navigation.goBack() : navigation.navigate('Home')}
      >
        <ChevronLeft size={24} color={colors.text} />
      </TouchableOpacity>
      <Typography variant="h2" color={colors.text}>Achievements</Typography>
      <View style={{ width: 40 }} />
    </Animated.View>
  );

  return (
    <ScreenWrapper header={header} contentContainerStyle={styles.scrollContent}>
      {/* Summary Stats */}
      <Animated.View 
        entering={FadeInDown.delay(200).duration(600)} 
        style={styles.statsRow}
      >
        <Card style={[styles.summaryCard, { backgroundColor: colors.card }]} padding="md">
          <Typography variant="h2" color={colors.primary}>10+</Typography>
          <Typography variant="caption" color={colors.textSecondary}>AI Solutions</Typography>
        </Card>
        <Card style={[styles.summaryCard, { backgroundColor: colors.card }]} padding="md">
          <Typography variant="h2" color={colors.accent}>15+</Typography>
          <Typography variant="caption" color={colors.textSecondary}>Projects Built</Typography>
        </Card>
      </Animated.View>

      {/* Achievements List */}
      <View style={styles.listContainer}>
        {ACHIEVEMENTS.map((item, idx) => (
          <Animated.View 
            key={idx} 
            entering={FadeInDown.delay(300 + (idx * 150)).duration(600)}
          >
            <Card style={[styles.achievementCard, { backgroundColor: colors.card }]} padding="lg">
              <View style={styles.achievementContent}>
                <Animated.View 
                  entering={ZoomIn.delay(500 + (idx * 150)).duration(500)}
                  style={[styles.iconContainer, { backgroundColor: colors.primary + '10' }]}
                >
                  <AchievementIcon name={item.icon} color={colors.primary} />
                </Animated.View>
                <View style={styles.achievementInfo}>
                  <Typography variant="h3" color={colors.text}>{item.title}</Typography>
                  <Typography variant="body" color={colors.textSecondary} style={styles.itemDesc}>
                    {item.description}
                  </Typography>
                </View>
              </View>
            </Card>
          </Animated.View>
        ))}
      </View>
      
      <View style={{ height: 40 }} />
    </ScreenWrapper>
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
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  achievementInfo: {
    flex: 1,
  },
  itemDesc: {
    marginTop: 4,
    lineHeight: 20,
  },
});
