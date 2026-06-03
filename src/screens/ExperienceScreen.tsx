import React from 'react';
import { 
  View, 
  StyleSheet, 
  TouchableOpacity,
  Dimensions
} from 'react-native';
import { 
  ChevronLeft, 
  Download, 
  Briefcase, 
  User, 
  Code, 
  Book,
  Zap,
  Sparkles,
  Clock
} from 'lucide-react-native';
import { 
  SPACING, 
  RADIUS,
  SHADOWS
} from '../constants/theme';
import { Typography } from '../components/common/Typography';
import { Card } from '../components/common/Card';
import { EXPERIENCE } from '../data/data';
import { useTheme } from '../context/ThemeContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const ExpIcon = ({ name, color }: { name: string, color: string }) => {
  switch (name) {
    case 'briefcase': return <Briefcase size={18} color={color} />;
    case 'user': return <User size={18} color={color} />;
    case 'code': return <Code size={18} color={color} />;
    case 'book': return <Book size={18} color={color} />;
    default: return <Briefcase size={18} color={color} />;
  }
};

import { ScreenWrapper } from '../components/common/ScreenWrapper';
import { LinearGradient } from 'expo-linear-gradient';

import Animated, { 
  FadeInDown, 
  FadeIn,
  FadeInLeft,
  Layout,
  SlideInUp,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring
} from 'react-native-reanimated';

