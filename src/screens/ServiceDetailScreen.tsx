import React from 'react';
import { 
  StyleSheet, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  Dimensions, 
  Platform 
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { ScreenWrapper } from '../components/common/ScreenWrapper';
import { Typography } from '../components/common/Typography';
import { Card } from '../components/common/Card';
import { SPACING, RADIUS, SHADOWS } from '../constants/theme';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { 
  FadeInDown, 
  FadeInUp, 
  SlideInRight,
  ZoomIn
} from 'react-native-reanimated';
import { 
  ChevronLeft, 
  Zap, 
  CheckCircle2, 
  ArrowRight,
  Brain,
  Layers,
  Smartphone,
  Server,
  Code,
  Globe,
  Shield,
  BarChart3
} from 'lucide-react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const SERVICE_DATA: Record<string, any> = {
  's1': {
    title: 'Custom AI Integration',
    icon: Brain,
    gradient: ['#6366F1', '#8B5CF6'],
    tagline: 'Intelligent systems for modern problems.',
    overview: 'I bridge the gap between cutting-edge AI research and practical business applications. By leveraging Large Language Models (LLMs) and Computer Vision, I build systems that can see, hear, and understand.',
    features: [
      { title: 'LLM Orchestration', desc: 'Custom RAG pipelines and agentic workflows.' },
      { title: 'Computer Vision', desc: 'Real-time object detection and image analysis.' },
      { title: 'Predictive Models', desc: 'Data-driven forecasting and risk assessment.' },
    ],
    process: [
      { step: '01', title: 'Consultation', desc: 'Identifying AI opportunities in your workflow.' },
      { step: '02', title: 'Data Prep', desc: 'Structuring datasets for optimal model performance.' },
      { step: '03', title: 'Architecture', desc: 'Designing the AI pipeline and integration points.' },
      { step: '04', title: 'Deployment', desc: 'Scaling the solution in a production environment.' },
    ]
  },
  's2': {
    title: 'Full Stack Architecture',
    icon: Layers,
    gradient: ['#0EA5E9', '#2563EB'],
    tagline: 'Scalable, performant, and secure web platforms.',
    overview: 'Building modern web applications requires more than just code. It requires a deep understanding of architecture, performance optimization, and user psychology.',
    features: [
      { title: 'Modern Frontend', desc: 'Responsive, accessible interfaces with React/Next.js.' },
      { title: 'Robust Backend', desc: 'Scalable microservices with Node.js and FastAPI.' },
      { title: 'Database Design', desc: 'High-throughput SQL and NoSQL architectures.' },
    ],
    process: [
      { step: '01', title: 'Discovery', desc: 'Mapping user journeys and technical requirements.' },
      { step: '02', title: 'Prototyping', desc: 'Rapid validation of core concepts and UI/UX.' },
      { step: '03', title: 'Development', desc: 'Iterative building with clean, modular code.' },
      { step: '04', title: 'Optimization', desc: 'Fine-tuning for speed, SEO, and accessibility.' },
    ]
  },
  's3': {
    title: 'Mobile App Engineering',
    icon: Smartphone,
    gradient: ['#F43F5E', '#EA580C'],
    tagline: 'High-fidelity cross-platform experiences.',
    overview: 'I specialize in creating mobile applications that feel native on every platform. Using React Native and Flutter, I deliver smooth, high-performance apps with a single codebase.',
    features: [
      { title: 'Native Performance', desc: 'Optimized bridge and native module integration.' },
      { title: 'Offline-First', desc: 'Robust data persistence and sync strategies.' },
      { title: 'Intuitive UX', desc: 'Butter-smooth animations and gestures.' },
    ],
    process: [
      { step: '01', title: 'UI/UX Design', desc: 'Mobile-first design language and prototyping.' },
      { step: '02', title: 'Core Logic', desc: 'Building the cross-platform engine and state.' },
      { step: '03', title: 'Integration', desc: 'Connecting to cloud services and local APIs.' },
      { step: '04', title: 'App Store', desc: 'Preparing and managing the deployment pipeline.' },
    ]
  },
  's4': {
    title: 'Backend & API Design',
    icon: Server,
    gradient: ['#10B981', '#059669'],
    tagline: 'The backbone of resilient digital products.',
    overview: 'Engineering high-throughput, low-latency APIs that power complex ecosystems. I focus on security, reliability, and developer-friendly documentation.',
    features: [
      { title: 'REST & GraphQL', desc: 'Flexible, high-performance API architectures.' },
      { title: 'Cloud-Native', desc: 'Serverless and containerized deployments.' },
      { title: 'System Security', desc: 'Advanced authentication and data protection.' },
    ],
    process: [
      { step: '01', title: 'Analysis', desc: 'Defining data models and throughput needs.' },
      { step: '02', title: 'Design', desc: 'Architecting for horizontal and vertical scale.' },
      { step: '03', title: 'Implementation', desc: 'Building with strict typing and unit tests.' },
      { step: '04', title: 'Monitoring', desc: 'Setting up observability and alert systems.' },
    ]
  }
};

