import React, { useState } from 'react';
import { 
  View, 
  StyleSheet, 
  TouchableOpacity,
  Dimensions
} from 'react-native';
import { 
  ChevronLeft, 
  Filter, 
  Zap, 
  Briefcase,
  Monitor,
  Server,
  Brain,
  Database,
  Wrench,
  Lightbulb,
  MessageCircle,
  Users,
  RefreshCcw,
  Clock,
  Crown,
  Palette,
  Smartphone
} from 'lucide-react-native';
import { SPACING, RADIUS, SHADOWS } from '../constants/theme';
import { Typography } from '../components/common/Typography';
import { Card } from '../components/common/Card';
import { SKILLS } from '../data/data';
import { useTheme } from '../context/ThemeContext';
import { ScreenWrapper } from '../components/common/ScreenWrapper';
import Animated, { 
  FadeInDown, 
  FadeIn,
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withTiming,
  Layout
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

import { LinearGradient } from 'expo-linear-gradient';

const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

const SkillIcon = ({ name, color }: { name: string, color: string }) => {
  switch (name) {
    case 'Frontend': return <Monitor size={22} color={color} />;
    case 'Backend': return <Server size={22} color={color} />;
    case 'AI & Computer Vision': return <Brain size={22} color={color} />;
    case 'Database & Cloud': return <Database size={22} color={color} />;
    case 'Languages': return <Wrench size={22} color={color} />;
    case 'Mobile Development': return <Smartphone size={22} color={color} />;
    case 'Problem Solving': return <Lightbulb size={22} color={color} />;
    case 'Communication': return <MessageCircle size={22} color={color} />;
    case 'Teamwork': return <Users size={22} color={color} />;
    case 'Adaptability': return <RefreshCcw size={22} color={color} />;
    case 'Time Management': return <Clock size={22} color={color} />;
    case 'Leadership': return <Crown size={22} color={color} />;
    case 'Creativity': return <Palette size={22} color={color} />;
    default: return <Zap size={22} color={color} />;
  }
};

const AnimatedProgress = ({ level, color, delay }: { level: number, color: string, delay: number }) => {
  const width = useSharedValue(0);
  const opacity = useSharedValue(0);
  
  React.useEffect(() => {
    width.value = withDelay(delay, withTiming(level, { duration: 1500 }));
    opacity.value = withDelay(delay, withTiming(1, { duration: 1000 }));
  }, [level]);

  const animatedProgressStyle = useAnimatedStyle(() => ({
    width: `${width.value}%`,
  }));

  const animatedOpacityStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <View style={styles.progressContainer}>
      <View style={[styles.progressBar, { backgroundColor: color + '10' }]}>
        <AnimatedLinearGradient
          colors={[color, color + '60']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[StyleSheet.absoluteFill, animatedProgressStyle, { borderRadius: RADIUS.full }]}
        />
        <Animated.View 
          style={[
            styles.progressGlow, 
            { backgroundColor: color }, 
            animatedProgressStyle,
            { left: undefined, right: 0, width: 4 }
          ]} 
        />
      </View>
      <View style={styles.levelBadge}>
        <Typography variant="small" color={color} style={styles.levelText}>{level}%</Typography>
      </View>
    </View>
  );
};