export const ExperienceScreen = ({ navigation }: any) => {
  const { colors, isDark } = useTheme();
  const [viewMode, setViewMode] = React.useState<'timeline' | 'list'>('timeline');

  const header = (
    <View style={styles.headerContainer}>
      <Animated.View entering={FadeIn.duration(600)} style={styles.header}>
        <TouchableOpacity 
          activeOpacity={0.7}
          style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
          onPress={() => navigation.canGoBack() ? navigation.goBack() : navigation.navigate('Home')}
        >
          <ChevronLeft size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Typography variant="h3" color={colors.text}>Career Path</Typography>
          <Typography variant="caption" color={colors.textMuted}>My professional evolution</Typography>
        </View>
        <View style={{ width: 40 }} />
      </Animated.View>

      {/* Premium View Toggle */}
      <Animated.View entering={FadeInDown.delay(200).duration(600)} style={[styles.tabContainer, { backgroundColor: colors.surface }]}>
        <TouchableOpacity 
          style={[styles.tab, viewMode === 'timeline' && [styles.activeTab, { backgroundColor: colors.card }]]}
          onPress={() => setViewMode('timeline')}
        >
          <Typography variant="bodyBold" color={viewMode === 'timeline' ? colors.primary : colors.textMuted} style={{ fontSize: 13 }}>Timeline</Typography>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, viewMode === 'list' && [styles.activeTab, { backgroundColor: colors.card }]]}
          onPress={() => setViewMode('list')}
        >
          <Typography variant="bodyBold" color={viewMode === 'list' ? colors.primary : colors.textMuted} style={{ fontSize: 13 }}>Overview</Typography>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );

  return (
    <ScreenWrapper header={header} contentContainerStyle={styles.scrollContent}>
      {viewMode === 'timeline' ? (
        <View style={styles.timelineWrapper}>
          <View style={[styles.timelineMainLine, { backgroundColor: colors.border + '30' }]} />
          
          {EXPERIENCE.map((exp, idx) => (
            <Animated.View key={idx} entering={FadeInDown.delay(400 + (idx * 150)).duration(800)} style={styles.timelineItem}>
              {/* Timeline Indicator */}
              <View style={styles.timelineIndicator}>
                <LinearGradient
                  colors={colors.gradients.primary}
                  style={styles.timelineDot}
                >
                  <ExpIcon name={exp.icon} color="#FFFFFF" />
                </LinearGradient>
                {idx < EXPERIENCE.length - 1 && <View style={[styles.timelineSubLine, { backgroundColor: colors.primary + '20' }]} />}
              </View>

              {/* Content Card */}
              <View style={styles.timelineContent}>
                <View style={styles.timeInfo}>
                  <View style={[styles.periodBadge, { backgroundColor: colors.primary + '10' }]}>
                    <Typography variant="label" color={colors.primary} style={{ fontSize: 10 }}>{exp.period}</Typography>
                  </View>
                  <Typography variant="small" color={colors.textMuted}>{exp.duration}</Typography>
                </View>

                <Card variant="premium" padding="none" style={styles.expCard}>
                  <View style={styles.expCardContent}>
                    <View style={styles.expHeader}>
                      <Typography variant="h4" color={colors.text}>{exp.title}</Typography>
                      <View style={styles.companyRow}>
                        <Typography variant="bodyBold" color={colors.primaryLight}>{exp.company}</Typography>
                        {exp.type === 'current' && (
                          <View style={[styles.currentBadge, { backgroundColor: colors.success + '10' }]}>
                            <View style={[styles.pulseDot, { backgroundColor: colors.success }]} />
                            <Typography variant="label" color={colors.success} style={{ fontSize: 8 }}>ACTIVE</Typography>
                          </View>
                        )}
                      </View>
                    </View>

                    <Typography variant="body" color={colors.textSecondary} style={styles.expDesc}>
                      {exp.description[0]}
                    </Typography>

                    <View style={styles.bulletList}>
                      {exp.description.slice(1).map((bullet, bIdx) => (
                        <View key={bIdx} style={styles.bulletItem}>
                          <View style={[styles.bullet, { backgroundColor: colors.primary }]} />
                          <Typography variant="caption" color={colors.textSecondary} style={{ flex: 1, lineHeight: 18 }}>{bullet}</Typography>
                        </View>
                      ))}
                    </View>
                  </View>
                </Card>
              </View>
            </Animated.View>
          ))}
        </View>
      ) : (
        <View style={styles.listContainer}>
          {EXPERIENCE.map((exp, idx) => (
            <Animated.View key={idx} entering={FadeInDown.delay(300 + (idx * 100)).duration(800)}>
              <Card variant="premium" padding="none" style={styles.listCard}>
                <View style={styles.listCardContent}>
                  <View style={styles.listCardHeader}>
                    <LinearGradient
                      colors={colors.gradients.primary}
                      style={styles.listIconContainer}
                    >
                      <ExpIcon name={exp.icon} color="#FFFFFF" />
                    </LinearGradient>
                    <View style={{ flex: 1 }}>
                      <Typography variant="h4" color={colors.text}>{exp.title}</Typography>
                      <Typography variant="bodyBold" color={colors.primaryLight}>{exp.company}</Typography>
                    </View>
                    <View style={[styles.listDateBadge, { backgroundColor: colors.surface }]}>
                      <Typography variant="small" color={colors.textMuted}>{exp.period.split(' - ')[0]}</Typography>
                    </View>
                  </View>
                  <Typography variant="body" color={colors.textSecondary} style={{ marginTop: 16, lineHeight: 22 }}>
                    {exp.description[0]}
                  </Typography>
                  <View style={[styles.listCardLine, { backgroundColor: colors.border }]} />
                  <View style={styles.listCardFooter}>
                    <View style={styles.durationInfo}>
                      <Clock size={12} color={colors.primary} />
                      <Typography variant="small" color={colors.primary} style={{ fontWeight: '700' }}>{exp.duration}</Typography>
                    </View>
                    {exp.type === 'current' && (
                      <View style={[styles.activeIndicator, { backgroundColor: colors.success + '10' }]}>
                        <Typography variant="small" color={colors.success} style={{ fontWeight: '700', fontSize: 10 }}>CURRENT ROLE</Typography>
                      </View>
                    )}
                  </View>
                </View>
              </Card>
            </Animated.View>
          ))}
        </View>
      )}

      {/* Stats Summary */}
      <View style={styles.bottomStats}>
        <View style={styles.sectionHeader}>
          <Typography variant="label" color={colors.primary} style={{ letterSpacing: 4 }}>METRICS</Typography>
          <Typography variant="h3" color={colors.text}>Impact Summary</Typography>
          <Typography variant="caption" color={colors.textMuted}>Key metrics from my journey</Typography>
        </View>
        <View style={styles.statsGrid}>
          {[
            { label: 'Experience', value: '2+', color: colors.primary, icon: Briefcase },
            { label: 'Projects', value: '15+', color: colors.accent, icon: Code },
            { label: 'Technologies', value: '20+', color: colors.success, icon: Zap },
            { label: 'Commitment', value: '100%', color: colors.secondary, icon: Sparkles },
          ].map((stat, i) => (
            <Animated.View key={stat.label} entering={FadeInDown.delay(800 + (i * 100)).duration(800)} style={styles.statItem}>
              <Card 
                variant="premium"
                animate={false}
                style={styles.statCard} 
                padding="none"
              >
                <LinearGradient
                  colors={[stat.color + '15', 'transparent']}
                  style={[StyleSheet.absoluteFill, { borderRadius: RADIUS.lg }]}
                />
                <View style={styles.statCardContent}>
                  <View style={[styles.statIconBox, { backgroundColor: stat.color + '10' }]}>
                    <stat.icon size={20} color={stat.color} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Typography variant="h2" color={colors.text} style={styles.statValue}>{stat.value}</Typography>
                    <Typography variant="caption" color={colors.textMuted} style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: 1 }}>{stat.label}</Typography>
                  </View>
                </View>
                <View style={[styles.statIndicator, { backgroundColor: stat.color }]} />
              </Card>
            </Animated.View>
          ))}
        </View>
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
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: SPACING.lg, 
    borderRadius: RADIUS.lg,
    padding: 6,
    marginTop: SPACING.xs,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: RADIUS.md,
  },
  activeTab: {
    ...SHADOWS.soft,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
  },
  timelineWrapper: {
    position: 'relative',
  },
  timelineMainLine: {
    position: 'absolute',
    left: 17,
    top: 0,
    bottom: 0,
    width: 2,
    borderRadius: 1,
  },
  timelineItem: {
    flexDirection: 'row', 
    marginBottom: SPACING.xxl,
  },
  timelineIndicator: {
    width: 36,
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  timelineDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    ...SHADOWS.medium,
  },
  timelineSubLine: {
    position: 'absolute',
    top: 36,
    bottom: -SPACING.xl,
    width: 2,
    left: 17,
  },
  timelineContent: {
    flex: 1,
    paddingBottom: SPACING.xl,
  },
  timeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  periodBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  expCard: {
    width: '100%',
  },
  expCardContent: {
    padding: SPACING.lg,
  },
  expHeader: {
    marginBottom: SPACING.md,
  },
  companyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginTop: 2,
  },
  currentBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
    gap: 4,
  },
  pulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  expDesc: {
    lineHeight: 22,
    marginBottom: SPACING.lg,
  },
  bulletList: {
    gap: SPACING.sm,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sm,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 8,
    opacity: 0.6,
  },
  listContainer: {
    gap: SPACING.lg,
  },
  listCard: {
    width: '100%',
  },
  listCardContent: {
    padding: SPACING.lg,
  },
  listCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginBottom: SPACING.md,
  },
  listIconContainer: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listDateBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.xs,
  },
  listCardLine: {
    height: 1,
    width: '100%',
    marginVertical: SPACING.lg,
    opacity: 0.5,
  },
  listCardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  durationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  activeIndicator: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  bottomStats: {
    marginTop: SPACING.huge,
  },
  sectionHeader: {
    marginBottom: SPACING.lg,
    alignItems: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  statItem: {
    width: (SCREEN_WIDTH - SPACING.lg * 2 - SPACING.md) / 2,
  },
  statCard: {
    width: '100%',
    height: 100,
  },
  statCardContent: {
    flex: 1,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  statIconBox: {
    width: 42,
    height: 42,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    lineHeight: 28,
  },
  statIndicator: {
    position: 'absolute',
    right: 0,
    top: '20%',
    bottom: '20%',
    width: 3,
    borderTopLeftRadius: 3,
    borderBottomLeftRadius: 3,
  },
});