export const ServiceDetailScreen = ({ route, navigation }: any) => {
  const { serviceId } = route.params;
  const { colors } = useTheme();
  const data = SERVICE_DATA[serviceId] || SERVICE_DATA['s1'];

  const header = (
    <View style={styles.header}>
      <TouchableOpacity 
        style={[styles.backButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
        onPress={() => navigation.goBack()}
      >
        <ChevronLeft size={22} color={colors.text} />
      </TouchableOpacity>
      <Typography variant="h3" color={colors.text}>Service Details</Typography>
      <View style={{ width: 44 }} />
    </View>
  );

  return (
    <ScreenWrapper header={header}>
      <View style={styles.container}>
        {/* Hero Card */}
        <Animated.View entering={FadeInDown.duration(800)}>
          <Card variant="premium" padding="none" style={styles.heroCard}>
            <LinearGradient
              colors={data.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.heroGradient}
            >
              <View style={styles.heroContent}>
                <View style={styles.iconContainer}>
                  <data.icon size={32} color="#FFFFFF" />
                </View>
                <Typography variant="h2" color="#FFFFFF" style={styles.heroTitle}>{data.title}</Typography>
                <Typography variant="body" color="rgba(255,255,255,0.8)" style={styles.heroTagline}>
                  {data.tagline}
                </Typography>
              </View>
            </LinearGradient>
          </Card>
        </Animated.View>

        {/* Overview */}
        <Animated.View entering={FadeInDown.delay(200).duration(800)} style={styles.section}>
          <Typography variant="h3" color={colors.text} style={styles.sectionTitle}>Overview</Typography>
          <Typography variant="body" color={colors.textSecondary} style={styles.overviewText}>
            {data.overview}
          </Typography>
        </Animated.View>

        {/* Key Features */}
        <Animated.View entering={FadeInDown.delay(400).duration(800)} style={styles.section}>
          <Typography variant="h3" color={colors.text} style={styles.sectionTitle}>Key Capabilities</Typography>
          <View style={styles.featureGrid}>
            {data.features.map((feature: any, idx: number) => (
              <Card key={idx} variant="glass" padding="lg" style={styles.featureCard}>
                <View style={[styles.featureIcon, { backgroundColor: data.gradient[0] + '20' }]}>
                  <Zap size={18} color={data.gradient[0]} />
                </View>
                <Typography variant="bodyBold" color={colors.text} style={{ marginBottom: 4 }}>{feature.title}</Typography>
                <Typography variant="caption" color={colors.textSecondary}>{feature.desc}</Typography>
              </Card>
            ))}
          </View>
        </Animated.View>

        {/* Process */}
        <Animated.View entering={FadeInDown.delay(600).duration(800)} style={styles.section}>
          <Typography variant="h3" color={colors.text} style={styles.sectionTitle}>Development Process</Typography>
          <View style={styles.processContainer}>
            {data.process.map((item: any, idx: number) => (
              <View key={idx} style={styles.processItem}>
                <View style={styles.processNumberContainer}>
                  <Typography variant="h2" color={colors.primary} style={styles.processNumber}>{item.step}</Typography>
                  {idx < data.process.length - 1 && <View style={[styles.processLine, { backgroundColor: colors.border }]} />}
                </View>
                <View style={styles.processInfo}>
                  <Typography variant="bodyBold" color={colors.text}>{item.title}</Typography>
                  <Typography variant="caption" color={colors.textSecondary}>{item.desc}</Typography>
                </View>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* CTA */}
        <Animated.View entering={ZoomIn.delay(800).duration(600)} style={styles.ctaContainer}>
          <Card variant="premium" padding="lg" style={styles.ctaCard}>
            <LinearGradient
              colors={['#1E293B', '#0F172A']}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.ctaContent}>
              <Typography variant="h4" color="#FFFFFF">Ready to start a project?</Typography>
              <Typography variant="caption" color="rgba(255,255,255,0.6)" style={{ marginBottom: SPACING.md }}>
                Let's discuss how I can help you build something extraordinary.
              </Typography>
              <TouchableOpacity 
                style={[styles.ctaButton, { backgroundColor: colors.primary }]}
                onPress={() => navigation.navigate('Contact')}
              >
                <Typography variant="bodyBold" color="#FFFFFF">Get in Touch</Typography>
                <ArrowRight size={18} color="#FFFFFF" style={{ marginLeft: 8 }} />
              </TouchableOpacity>
            </View>
          </Card>
        </Animated.View>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  container: {
    padding: SPACING.lg,
  },
  heroCard: {
    marginBottom: SPACING.xl,
    overflow: 'hidden',
    borderRadius: RADIUS.xl,
  },
  heroGradient: {
    padding: SPACING.xl,
  },
  heroContent: {
    alignItems: 'center',
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: RADIUS.lg,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  heroTitle: {
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  heroTagline: {
    textAlign: 'center',
    opacity: 0.9,
  },
  section: {
    marginBottom: SPACING.xxl,
  },
  sectionTitle: {
    marginBottom: SPACING.md,
  },
  overviewText: {
    lineHeight: 24,
  },
  featureGrid: {
    gap: SPACING.md,
  },
  featureCard: {
    borderRadius: RADIUS.lg,
  },
  featureIcon: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  processContainer: {
    paddingLeft: SPACING.sm,
  },
  processItem: {
    flexDirection: 'row',
    marginBottom: SPACING.lg,
  },
  processNumberContainer: {
    alignItems: 'center',
    marginRight: SPACING.lg,
  },
  processNumber: {
    fontSize: 28,
    fontWeight: '900',
    opacity: 0.2,
    lineHeight: 32,
  },
  processLine: {
    width: 2,
    flex: 1,
    marginVertical: 4,
  },
  processInfo: {
    flex: 1,
    paddingTop: 4,
  },
  ctaContainer: {
    marginTop: SPACING.lg,
    marginBottom: 40,
  },
  ctaCard: {
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
  },
  ctaContent: {
    alignItems: 'center',
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: RADIUS.full,
    ...SHADOWS.medium,
  },
});
