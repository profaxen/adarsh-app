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

const { width } = Dimensions.get('window');

const AchievementIcon = ({ name, color }: { name: string, color: string }) => {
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
};

export const AchievementsScreen = ({ navigation }: any) => {
  const { colors } = useTheme();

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
        <Typography variant="h2" color={colors.text}>Achievements</Typography>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Summary Stats */}
        <View style={styles.statsRow}>
          <Card style={[styles.summaryCard, { backgroundColor: colors.card }]} padding="md">
            <Typography variant="h2" color={colors.primary}>2nd</Typography>
            <Typography variant="caption" color={colors.textSecondary}>QFEST Rank</Typography>
          </Card>
          <Card style={[styles.summaryCard, { backgroundColor: colors.card }]} padding="md">
            <Typography variant="h2" color={colors.accent}>5+</Typography>
            <Typography variant="caption" color={colors.textSecondary}>Certificates</Typography>
          </Card>
        </View>

        {/* Achievements List */}
        <View style={styles.listContainer}>
          {ACHIEVEMENTS.map((item, idx) => (
            <Card key={idx} style={[styles.achievementCard, { backgroundColor: colors.card }]} padding="lg">
              <View style={styles.achievementContent}>
                <View style={[styles.iconContainer, { backgroundColor: colors.primary + '10' }]}>
                  <AchievementIcon name={item.icon} color={colors.primary} />
                </View>
                <View style={styles.achievementInfo}>
                  <Typography variant="h3" color={colors.text}>{item.title}</Typography>
                  <Typography variant="body" color={colors.textSecondary} style={styles.itemDesc}>
                    {item.description}
                  </Typography>
                </View>
              </View>
            </Card>
          ))}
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
