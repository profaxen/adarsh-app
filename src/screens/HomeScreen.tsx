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
  ChevronRight,
  Bot,
  Cpu,
  Smartphone,
  Layers,
  Zap,
  CheckCircle2,
  Moon,
  Sun,
  Sparkles,
  Brain
} from 'lucide-react-native';
import { SPACING, RADIUS, SHADOWS } from '../constants/theme';
import { Typography } from '../components/common/Typography';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { PROFILE, TECH_STACK, PROJECTS, SERVICES, PHILOSOPHY, TESTIMONIALS } from '../data/data';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { ScreenWrapper } from '../components/common/ScreenWrapper';

import Animated, { 
  useSharedValue,
  useAnimatedStyle,
  useAnimatedScrollHandler,
  interpolate,
  FadeInDown,
  FadeInRight,
  FadeIn,
  SlideInUp,
  ZoomIn,
  withSpring,
  withDelay,
  withTiming,
  withRepeat,
  withSequence,
  Layout
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const HomeScreen = ({ navigation }: any) => {
  const { colors, isDark, toggleTheme } = useTheme();

  // Animated values for parallax and entrance
  const scrollY = useSharedValue(0);
  const fabY = useSharedValue(0);
  const statsFloatY = useSharedValue(0);

  React.useEffect(() => {
    fabY.value = withRepeat(
      withSequence(
        withTiming(-10, { duration: 1500 }),
        withTiming(0, { duration: 1500 })
      ),
      -1
    );

    statsFloatY.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 2000 }),
        withTiming(0, { duration: 2000 })
      ),
      -1,
      true
    );
  }, []);

  const fabStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: fabY.value }],
  }));

  const getStatCardStyle = (index: number) => {
    return useAnimatedStyle(() => {
      const translateY = interpolate(
        statsFloatY.value,
        [0, 1],
        [0, index % 2 === 0 ? -6 : 6]
      );
      return {
        transform: [{ translateY }],
      };
    });
  };

  const scrollHandler = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  const header = (
    <Animated.View entering={SlideInUp.duration(800)} style={styles.header}>
      <TouchableOpacity 
        style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
        onPress={() => (navigation as any).openDrawer()}
      >
        <Menu size={22} color={colors.primary} />
      </TouchableOpacity>
      <View style={styles.headerTitleContainer}>
        <Typography variant="label" color={colors.textMuted} style={{ fontSize: 10, letterSpacing: 2 }}>ENGINEER</Typography>
        <Typography variant="bodyBold" color={colors.text} style={{ fontSize: 18 }}>ADARSH<Typography color={colors.primary}>.AI</Typography></Typography>
      </View>
      <TouchableOpacity 
        style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
        onPress={toggleTheme}
      >
        {isDark ? ( 
          <Sun size={20} color="#FBBF24" />
        ) : (
          <Moon size={20} color={colors.primary} />
        )}
      </TouchableOpacity>
    </Animated.View>
  );

  const heroImageStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateY: interpolate(scrollY.value, [0, 200], [0, -20]) },
        { scale: interpolate(scrollY.value, [-100, 0, 100], [1.1, 1, 0.95]) }
      ],
    };
  });

  return (
    <View style={{ flex: 1 }}>
      <ScreenWrapper 
        header={header} 
        contentContainerStyle={styles.scrollContent}
        scrollViewProps={{
          onScroll: scrollHandler
        }}
      >
        {/* Hero Section */}
        <Animated.View 
          entering={FadeInDown.delay(200).duration(800)} 
          style={styles.heroSection}
        >
          <View style={styles.heroContent}>
            <View style={styles.heroTextContainer}>
              <Animated.View entering={FadeInRight.delay(400).duration(800)}>
                <Typography variant="label" color={colors.primary} style={styles.greeting}>
                  <Sparkles size={12} color={colors.primary} /> Crafting Intelligent Systems
                </Typography>
              </Animated.View>
              <Typography variant="h1" style={styles.name} color={colors.text}>
                {PROFILE.name}
              </Typography>
              
              {/* Creative Focus Badges */}
              <View style={styles.focusContainer}>
                {[
                  { label: 'AI', icon: Brain, color: colors.primary },
                  { label: 'Full Stack', icon: Layers, color: colors.secondary },
                  { label: 'Mobile', icon: Smartphone, color: colors.success },
                ].map((item, i) => (
                  <Animated.View 
                    key={i} 
                    entering={FadeInRight.delay(600 + (i * 100)).duration(600)}
                    style={[styles.focusBadge, { backgroundColor: item.color + '15', borderColor: item.color + '30' }]}
                  >
                    <item.icon size={12} color={item.color} />
                    <Typography variant="label" color={item.color} style={styles.focusLabel}>{item.label}</Typography>
                  </Animated.View>
                ))}
              </View>

              <Typography variant="body" color={colors.textSecondary} style={styles.heroSummary}>
                Engineering high-performance systems with a technical precision and product-driven mindset.
              </Typography>
            </View>
            
            <Animated.View style={[styles.heroAvatarContainer, heroImageStyle]}>
              <LinearGradient
                colors={colors.gradients.primary}
                style={styles.heroAvatarBorder}
              >
                <View style={[styles.heroAvatarInner, { backgroundColor: colors.card }]}>
                  <Image source={PROFILE.avatar} style={styles.heroAvatar} />
                </View>
                <View style={[styles.onlineIndicator, { backgroundColor: colors.success }]} />
              </LinearGradient>
              
              {/* Decorative elements */}
              <Animated.View 
                entering={FadeIn.delay(800)}
                style={[styles.decoCircle, { borderColor: colors.primary + '20', top: -10, right: -10 }]} 
              />
              <Animated.View 
                entering={FadeIn.delay(1000)}
                style={[styles.decoCircle, { borderColor: colors.primary + '20', bottom: -5, left: -20, width: 40, height: 40 }]} 
              />
            </Animated.View>
          </View>

          <View style={styles.heroActionRow}>
            <Button 
              title="Explore Work" 
              onPress={() => navigation.navigate('Projects')} 
              variant="premium"
              icon={ChevronRight} 
              iconPosition="right"
              style={styles.heroButton}
            />
            <Button 
              title="Contact" 
              onPress={() => navigation.navigate('Contact')} 
              variant="outline" 
              style={[styles.heroButton, { maxWidth: 120 }]}
            />
          </View>
        </Animated.View>

        {/* Premium Stats Section */}
        <View style={styles.statsContainer}>
          <Animated.View entering={FadeInDown.delay(300).duration(800)} style={styles.statsHeader}>
            <Typography variant="label" color={colors.primary} style={{ letterSpacing: 4 }}>METRICS</Typography>
            <Typography variant="h3" color={colors.text}>Impact in Numbers</Typography>
          </Animated.View>
          
          <View style={styles.statsGrid}>
            {[
              { label: 'AI Solutions', value: PROFILE.stats.aiSolutions, color: colors.primary, icon: Brain, gradient: colors.gradients.royal },
              { label: 'Projects', value: PROFILE.stats.projects, color: colors.secondary, icon: Zap, gradient: colors.gradients.sky },
              { label: 'Tech Stack', value: PROFILE.stats.technologies, color: colors.success, icon: Cpu, gradient: colors.gradients.success },
              { label: 'Mobile Apps', value: PROFILE.stats.mobileApps, color: colors.accent, icon: Smartphone, gradient: colors.gradients.accent },
            ].map((stat, i) => (
              <Animated.View 
                key={stat.label} 
                entering={FadeInDown.delay(400 + (i * 100)).duration(800)}
                style={styles.statCardWrapper}
              >
                <Animated.View style={getStatCardStyle(i)}>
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
                    
                    {/* Background Pattern for "Fullness" */}
                    <View style={[styles.statBgIcon, { opacity: 0.03 }]}>
                      <stat.icon size={80} color={stat.color} />
                    </View>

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
              </Animated.View>
            ))}
          </View>
        </View>

        {/* AI Assistant Banner */}
        <Animated.View entering={FadeInDown.duration(800).delay(800)}>
          <Card 
            variant="glass" 
            style={styles.aiBanner} 
            padding="lg"
            onPress={() => navigation.navigate('AI Assistant')}
          >
            <LinearGradient
              colors={[colors.primary + '10', 'transparent']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.aiBannerContent}>
              <View style={[styles.aiBannerIcon, { backgroundColor: colors.primary }]}>
                <Bot size={28} color="#FFFFFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Typography variant="h4" color={colors.text}>AI Assistant</Typography>
                <Typography variant="caption" color={colors.textSecondary}>
                  Instant professional insights.
                </Typography>
              </View>
              <TouchableOpacity 
                style={[styles.aiBannerBadge, { backgroundColor: colors.primary }]}
                onPress={() => navigation.navigate('AI Assistant')}
              >
                <Typography variant="small" color="#FFFFFF" style={{ fontWeight: '700' }}>ASK</Typography>
              </TouchableOpacity>
            </View>
          </Card>
        </Animated.View>

        {/* Core Services */}
        <Animated.View entering={FadeInDown.delay(1000).duration(800)} style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <View>
              <Typography variant="label" color={colors.primary} style={{ letterSpacing: 4, marginBottom: 4 }}>SERVICES</Typography>
              <Typography variant="h3" color={colors.text}>Core Expertise</Typography>
            </View>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            contentContainerStyle={styles.servicesScroll}
            snapToInterval={280 + SPACING.md}
            decelerationRate="fast"
          >
            {SERVICES.map((service, i) => (
              <Animated.View
                key={service.id}
                entering={ZoomIn.delay(1100 + (i * 100)).duration(600).springify()}
              >
                <Card 
                  variant="glass"
                  style={[styles.serviceCard, SHADOWS.medium]} 
                  padding="none"
                >
                  <LinearGradient
                    colors={[
                      i === 0 ? colors.gradients.royal[0] : i === 1 ? colors.gradients.sky[0] : i === 2 ? colors.gradients.sunset[0] : colors.gradients.success[0],
                      'transparent'
                    ]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[StyleSheet.absoluteFill, { opacity: 0.05 }]}
                  />
                  <View style={styles.serviceCardContent}>
                    <LinearGradient
                      colors={
                        i === 0 ? colors.gradients.royal : i === 1 ? colors.gradients.sky : i === 2 ? colors.gradients.sunset : colors.gradients.success
                      }
                      style={styles.serviceIconContainer}
                    >
                      {service.id === 's1' ? <Brain size={22} color="#FFF" /> :
                       service.id === 's2' ? <Layers size={22} color="#FFF" /> :
                       service.id === 's3' ? <Smartphone size={22} color="#FFF" /> :
                       <Zap size={22} color="#FFF" />}
                    </LinearGradient>
                    
                    <Typography variant="h4" color={colors.text} style={styles.serviceTitle}>{service.title}</Typography>
                    <Typography variant="caption" color={colors.textSecondary} style={{ lineHeight: 20 }}>
                      {service.description}
                    </Typography>
                    
                    <View style={styles.serviceFooter}>
                      <View style={[styles.serviceLine, { backgroundColor: colors.border }]} />
                      <TouchableOpacity 
                        style={styles.serviceAction}
                        onPress={() => navigation.navigate('ServiceDetail', { serviceId: service.id })}
                      >
                        <Typography variant="small" color={colors.primary} style={{ fontWeight: '700' }}>DISCOVER</Typography>
                        <ChevronRight size={14} color={colors.primary} />
                      </TouchableOpacity>
                    </View>
                  </View>
                </Card>
              </Animated.View>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Engineering DNA */}
        <Animated.View entering={FadeInDown.delay(1400).duration(800)} style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <View>
              <Typography variant="h3" color={colors.text}>Engineering DNA</Typography>
              <Typography variant="caption" color={colors.textMuted}>Core architectural principles</Typography>
            </View>
          </View>
          <View style={styles.philosophyGrid}>
            {PHILOSOPHY.map((item, i) => (
              <Animated.View
                key={i}
                entering={FadeInDown.delay(1500 + (i * 150)).duration(600).springify()}
                style={{ flex: 1 }}
              >
                <Card 
                  variant="glass"
                  style={[styles.philosophyCard, SHADOWS.soft]} 
                  padding="lg"
                >
                  <View style={styles.philosophyHeader}>
                    <View style={[styles.philosophyIcon, { backgroundColor: colors.primary + '15' }]}>
                      <CheckCircle2 size={18} color={colors.primary} />
                    </View>
                    <Typography variant="bodyBold" color={colors.text}>{item.title}</Typography>
                  </View>
                  <Typography variant="caption" color={colors.textSecondary} style={{ marginTop: SPACING.sm }}>
                    {item.description}
                  </Typography>
                </Card>
              </Animated.View>
            ))}
          </View>
        </Animated.View>

        {/* Why Work With Me Section */}
        <Animated.View entering={FadeInDown.delay(1600)} style={styles.sectionContainer}>
          <Card variant="premium" padding="none" style={styles.whyMeCard}>
            <LinearGradient
              colors={colors.gradients.premium}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.whyMeGradient}
            >
              <View style={styles.whyMeContent}>
                <Typography variant="h3" color="#FFFFFF" style={{ marginBottom: 8 }}>Why Work With Me?</Typography>
                <Typography variant="body" color="rgba(255,255,255,0.7)" style={{ marginBottom: 20 }}>
                  I bridge the gap between complex engineering and elegant user experiences.
                </Typography>
                
                <View style={styles.benefitList}>
                  {[
                    { title: 'High Performance', desc: 'Optimized for speed and efficiency.' },
                    { title: 'Reliable & Secure', desc: 'Production-ready architecture.' },
                    { title: 'AI Integrated', desc: 'Cutting-edge intelligence built-in.' },
                  ].map((benefit, idx) => (
                    <View key={idx} style={styles.benefitItem}>
                      <View style={styles.benefitIconBox}>
                        <Zap size={14} color={colors.accent} />
                      </View>
                      <View>
                        <Typography variant="bodyBold" color="#FFFFFF" style={{ fontSize: 14 }}>{benefit.title}</Typography>
                        <Typography variant="small" color="rgba(255,255,255,0.5)">{benefit.desc}</Typography>
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            </LinearGradient>
          </Card>
        </Animated.View>

        {/* Featured Projects */}
        <Animated.View entering={FadeInDown.delay(1800)} style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <View>
              <Typography variant="h3" color={colors.text}>Featured Masterpieces</Typography>
              <Typography variant="caption" color={colors.textMuted}>Selected professional case studies</Typography>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('Projects')} style={styles.viewAllBtn}>
              <Typography variant="bodyBold" color={colors.primary}>View Gallery</Typography>
            </TouchableOpacity>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            contentContainerStyle={styles.projectsScroll}
            snapToInterval={SCREEN_WIDTH * 0.85 + SPACING.md}
            decelerationRate="fast"
          >
            {PROJECTS.slice(0, 3).map((project, i) => (
              <Card 
                key={project.id} 
                delay={2000 + (i * 200)}
                style={styles.projectCard} 
                padding="none"
                onPress={() => navigation.navigate('ProjectDetails', { projectId: project.id })}
              >
                <Image source={{ uri: project.image }} style={styles.projectImage} />
                <LinearGradient
                  colors={['transparent', 'rgba(2, 6, 23, 0.95)']}
                  style={styles.projectOverlay}
                >
                  <View style={styles.projectBadge}>
                    <Typography variant="label" color="#FFF" style={{ fontSize: 9, letterSpacing: 1 }}>{project.category}</Typography>
                  </View>
                  <View style={styles.projectContent}>
                    <Typography variant="h3" color="#FFF">{project.title}</Typography>
                    <View style={styles.projectTechRow}>
                      {project.tech.slice(0, 3).map((t, idx) => (
                        <View key={idx} style={styles.miniTechBadge}>
                          <Typography variant="small" color="rgba(255,255,255,0.7)" style={{ fontSize: 10 }}>{t}</Typography>
                        </View>
                      ))}
                      {project.tech.length > 3 && (
                        <Typography variant="small" color="rgba(255,255,255,0.5)">+{project.tech.length - 3}</Typography>
                      )}
                    </View>
                  </View>
                </LinearGradient>
              </Card>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Industry Impact */}
        <Animated.View entering={FadeInDown.delay(2200)} style={[styles.sectionContainer, { marginBottom: 120 }]}>
          <View style={styles.sectionHeader}>
            <View>
              <Typography variant="h3" color={colors.text}>Industry Impact</Typography>
              <Typography variant="caption" color={colors.textMuted}>Professional validation</Typography>
            </View>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            contentContainerStyle={styles.testimonialsScroll}
            snapToInterval={300 + SPACING.md}
            decelerationRate="fast"
          >
            {TESTIMONIALS.map((t, i) => (
              <Card 
                key={t.id} 
                variant="premium" 
                delay={2300 + (i * 200)}
                style={styles.testimonialCard} 
                padding="lg"
              >
                <Typography variant="body" italic style={[styles.testimonialContent, { color: colors.textSecondary }]}>
                  "{t.content}"
                </Typography>
                <View style={styles.testimonialFooter}>
                  <LinearGradient
                    colors={colors.gradients.primary}
                    style={styles.testimonialAvatar}
                  >
                    <Typography variant="bodyBold" color="#FFFFFF">{t.name.charAt(0)}</Typography>
                  </LinearGradient>
                  <View>
                    <Typography variant="bodyBold" color={colors.text}>{t.name}</Typography>
                    <Typography variant="small" color={colors.textMuted}>{t.role}</Typography>
                  </View>
                </View>
              </Card>
            ))}
          </ScrollView>
        </Animated.View>
      </ScreenWrapper>

      {/* Floating AI Assistant FAB */}
      <Animated.View 
        entering={ZoomIn.delay(2500).duration(600)}
        style={styles.fabContainer}
      >
        <Animated.View style={fabStyle}>
          <TouchableOpacity 
            activeOpacity={0.9}
            onPress={() => navigation.navigate('AI Assistant')}
            style={[styles.fab, SHADOWS.premium]}
          >
            <LinearGradient
              colors={colors.gradients.primary}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.fabIconContainer}>
              <Bot size={34} color="#FFFFFF" />
              <Animated.View 
                entering={ZoomIn.delay(3000)}
                style={styles.fabPulse} 
              />
            </View>
            <View style={[styles.fabDot, { backgroundColor: colors.success }]} />
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    </View>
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
    paddingHorizontal: SPACING.lg,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  headerTitleContainer: {
    alignItems: 'center',
  },
  heroSection: {
    marginTop: SPACING.md,
    paddingVertical: SPACING.md,
  },
  heroContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroTextContainer: {
    flex: 1,
    paddingRight: SPACING.md,
  },
  greeting: {
    marginBottom: SPACING.xs,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  name: {
    marginBottom: SPACING.xs,
  },
  focusContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginVertical: SPACING.md,
  },
  focusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
    borderWidth: 1,
  },
  focusLabel: {
    marginLeft: 4,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  heroSummary: {
    lineHeight: 22,
    opacity: 0.9,
  },
  heroAvatarContainer: {
    position: 'relative',
    zIndex: 1,
  },
  heroAvatarBorder: {
    width: 130,
    height: 130,
    borderRadius: 65,
    padding: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroAvatarInner: {
    width: '100%',
    height: '100%',
    borderRadius: 62,
    padding: 2,
  },
  heroAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: 60,
  },
  decoCircle: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1,
    zIndex: -1,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 4,
    borderColor: '#FFF',
  },
  heroActionRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING.xl,
  },
  heroButton: {
    flex: 1,
  },
  statsContainer: {
    marginTop: SPACING.xxl,
  },
  statsHeader: {
    marginBottom: SPACING.lg,
    alignItems: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  statCardWrapper: {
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
  statBgIcon: {
    position: 'absolute',
    right: -10,
    bottom: -10,
    zIndex: -1,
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
  aiBanner: {
    marginTop: SPACING.xl,
  },
  aiBannerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  aiBannerIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiBannerBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.sm,
  },
  sectionContainer: {
    marginTop: SPACING.xxxl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: SPACING.lg,
  },
  servicesScroll: {
    paddingRight: SPACING.lg,
  },
  serviceCard: {
    width: 280,
    marginRight: SPACING.md,
    height: 240,
  },
  serviceCardContent: {
    padding: SPACING.xl,
    flex: 1,
    justifyContent: 'space-between',
  },
  serviceIconContainer: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.lg,
  },
  serviceTitle: {
    marginBottom: SPACING.xs,
    fontSize: 18,
  },
  serviceFooter: {
    marginTop: 'auto',
  },
  serviceLine: {
    height: 1,
    width: '100%',
    marginBottom: SPACING.md,
  },
  serviceAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  philosophyGrid: {
    gap: SPACING.md,
  },
  philosophyCard: {
    width: '100%',
  },
  philosophyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  philosophyIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  whyMeCard: {
    marginTop: SPACING.lg,
    overflow: 'hidden',
  },
  whyMeGradient: {
    padding: SPACING.xl,
  },
  whyMeContent: {
    gap: SPACING.xs,
  },
  benefitList: {
    gap: SPACING.md,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  benefitIconBox: {
    width: 32,
    height: 32,
    borderRadius: RADIUS.sm,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewAllBtn: {
    paddingBottom: 4,
  },
  projectsScroll: {
    paddingRight: SPACING.lg,
  },
  projectCard: {
    width: SCREEN_WIDTH * 0.85,
    height: 240,
    marginRight: SPACING.md,
    borderRadius: RADIUS.xl,
  },
  projectImage: {
    width: '100%',
    height: '100%',
  },
  projectOverlay: {
    ...StyleSheet.absoluteFillObject,
    padding: SPACING.lg,
    justifyContent: 'flex-end',
  },
  projectBadge: {
    position: 'absolute',
    top: SPACING.md,
    right: SPACING.md,
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.xs,
  },
  projectContent: {
    gap: 8,
  },
  projectTechRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  miniTechBadge: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  testimonialsScroll: {
    paddingRight: SPACING.lg,
  },
  testimonialCard: {
    width: 300,
    marginRight: SPACING.md,
  },
  testimonialContent: {
    fontSize: 14,
    lineHeight: 22,
    marginBottom: SPACING.lg,
  },
  testimonialFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  testimonialAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fabContainer: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    zIndex: 100,
  },
  fab: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  fabDot: {
    position: 'absolute',
    top: 15,
    right: 15,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  fabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  fabPulse: {
    position: 'absolute',
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    zIndex: -1,
  },
});