export const SkillsScreen = ({ navigation }: any) => {
  const { colors, isDark } = useTheme();
  const [activeTab, setActiveTab] = useState<'technical' | 'professional'>('technical');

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
          <Typography variant="h3" color={colors.text}>Expertise</Typography>
          <Typography variant="caption" color={colors.textMuted}>Technical & Professional Stack</Typography>
        </View>
        <View style={{ width: 40 }} />
      </Animated.View>

      {/* Premium Tab Switcher */}
      <Animated.View entering={FadeInDown.delay(200).duration(600)} style={[styles.tabContainer, { backgroundColor: colors.surface }]}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'technical' && [styles.activeTab, { backgroundColor: colors.card }]]}
          onPress={() => setActiveTab('technical')}
        >
          <Zap size={16} color={activeTab === 'technical' ? colors.primary : colors.textMuted} />
          <Typography 
            variant="bodyBold" 
            color={activeTab === 'technical' ? colors.primary : colors.textMuted}
            style={[styles.tabText, { fontSize: 13 }]}
          >
            Technical
          </Typography>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'professional' && [styles.activeTab, { backgroundColor: colors.card }]]}
          onPress={() => setActiveTab('professional')}
        >
          <Briefcase size={16} color={activeTab === 'professional' ? colors.primary : colors.textMuted} />
          <Typography 
            variant="bodyBold" 
            color={activeTab === 'professional' ? colors.primary : colors.textMuted}
            style={[styles.tabText, { fontSize: 13 }]}
          >
            Professional
          </Typography>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );

  return (
    <ScreenWrapper header={header} contentContainerStyle={styles.scrollContent}>
      {activeTab === 'technical' ? (
        SKILLS.technical.map((category, idx) => (
          <Animated.View key={idx} entering={FadeInDown.delay(300 + (idx * 100)).duration(800)}>
            <Card variant="premium" style={styles.skillCategoryCard} padding="none">
              <View style={styles.categoryHeader}>
                <LinearGradient
                  colors={[colors.primary + '15', 'transparent']}
                  style={styles.categoryHeaderGradient}
                />
                <LinearGradient
                  colors={colors.gradients.primary}
                  style={styles.categoryIconContainer}
                >
                  <SkillIcon name={category.category} color="#FFF" />
                </LinearGradient>
                <View style={styles.categoryInfo}>
                  <Typography variant="h4" color={colors.text}>{category.category}</Typography>
                  <Typography variant="caption" color={colors.textMuted} style={{ textTransform: 'uppercase', letterSpacing: 1, fontSize: 10 }}>Expertise Layer</Typography>
                </View>
                <View style={[styles.badgeContainer, { backgroundColor: colors.success + '10', borderColor: colors.success + '20', borderWidth: 1 }]}>
                  <Typography variant="label" color={colors.success} style={{ fontSize: 9 }}>ADVANCED</Typography>
                </View>
              </View>
              
              <View style={styles.skillsList}>
                {category.skills.map((skill, sIdx) => (
                  <View key={sIdx} style={styles.skillItem}>
                    <View style={styles.skillHeaderRow}>
                      <Typography variant="bodyBold" color={colors.text} style={{ fontSize: 14 }}>{skill.name}</Typography>
                      <Typography variant="small" color={colors.textMuted}>{skill.level >= 90 ? 'Master' : 'Expert'}</Typography>
                    </View>
                    <AnimatedProgress level={skill.level} color={colors.primary} delay={500 + (idx * 150) + (sIdx * 80)} />
                  </View>
                ))}
              </View>
            </Card>
          </Animated.View>
        ))
      ) : (
        <View style={styles.professionalSkillsGrid}>
          {SKILLS.professional.map((skill, idx) => (
            <Animated.View key={idx} entering={FadeInDown.delay(300 + (idx * 80)).duration(800)} style={styles.profSkillCardWrapper}>
              <Card variant="glass" style={styles.profSkillCard} padding="lg">
                <LinearGradient
                  colors={[colors.primary + '10', 'transparent']}
                  style={StyleSheet.absoluteFill}
                />
                <View style={[styles.profIconContainer, { backgroundColor: colors.primary + '10' }]}>
                  <SkillIcon name={skill.name} color={colors.primary} />
                </View>
                <Typography variant="bodyBold" style={styles.profSkillName} color={colors.text} align="center">
                  {skill.name}
                </Typography>
                <AnimatedProgress level={skill.level} color={colors.primary} delay={500 + (idx * 150)} />
              </Card>
            </Animated.View>
          ))}
        </View>
      )}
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: RADIUS.md,
  },
  activeTab: {
    ...SHADOWS.soft,
  },
  tabText: {
    marginLeft: 8,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
  },
  skillCategoryCard: {
    marginBottom: SPACING.xl,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.lg,
    overflow: 'hidden',
  },
  categoryHeaderGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  categoryIconContainer: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.medium,
  },
  categoryInfo: {
    marginLeft: SPACING.md,
    flex: 1,
  },
  badgeContainer: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.sm,
  },
  skillsList: {
    padding: SPACING.lg,
    paddingTop: 0,
    gap: SPACING.xl,
  },
  skillItem: {
    gap: SPACING.xs,
  },
  skillHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  progressBar: {
    flex: 1,
    height: 8,
    borderRadius: RADIUS.full,
    backgroundColor: 'rgba(0,0,0,0.05)',
    overflow: 'hidden',
    position: 'relative',
  },
  progressGlow: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    opacity: 0.8,
  },
  levelBadge: {
    minWidth: 40,
    alignItems: 'flex-end',
  },
  levelText: {
    fontWeight: '800',
    fontSize: 12,
  },
  professionalSkillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  profSkillCardWrapper: {
    width: (SCREEN_WIDTH - SPACING.lg * 2 - SPACING.md) / 2,
  },
  profSkillCard: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: SPACING.xl,
  },
  profIconContainer: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.lg,
  },
  profSkillName: {
    fontSize: 14,
    marginBottom: SPACING.xl,
    height: 40,
    paddingHorizontal: SPACING.sm,
  },
});
