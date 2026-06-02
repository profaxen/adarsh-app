import React from 'react';
import { 
  View, 
  ScrollView, 
  StyleSheet, 
  Image, 
  Dimensions, 
  TouchableOpacity,
  Platform 
} from 'react-native';
import { 
  Menu, 
  Download, 
  Send, 
  ChevronRight,
  Star,
  Bot
} from 'lucide-react-native';
import { SPACING, RADIUS, SHADOWS } from '../constants/theme';
import { Typography } from '../components/common/Typography';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Chip } from '../components/common/Chip';
import { PROFILE, TECH_STACK, PROJECTS, SERVICES, PHILOSOPHY } from '../data/data';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { ScreenWrapper } from '../components/common/ScreenWrapper';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

import Animated, { 
  FadeInDown, 
  FadeInRight, 
  Layout, 
  FadeIn,
  SlideInUp
} from 'react-native-reanimated';

export const HomeScreen = ({ navigation }: any) => {
  const { colors, isDark } = useTheme();

  const header = (
    <Animated.View entering={SlideInUp.duration(600)} style={styles.header}>
      <TouchableOpacity 
        style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
        onPress={() => (navigation as any).openDrawer()}
      >
        <Menu size={24} color={colors.primary} />
      </TouchableOpacity>
      <View style={styles.headerTitleContainer}>
        <Typography variant="label" color={colors.textMuted}>Portfolio</Typography>
        <Typography variant="bodyBold" color={colors.text}>ADARSH.AI</Typography>
      </View>
      <TouchableOpacity 
        style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
        onPress={() => navigation.navigate('Settings')}
      >
        <Star size={24} color={colors.warning} fill={colors.warning + '20'} />
      </TouchableOpacity>
    </Animated.View>
  );

  const footer = (
    /* Floating AI Assistant Button */
    <Animated.View entering={FadeIn.delay(1000).duration(600)}>
      <TouchableOpacity 
        style={[styles.fab, { backgroundColor: colors.primary }]}
        onPress={() => navigation.navigate('AI Assistant')}
        activeOpacity={0.8}
      >
        <Bot size={28} color="#FFFFFF" />
        <View style={[styles.fabBadge, { backgroundColor: colors.success }]} />
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <ScreenWrapper header={header} footer={footer} contentContainerStyle={styles.scrollContent}>
        {/* Profile Section */}
        <Animated.View entering={FadeInDown.delay(200).duration(800)} style={styles.profileSection}>
          <View style={styles.profileInfo}>
            <Typography variant="body" color={colors.textSecondary}>Hello, I'm 👋</Typography>
            <Typography variant="h1" style={styles.name} color={colors.text}>{PROFILE.name}</Typography>
            <Typography variant="subtitle" color={colors.primary} style={styles.role}>
              Full Stack Developer
            </Typography>
            <Typography variant="caption" color={colors.textSecondary} style={styles.roleDetails}>
              AI Engineer | React Native Developer
            </Typography>
            <View style={styles.locationContainer}>
              <Typography variant="caption" color={colors.textMuted}>
                📍 {PROFILE.location}
              </Typography>
            </View>
          </View>
          <View style={styles.avatarContainer}>
            <View style={[styles.avatarOutline, { borderColor: colors.primary }]}>
              <Image 
                source={PROFILE.avatar} 
                style={styles.avatar} 
                resizeMode="cover"
              />
              <View style={[styles.onlineStatus, { backgroundColor: colors.success, borderColor: colors.background }]} />
            </View>
          </View>
        </Animated.View>

        {/* Action Buttons */}
        <Animated.View entering={FadeInDown.delay(400).duration(800)} style={styles.actionRow}>
          <Button 
            title="View Projects" 
            onPress={() => navigation.navigate('Projects')} 
            icon={ChevronRight} 
            style={styles.actionButton}
          />
          <Button 
            title="Contact Me" 
            onPress={() => navigation.navigate('Contact')} 
            variant="outline" 
            icon={Send} 
            style={styles.actionButton}
          />
        </Animated.View>

        {/* AI Chat Invitation Card - Enhanced */}
        <Animated.View entering={FadeInDown.delay(600).duration(800)}>
          <TouchableOpacity 
            style={styles.aiCardContainer} 
            onPress={() => navigation.navigate('AI Assistant')}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={[colors.primary, colors.accent]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.aiCard}
            >
              <View style={styles.aiCardContent}>
                <View style={styles.aiIconContainer}>
                  <Bot size={32} color="#FFFFFF" />
                </View>
                <View style={styles.aiTextContainer}>
                  <Typography variant="subtitle" color="#FFFFFF">Chat with my AI Assistant</Typography>
                  <Typography variant="caption" color="rgba(255,255,255,0.9)">
                    Ask me about projects, skills, or hiring
                  </Typography>
                </View>
                <View style={styles.aiSparkle}>
                  <ChevronRight size={24} color="#FFFFFF" />
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {/* Stats Section */}
        <View style={styles.statsGrid}>
          {[
            { label: 'Projects Built', value: PROFILE.stats.projects, color: colors.primary },
            { label: 'Technologies', value: PROFILE.stats.technologies, color: colors.accent },
            { label: 'AI Solutions', value: PROFILE.stats.aiSolutions, color: colors.success },
            { label: 'Mobile Apps', value: PROFILE.stats.mobileApps, color: colors.warning },
          ].map((stat, i) => (
            <Card 
              key={stat.label} 
              delay={800 + (i * 100)} 
              style={[styles.statCard, { backgroundColor: colors.card }]} 
              padding="lg"
            >
              <Typography variant="h2" color={stat.color}>{stat.value}</Typography>
              <Typography variant="caption" color={colors.textSecondary}>{stat.label}</Typography>
            </Card>
          ))}
        </View>

        {/* Tech Stack Preview */}
        <Animated.View entering={FadeInRight.delay(1400).duration(800)}>
          <View style={styles.sectionHeader}>
            <Typography variant="h3" color={colors.text}>Tech Stack Overview</Typography>
            <TouchableOpacity onPress={() => navigation.navigate('Skills')}>
              <Typography variant="bodyBold" color={colors.primary}>View All</Typography>
            </TouchableOpacity>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            contentContainerStyle={styles.techStackContent}
          >
            {TECH_STACK.slice(0, 8).map((tech, index) => (
              <Card 
                key={index} 
                variant="outlined" 
                animate={false} 
                style={[styles.techChip, { backgroundColor: colors.card, borderColor: colors.border }]} 
                padding="sm"
              >
                <Typography variant="bodyBold" color={colors.text}>{tech.name}</Typography>
              </Card>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Core Services Section */}
        <Animated.View entering={FadeInDown.delay(1000).duration(800)}>
          <View style={styles.sectionHeader}>
            <Typography variant="h3" color={colors.text}>Core Services</Typography>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            contentContainerStyle={styles.servicesContent}
          >
            {SERVICES.map((service, i) => (
              <Card 
                key={service.id} 
                delay={1100 + (i * 150)}
                style={[styles.serviceCard, { backgroundColor: colors.card, borderColor: colors.border }]} 
                variant="outlined"
                padding="lg"
              >
                <View style={[styles.serviceIconContainer, { backgroundColor: colors.primary + '10' }]}>
                  {/* Using dynamic icon names from data, mapped to Lucide */}
                  <Bot size={24} color={colors.primary} />
                </View>
                <Typography variant="bodyBold" color={colors.text} style={styles.serviceTitle}>{service.title}</Typography>
                <Typography variant="caption" color={colors.textSecondary}>{service.description}</Typography>
              </Card>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Philosophy Section */}
        <Animated.View entering={FadeInDown.delay(1200).duration(800)}>
          <View style={styles.sectionHeader}>
            <Typography variant="h3" color={colors.text}>Engineering Philosophy</Typography>
          </View>
          {PHILOSOPHY.map((item, i) => (
            <Card 
              key={i} 
              delay={1300 + (i * 150)}
              style={[styles.philosophyCard, { backgroundColor: colors.surface }]} 
              variant="flat"
              padding="md"
            >
              <View style={styles.philosophyContent}>
                <View style={[styles.philosophyDot, { backgroundColor: colors.primary }]} />
                <View style={{ flex: 1 }}>
                  <Typography variant="bodyBold" color={colors.text}>{item.title}</Typography>
                  <Typography variant="caption" color={colors.textSecondary}>{item.description}</Typography>
                </View>
              </View>
            </Card>
          ))}
        </Animated.View>

        {/* Featured Projects */}
        <Animated.View entering={FadeInDown.delay(1600).duration(800)}>
          <View style={styles.sectionHeader}>
            <Typography variant="h3" color={colors.text}>Featured Projects</Typography>
            <TouchableOpacity onPress={() => navigation.navigate('Projects')}>
              <Typography variant="bodyBold" color={colors.primary}>View All</Typography>
            </TouchableOpacity>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            contentContainerStyle={styles.projectsContent}
            snapToInterval={SCREEN_WIDTH * 0.7 + SPACING.md}
            decelerationRate="fast"
          >
            {PROJECTS.slice(0, 3).map((project, i) => (
              <Card 
                key={project.id} 
                delay={1800 + (i * 200)}
                style={[styles.projectCard, { backgroundColor: colors.card }]} 
                padding="none"
                onPress={() => navigation.navigate('ProjectDetails', { projectId: project.id })}
              >
                <Image source={{ uri: project.image }} style={styles.projectImage} />
                <View style={[styles.projectBadge, { backgroundColor: colors.primary }]}>
                  <Typography variant="label" color="#FFFFFF" style={{ fontSize: 10 }}>{project.category}</Typography>
                </View>
                <View style={styles.projectInfo}>
                  <Typography variant="bodyBold" numberOfLines={1} color={colors.text}>{project.title}</Typography>
                  <Typography variant="caption" color={colors.textSecondary} numberOfLines={2} style={styles.projectDesc}>
                    {project.description}
                  </Typography>
                </View>
              </Card>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Premium Quote Banner */}
        <Animated.View entering={FadeInDown.delay(2000).duration(800)}>
          <LinearGradient
            colors={[colors.primary, colors.accent]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.quoteBanner}
          >
            <Typography variant="bodyBold" color="#FFFFFF" style={styles.quoteText}>
              "Crafting intelligent solutions with code, AI, and creativity."
            </Typography>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=500&auto=format&fit=crop' }} 
              style={styles.quoteImage} 
            />
          </LinearGradient>
        </Animated.View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: SPACING.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  badge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#6366f1',
    borderWidth: 2,
  },
  profileSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.md,
  },
  profileInfo: {
    flex: 1,
    paddingRight: SPACING.md,
  },
  name: {
    marginTop: SPACING.xs,
  },
  role: {
    marginTop: 4,
  },
  roleDetails: {
    marginTop: 2,
  },
  locationContainer: {
    marginTop: SPACING.sm,
  },
  avatarContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarOutline: {
    width: 110,
    height: 110,
    borderRadius: 55,
    padding: 2,
    borderWidth: 2,
    backgroundColor: 'transparent',
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 53,
  },
  onlineStatus: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 3,
  },
  headerTitleContainer: {
    alignItems: 'center',
  },
  fab: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 100 : 80,
    right: 20,
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.medium,
    elevation: 8,
    zIndex: 999,
  },
  fabBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  actionRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING.lg,
  },
  actionButton: {
    flex: 1,
  },
  aiCardContainer: {
    marginTop: SPACING.xl,
  },
  aiCard: {
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    ...SHADOWS.medium,
  },
  aiCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  aiIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiTextContainer: {
    flex: 1,
  },
  aiSparkle: {
    position: 'absolute',
    top: -10,
    right: -10,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    marginTop: SPACING.xl,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.xxl,
    marginBottom: SPACING.md,
  },
  techStackContent: {
    paddingRight: SPACING.lg,
  },
  techChip: {
    marginRight: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  projectsContent: {
    paddingRight: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  servicesContent: {
    paddingRight: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  serviceCard: {
    width: 200,
    marginRight: SPACING.md,
    height: 180,
  },
  serviceIconContainer: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  serviceTitle: {
    marginBottom: 4,
  },
  philosophyCard: {
    marginBottom: SPACING.sm,
  },
  philosophyContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
  },
  philosophyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 6,
  },
  projectCard: {
    width: SCREEN_WIDTH * 0.7,
    marginRight: SPACING.md,
    overflow: 'hidden',
  },
  projectImage: {
    width: '100%',
    height: 140,
  },
  projectInfo: {
    padding: SPACING.md,
  },
  projectBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    zIndex: 1,
  },
  projectDesc: {
    marginTop: 4,
    lineHeight: 18,
  },
  projectTechRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: SPACING.sm,
  },
  quoteBanner: {
    marginTop: SPACING.xxl,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  quoteText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    fontStyle: 'italic',
    zIndex: 1,
  },
  quoteImage: {
    position: 'absolute',
    right: -20,
    bottom: -20,
    width: 150,
    height: 150,
    opacity: 0.2,
    transform: [{ rotate: '-15deg' }],
  },
});
