import React from 'react';
import { 
  View, 
  ScrollView, 
  StyleSheet, 
  Image, 
  Dimensions, 
  TouchableOpacity 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  ChevronLeft, 
  Github, 
  ExternalLink, 
  CheckCircle2
} from 'lucide-react-native';
import { SPACING, RADIUS } from '../constants/theme';
import { Typography } from '../components/common/Typography';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { PROJECTS } from '../data/data';
import { useTheme } from '../context/ThemeContext';

export const ProjectDetailsScreen = ({ route, navigation }: any) => {
  const { colors } = useTheme();
  const { projectId } = route.params || { projectId: '1' };
  const project = PROJECTS.find(p => p.id === projectId) || PROJECTS[0];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <View style={styles.heroContainer}>
          <Image 
            source={{ uri: project.image }} 
            style={styles.heroImage} 
          />
          <SafeAreaView style={styles.headerActions}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <ChevronLeft size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </SafeAreaView>
          <View style={styles.heroOverlay}>
            <Typography variant="h1" color="#FFFFFF">{project.title}</Typography>
            {project.subtitle && (
              <Typography variant="subtitle" color={colors.primaryLight} style={styles.heroSubtitle}>
                {project.subtitle}
              </Typography>
            )}
            <View style={[styles.heroBadge, { backgroundColor: colors.primary }]}>
              <Typography variant="label" color="#FFFFFF">{project.category}</Typography>
            </View>
          </View>
        </View>

        <View style={styles.content}>
          {/* Overview */}
          <Section title="Overview" colors={colors}>
            <Typography variant="body" color={colors.textSecondary} style={styles.description}>
              {project.description}
            </Typography>
          </Section>

          {/* Tech Stack */}
          <Section title="Tech Stack" colors={colors}>
            <View style={styles.techGrid}>
              {project.tech.map((t, i) => (
                <Card key={i} variant="outlined" style={[styles.techItem, { backgroundColor: colors.card, borderColor: colors.border }]} padding="sm">
                  <Typography variant="bodyBold" align="center" color={colors.text}>{t}</Typography>
                </Card>
              ))}
            </View>
          </Section>

          {/* Features */}
          <Section title="Key Features" colors={colors}>
            <View style={styles.featureList}>
              {[
                'Real-time processing with low latency',
                'Intuitive and modern user interface',
                'Scalable backend architecture',
                'Advanced AI/ML model integration',
              ].map((feature, idx) => (
                <View key={idx} style={styles.featureItem}>
                  <CheckCircle2 size={20} color={colors.primary} />
                  <Typography variant="body" color={colors.textSecondary} style={styles.featureText}>
                    {feature}
                  </Typography>
                </View>
              ))}
            </View>
          </Section>

          {/* Action Buttons */}
          <View style={styles.actionRow}>
            <Button 
              title="GitHub Repository" 
              onPress={() => {}} 
              icon={Github} 
              style={styles.actionButton}
            />
            <Button 
              title="Live Demo" 
              onPress={() => {}} 
              variant="outline"
              icon={ExternalLink} 
              style={styles.actionButton}
            />
          </View>
        </View>
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

const Section = ({ title, children, colors }: { title: string, children: React.ReactNode, colors: any }) => (
  <View style={styles.section}>
    <Typography variant="h3" style={styles.sectionTitle} color={colors.text}>{title}</Typography>
    {children}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heroContainer: {
    height: 350,
    width: '100%',
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  headerActions: {
    position: 'absolute',
    top: 0,
    left: 20,
    zIndex: 10,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.lg,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  heroSubtitle: {
    marginTop: 4,
    fontWeight: '600',
  },
  heroBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    marginTop: 8,
  },
  content: {
    padding: SPACING.lg,
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    marginBottom: SPACING.md,
  },
  description: {
    lineHeight: 24,
  },
  techGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  techItem: {
    minWidth: 80,
    alignItems: 'center',
  },
  featureList: {
    gap: SPACING.md,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  featureText: {
    flex: 1,
  },
  actionRow: {
    gap: SPACING.md,
    marginTop: SPACING.lg,
  },
  actionButton: {
    width: '100%',
  },
});
