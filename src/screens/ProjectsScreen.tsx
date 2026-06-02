import React, { useState } from 'react';
import { 
  View, 
  ScrollView,
  FlatList,
  StyleSheet, 
  TouchableOpacity, 
  Image
} from 'react-native';
import { 
  ChevronLeft, 
  Filter, 
  Github, 
  ExternalLink,
  ChevronRight,
  Star
} from 'lucide-react-native';
import { SPACING, RADIUS, SHADOWS } from '../constants/theme';
import { Typography } from '../components/common/Typography';
import { Card } from '../components/common/Card';
import { Chip } from '../components/common/Chip';
import { Button } from '../components/common/Button';
import { PROJECTS } from '../data/data';
import { useTheme } from '../context/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';

const CATEGORIES = ['All Projects', 'AI / ML', 'Full Stack', 'Mobile', 'Other'];

import { ScreenWrapper } from '../components/common/ScreenWrapper';

import Animated, { 
  FadeInDown, 
  FadeIn,
  Layout,
  SlideInUp,
  SlideInRight
} from 'react-native-reanimated';

export const ProjectsScreen = ({ navigation }: any) => {
  const { colors, isDark } = useTheme();
  const [activeCategory, setActiveCategory] = useState('All Projects');

  const filteredProjects = activeCategory === 'All Projects' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

  const header = (
    <View style={styles.headerContainer}>
      <Animated.View entering={SlideInUp.duration(800)} style={styles.header}>
        <TouchableOpacity 
          style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
          onPress={() => navigation.canGoBack() ? navigation.canGoBack() : navigation.navigate('Home')}
        >
          <ChevronLeft size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Typography variant="h3" color={colors.text}>Portfolio</Typography>
          <Typography variant="caption" color={colors.textMuted}>Selected masterpieces</Typography>
        </View>
        <TouchableOpacity style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Filter size={20} color={colors.primary} />
        </TouchableOpacity>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(200)}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.categoryContent}
        >
          {CATEGORIES.map((cat, idx) => (
            <TouchableOpacity 
              key={idx} 
              style={[
                styles.categoryTab, 
                { backgroundColor: colors.surface, borderColor: colors.border },
                activeCategory === cat && [styles.activeCategoryTab, { borderColor: colors.primary }]
              ]}
              onPress={() => setActiveCategory(cat)}
            >
              {activeCategory === cat && (
                <LinearGradient
                  colors={colors.gradients.primary}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={StyleSheet.absoluteFill}
                />
              )}
              <Typography 
                variant="bodyBold" 
                color={activeCategory === cat ? '#FFFFFF' : colors.textMuted}
                style={{ fontSize: 13 }}
              >
                {cat}
              </Typography>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animated.View>
    </View>
  );

  return (
    <ScreenWrapper header={header} scrollable={false}>
      <Animated.FlatList
        itemLayoutAnimation={Layout.springify().damping(15)}
        data={filteredProjects}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeInDown.springify().damping(15).delay(300 + (index * 100))}>
            <Card 
              style={styles.projectCard} 
              padding="none"
              variant="premium"
              onPress={() => navigation.navigate('ProjectDetails', { projectId: item.id })}
            >
              <View style={styles.projectImageContainer}>
                <Image source={{ uri: item.image }} style={styles.projectImage} />
                <LinearGradient
                  colors={['transparent', 'rgba(2, 6, 23, 0.4)', 'rgba(2, 6, 23, 0.95)']}
                  style={StyleSheet.absoluteFill}
                />
                <View style={[styles.projectBadge, { backgroundColor: colors.primary }]}>
                  <LinearGradient
                    colors={colors.gradients.primary}
                    style={StyleSheet.absoluteFill}
                  />
                  <Typography variant="label" color="#FFFFFF" style={{ fontSize: 9, letterSpacing: 2, fontWeight: '800' }}>{item.category.toUpperCase()}</Typography>
                </View>
                
                <View style={styles.imageOverlayContent}>
                  <Typography variant="h3" color="#FFFFFF" style={{ marginBottom: 4 }}>{item.title}</Typography>
                  <View style={styles.techRowInline}>
                    {item.tech.slice(0, 3).map((t, i) => (
                      <View key={i} style={styles.techBadgeInline}>
                        <Typography variant="small" color="rgba(255,255,255,0.7)" style={{ fontSize: 10 }}>{t}</Typography>
                      </View>
                    ))}
                    {item.tech.length > 3 && (
                      <Typography variant="small" color="rgba(255,255,255,0.5)">+{item.tech.length - 3}</Typography>
                    )}
                  </View>
                </View>
              </View>
              
              <View style={styles.projectInfo}>
                <Typography variant="body" color={colors.textSecondary} numberOfLines={2} style={styles.projectDesc}>
                  {item.subtitle || item.description}
                </Typography>
                
                <View style={styles.actionRow}>
                  <Button 
                    title="View Case Study" 
                    onPress={() => navigation.navigate('ProjectDetails', { projectId: item.id })} 
                    variant="premium" 
                    size="md" 
                    icon={ChevronRight}
                    iconPosition="right"
                    style={styles.actionButton}
                  />
                  <TouchableOpacity 
                    style={[styles.detailsButton, { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }]}
                    onPress={() => {}}
                  >
                    <ExternalLink size={20} color={colors.primary} />
                  </TouchableOpacity>
                </View>
              </View>
            </Card>
          </Animated.View>
        )}
        ListFooterComponent={<View style={{ height: 100 }} />}
      />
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
  categoryContent: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    gap: SPACING.sm,
  },
  categoryTab: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
  },
  activeCategoryTab: {
    ...SHADOWS.soft,
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
  },
  projectCard: {
    marginBottom: SPACING.xl,
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
  },
  projectImageContainer: {
    position: 'relative',
    height: 240,
    overflow: 'hidden',
  },
  projectImage: {
    width: '100%',
    height: '100%',
  },
  projectBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.sm,
    overflow: 'hidden',
    ...SHADOWS.medium,
  },
  imageOverlayContent: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
  },
  techRowInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  techBadgeInline: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  projectInfo: {
    padding: SPACING.lg,
  },
  projectDesc: {
    lineHeight: 22,
    marginBottom: SPACING.lg,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  actionButton: {
    flex: 1,
  },
  detailsButton: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
