import React from 'react';
import { 
  View, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity,
  Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  ChevronLeft, 
  Download, 
  Briefcase, 
  User, 
  Code, 
  Book,
  LayoutGrid,
  History as TimelineIcon
} from 'lucide-react-native';
import { 
  COLORS, 
  SPACING, 
  RADIUS, 
  SHADOWS 
} from '../constants/theme';
import { Typography } from '../components/common/Typography';
import { Card } from '../components/common/Card';
import { EXPERIENCE, EDUCATION } from '../data/data';
import { useTheme } from '../context/ThemeContext';

const { width } = Dimensions.get('window');

const ExpIcon = ({ name, color }: { name: string, color: string }) => {
  switch (name) {
    case 'briefcase': return <Briefcase size={20} color={color} />;
    case 'user': return <User size={20} color={color} />;
    case 'code': return <Code size={20} color={color} />;
    case 'book': return <Book size={20} color={color} />;
    default: return <Briefcase size={20} color={color} />;
  }
};

import { ScreenWrapper } from '../components/common/ScreenWrapper';

export const ExperienceScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
  const [viewMode, setViewMode] = React.useState<'timeline' | 'list'>('timeline');

  const header = (
    <>
      <View style={styles.header}>
        <TouchableOpacity 
          style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
          onPress={() => navigation.goBack()}
        >
          <ChevronLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Typography variant="h2" color={colors.text}>Experience</Typography>
          <Typography variant="caption" color={colors.textSecondary}>My professional journey so far</Typography>
        </View>
        <TouchableOpacity style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Download size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      {/* View Toggle */}
      <View style={[styles.tabContainer, { backgroundColor: colors.surface }]}>
        <TouchableOpacity 
          style={[styles.tab, viewMode === 'timeline' && [styles.activeTab, { backgroundColor: colors.card }]]}
          onPress={() => setViewMode('timeline')}
        >
          <Typography variant="bodyBold" color={viewMode === 'timeline' ? colors.primary : colors.textSecondary}>Timeline View</Typography>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, viewMode === 'list' && [styles.activeTab, { backgroundColor: colors.card }]]}
          onPress={() => setViewMode('list')}
        >
          <Typography variant="bodyBold" color={viewMode === 'list' ? colors.primary : colors.textSecondary}>List View</Typography>
        </TouchableOpacity>
      </View>
    </>
  );

  return (
    <ScreenWrapper header={header} contentContainerStyle={styles.scrollContent}>
      {viewMode === 'timeline' ? (
        <>
          {/* Experience Section */}
          <Typography variant="h3" style={styles.sectionTitle} color={colors.text}>Professional Experience</Typography>
          <View style={styles.timelineContainer}>
            {EXPERIENCE.map((exp, idx) => (
              <View key={idx} style={styles.timelineItem}>
                {/* Left side (Timeline line) */}
                <View style={styles.timelineLineContainer}>
                  <View style={[styles.timelineDot, { backgroundColor: colors.primary }]}>
                    <ExpIcon name={exp.icon} color="#FFFFFF" />
                  </View>
                  {idx !== EXPERIENCE.length - 1 && <View style={[styles.timelineLine, { backgroundColor: colors.border }]} />}
                </View>

                {/* Right side (Content) */}
                <View style={styles.timelineContent}>
                  <View style={styles.timeInfo}>
                    <Typography variant="bodyBold" color={colors.primary}>{exp.period}</Typography>
                    <Typography variant="caption" color={colors.textMuted}>{exp.duration}</Typography>
                  </View>

                  <Card style={{ backgroundColor: colors.card }} padding="md">
                    <View style={styles.expHeader}>
                      <View style={styles.expTitleInfo}>
                        <Typography variant="h3" color={colors.text}>{exp.title}</Typography>
                        <View style={styles.companyRow}>
                          <Typography variant="bodyBold" color={colors.primaryLight}>{exp.company}</Typography>
                          {exp.type === 'current' && (
                            <View style={[styles.currentBadge, { backgroundColor: colors.success + '15', borderColor: colors.success + '30' }]}>
                              <Typography variant="label" color={colors.success} style={{ fontSize: 8 }}>Current</Typography>
                            </View>
                          )}
                        </View>
                      </View>
                    </View>

                    <Typography variant="body" color={colors.textSecondary} style={styles.expDesc}>
                      {exp.description[0]}
                    </Typography>

                    <View style={styles.bulletList}>
                      {exp.description.slice(1).map((bullet, bIdx) => (
                        <View key={bIdx} style={styles.bulletItem}>
                          <View style={[styles.bullet, { backgroundColor: colors.primaryLight }]} />
                          <Typography variant="caption" color={colors.textSecondary}>{bullet}</Typography>
                        </View>
                      ))}
                    </View>
                  </Card>
                </View>
              </View>
            ))}
          </View>
        </>
      ) : (
        <View style={styles.listContainer}>
          {EXPERIENCE.map((exp, idx) => (
            <Card key={idx} style={[styles.listCard, { backgroundColor: colors.card }]} variant="outlined">
              <View style={styles.listCardHeader}>
                <View style={[styles.listIconContainer, { backgroundColor: colors.primary + '15' }]}>
                  <ExpIcon name={exp.icon} color={colors.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Typography variant="h3" color={colors.text}>{exp.title}</Typography>
                  <Typography variant="bodyBold" color={colors.primaryLight}>{exp.company}</Typography>
                </View>
                <Typography variant="caption" color={colors.textMuted}>{exp.period}</Typography>
              </View>
              <Typography variant="body" color={colors.textSecondary} style={{ marginTop: 12 }}>
                {exp.description[0]}
              </Typography>
            </Card>
          ))}
        </View>
      )}

      {/* Education Section */}
      <Typography variant="h3" style={StyleSheet.flatten([styles.sectionTitle, { marginTop: SPACING.xl }])} color={colors.text}>Education</Typography>
      <View style={styles.educationList}>
        {EDUCATION.map((edu, idx) => (
          <Card key={idx} style={[styles.eduCard, { backgroundColor: colors.card, borderColor: colors.border }]} variant="outlined">
            <View style={styles.eduHeader}>
              <Typography variant="bodyBold" color={colors.primary}>{edu.period}</Typography>
              {edu.score && (
                <View style={[styles.scoreBadge, { backgroundColor: colors.primary }]}>
                  <Typography variant="label" color="#FFFFFF" style={{ fontSize: 9 }}>{edu.score}</Typography>
                </View>
              )}
            </View>
            <Typography variant="subtitle" style={styles.eduDegree} color={colors.text}>{edu.degree}</Typography>
            <Typography variant="caption" color={colors.textSecondary}>{edu.institution}</Typography>
          </Card>
        ))}
      </View>

      {/* Stats Summary at bottom */}
      <View style={styles.bottomStats}>
        <Card style={[styles.summaryStatCard, { backgroundColor: colors.card }]} padding="md">
          <Typography variant="h2" color={colors.primary}>2+</Typography>
          <Typography variant="caption" color={colors.textSecondary}>Years of Experience</Typography>
        </Card>
        <Card style={[styles.summaryStatCard, { backgroundColor: colors.card }]} padding="md">
          <Typography variant="h2" color={colors.accent}>15+</Typography>
          <Typography variant="caption" color={colors.textSecondary}>Projects Built</Typography>
        </Card>
        <Card style={[styles.summaryStatCard, { backgroundColor: colors.card }]} padding="md">
          <Typography variant="h2" color={colors.success}>8+</Typography>
          <Typography variant="caption" color={colors.textSecondary}>Happy Clients</Typography>
        </Card>
        <Card style={[styles.summaryStatCard, { backgroundColor: colors.card }]} padding="md">
          <Typography variant="h2" color={colors.warning}>100%</Typography>
          <Typography variant="caption" color={colors.textSecondary}>Commitment</Typography>
        </Card>
      </View>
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
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: RADIUS.sm,
  },
  activeTab: {
    ...SHADOWS.soft,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
  },
  timelineContainer: {
    paddingLeft: SPACING.sm,
  },
  timelineItem: {
    flexDirection: 'row', 
    marginBottom: SPACING.xl,
  },
  timelineLineContainer: {
    width: 40,
    alignItems: 'center',
  },
  timelineDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center', 
    zIndex: 1,
    ...SHADOWS.medium,
  },
  timelineLine: {
    position: 'absolute', 
    top: 36,
    bottom: -SPACING.xl,
    width: 2,
  },
  timelineContent: {
    flex: 1,
    marginLeft: SPACING.sm,
  },
  timeInfo: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: SPACING.sm,
  },
  expCard: {
    padding: SPACING.md,
  },
  expHeader: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: SPACING.sm,
  },
  expTitleInfo: {
    flex: 1,
  },
  companyRow: {
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 8,
    marginTop: 2,
  },
  currentBadge: {
    backgroundColor: '#22C55E15',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#22C55E30',
  },
  expDesc: {
    lineHeight: 20,
    marginBottom: SPACING.md,
  },
  bulletList: {
    gap: 8,
  },
  bulletItem: {
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 8,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  listContainer: {
    gap: SPACING.md,
  },
  listCard: {
    padding: SPACING.md,
  },
  listCardHeader: {
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 12,
  },
  listIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomStats: {
    flexDirection: 'row', 
    flexWrap: 'wrap',
    gap: SPACING.md, 
    marginTop: SPACING.xxl,
  },
  summaryStatCard: {
    width: (width - SPACING.lg * 2 - SPACING.md) / 2,
    alignItems: 'center', 
    paddingVertical: SPACING.md,
  },
  sectionTitle: {
    marginBottom: SPACING.md,
  },
  educationList: {
    gap: SPACING.md,
  },
  eduCard: {
    padding: SPACING.md,
  },
  eduHeader: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 4,
  },
  scoreBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  eduDegree: {
    marginBottom: 2,
  },
});
