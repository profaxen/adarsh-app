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
  Palette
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
  withTiming
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const SkillIcon = ({ name, color }: { name: string, color: string }) => {
  switch (name) {
    case 'Frontend': return <Monitor size={24} color={color} />;
    case 'Backend': return <Server size={24} color={color} />;
    case 'AI & Computer Vision': return <Brain size={24} color={color} />;
    case 'Database & Cloud': return <Database size={24} color={color} />;
    case 'Languages': return <Wrench size={24} color={color} />;
    case 'Problem Solving': return <Lightbulb size={24} color={color} />;
    case 'Communication': return <MessageCircle size={24} color={color} />;
    case 'Teamwork': return <Users size={24} color={color} />;
    case 'Adaptability': return <RefreshCcw size={24} color={color} />;
    case 'Time Management': return <Clock size={24} color={color} />;
    case 'Leadership': return <Crown size={24} color={color} />;
    case 'Creativity': return <Palette size={24} color={color} />;
    default: return <Zap size={24} color={color} />;
  }
};

const AnimatedProgress = ({ level, color, delay }: { level: number, color: string, delay: number }) => {
  const width = useSharedValue(0);
  
  React.useEffect(() => {
    width.value = withDelay(delay, withTiming(level, { duration: 1000 }));
  }, [level]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${width.value}%`,
  }));

  return (
    <View style={styles.progressContainer}>
      <View style={[styles.progressBar, { backgroundColor: color + '20' }]}>
        <Animated.View style={[styles.progressFill, animatedStyle, { backgroundColor: color }]} />
      </View>
      <Typography variant="label" color={color} style={styles.levelText}>{level}%</Typography>
    </View>
  );
};

export const SkillsScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState<'technical' | 'professional'>('technical');

  const header = (
    <>
      <Animated.View entering={FadeIn.duration(600)} style={styles.header}>
        <TouchableOpacity 
          style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
          onPress={() => navigation.canGoBack() ? navigation.goBack() : navigation.navigate('Home')}
        >
          <ChevronLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Typography variant="h2" color={colors.text}>Skills ✨</Typography>
          <Typography variant="caption" color={colors.textSecondary}>Technologies and tools I work with</Typography>
        </View>
        <TouchableOpacity style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Filter size={24} color={colors.text} />
        </TouchableOpacity>
      </Animated.View>

      {/* Custom Tab Switcher */}
      <Animated.View entering={FadeInDown.delay(200).duration(600)} style={[styles.tabContainer, { backgroundColor: colors.surface }]}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'technical' && [styles.activeTab, { backgroundColor: colors.card }]]}
          onPress={() => setActiveTab('technical')}
        >
          <Zap size={18} color={activeTab === 'technical' ? colors.primary : colors.textSecondary} />
          <Typography 
            variant="bodyBold" 
            color={activeTab === 'technical' ? colors.primary : colors.textSecondary}
            style={styles.tabText}
          >
            Technical Skills
          </Typography>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'professional' && [styles.activeTab, { backgroundColor: colors.card }]]}
          onPress={() => setActiveTab('professional')}
        >
          <Briefcase size={18} color={activeTab === 'professional' ? colors.primary : colors.textSecondary} />
          <Typography 
            variant="bodyBold" 
            color={activeTab === 'professional' ? colors.primary : colors.textSecondary}
            style={styles.tabText}
          >
            Professional Skills
          </Typography>
        </TouchableOpacity>
      </Animated.View>
    </>
  );

  return (
    <ScreenWrapper header={header} contentContainerStyle={styles.scrollContent}>
      {activeTab === 'technical' ? (
        SKILLS.technical.map((category, idx) => (
          <Animated.View key={idx} entering={FadeInDown.delay(400 + (idx * 150)).duration(600)}>
            <Card style={[styles.skillCategoryCard, { backgroundColor: colors.card }]} padding="lg">
              <View style={styles.categoryHeader}>
                <View style={[styles.categoryIconContainer, { backgroundColor: colors.primary + '10' }]}>
                  <SkillIcon name={category.category} color={colors.primary} />
                </View>
                <View style={styles.categoryInfo}>
                  <Typography variant="h3" color={colors.text}>{category.category}</Typography>
                  <View style={[styles.badgeContainer, { backgroundColor: colors.primary + '15' }]}>
                    <Typography variant="label" color={colors.primary} style={styles.badge}>Expert</Typography>
                  </View>
                </View>
              </View>
              
              <View style={styles.skillsList}>
                {category.skills.map((skill, sIdx) => (
                  <View key={sIdx} style={styles.skillItem}>
                    <View style={styles.skillInfo}>
                      <Typography variant="bodyBold" color={colors.text}>{skill.name}</Typography>
                    </View>
                    <AnimatedProgress level={skill.level} color={colors.primary} delay={600 + (idx * 200) + (sIdx * 100)} />
                  </View>
                ))}
              </View>
            </Card>
          </Animated.View>
        ))
      ) : (
        <View style={styles.professionalSkillsGrid}>
          {SKILLS.professional.map((skill, idx) => (
            <Animated.View key={idx} entering={FadeInDown.delay(400 + (idx * 100)).duration(600)} style={{ flex: 1, minWidth: '45%' }}>
              <Card style={[styles.profSkillCard, { backgroundColor: colors.card }]} padding="md">
                <View style={[styles.profIconContainer, { backgroundColor: colors.accent + '10' }]}>
                  <SkillIcon name={skill.name} color={colors.accent} />
                </View>
                <Typography variant="bodyBold" style={styles.profSkillName} color={colors.text}>{skill.name}</Typography>
                <Typography variant="caption" color={colors.textSecondary} align="center">
                  Core strength and soft skill
                </Typography>
                <AnimatedProgress level={skill.level} color={colors.accent} delay={600 + (idx * 100)} />
              </Card>
            </Animated.View>
          ))}
        </View>
      )}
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
    borderRadius: RADIUS.md,
    padding: 4,
    marginTop: SPACING.md,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: RADIUS.sm,
  },
  activeTab: {
    ...SHADOWS.soft,
  },
  tabText: {
    marginLeft: 8,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
  },
  skillCategoryCard: {
    marginBottom: SPACING.lg,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  categoryIconContainer: {
    width: 50,
    height: 50,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryInfo: {
    marginLeft: SPACING.md,
    flex: 1,
  },
  badgeContainer: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 2,
  },
  badge: {
    fontSize: 10,
  },
  skillsList: {
    gap: SPACING.md,
  },
  skillItem: {
    gap: 4,
  },
  skillInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  progressBar: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  levelText: {
    width: 35,
    textAlign: 'right',
  },
  professionalSkillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  profSkillCard: {
    width: (SCREEN_WIDTH - SPACING.lg * 2 - SPACING.md) / 2,
    alignItems: 'center',
  },
  profIconContainer: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  profSkillName: {
    marginBottom: 4,
  },
});
