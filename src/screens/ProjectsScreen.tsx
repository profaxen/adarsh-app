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

const CATEGORIES = ['All Projects', 'AI / ML', 'Full Stack', 'Mobile', 'Other'];

import { ScreenWrapper } from '../components/common/ScreenWrapper';

import Animated, { 
  FadeInDown, 
  FadeIn,
  Layout,
  SlideInRight
} from 'react-native-reanimated';

export const ProjectsScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
  const [activeCategory, setActiveCategory] = useState('All Projects');

  const filteredProjects = activeCategory === 'All Projects' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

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
          <Typography variant="h2" color={colors.text}>Projects</Typography>
          <Typography variant="caption" color={colors.textSecondary}>Things I've built with passion and purpose</Typography>
        </View>
        <TouchableOpacity style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Filter size={24} color={colors.text} />
        </TouchableOpacity>
      </Animated.View>

      {/* Categories */}
      <Animated.View entering={SlideInRight.delay(200).duration(600)}>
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
                activeCategory === cat && [styles.activeCategoryTab, { backgroundColor: colors.primary, borderColor: colors.primary }]
              ]}
              onPress={() => setActiveCategory(cat)}
            >
              <Typography 
                variant="bodyBold" 
                color={activeCategory === cat ? '#FFFFFF' : colors.textSecondary}
              >
                {cat}
              </Typography>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animated.View>
    </>
  );

  return (
    <ScreenWrapper header={header} scrollable={false}>
      <Animated.FlatList
        itemLayoutAnimation={Layout.springify()}
        data={filteredProjects}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeInDown.delay(300 + (index * 100)).duration(600)}>
            <Card 
              style={[styles.projectCard, { backgroundColor: colors.card }]} 
              padding="none"
              onPress={() => navigation.navigate('ProjectDetails', { projectId: item.id })}
            >
              <View style={styles.projectImageContainer}>
                <Image source={{ uri: item.image }} style={styles.projectImage} />
                <View style={[styles.projectBadge, { backgroundColor: colors.primary }]}>
                  <Typography variant="label" color="#FFFFFF" style={{ fontSize: 10 }}>{item.category}</Typography>
                </View>
                <TouchableOpacity style={[styles.favoriteButton, { backgroundColor: colors.card }]}>
                  <Star size={18} color={colors.primary} fill={colors.primary} />
                </TouchableOpacity>
              </View>
              
              <View style={styles.projectInfo}>
                <Typography variant="h3" color={colors.text}>{item.title}</Typography>
                {item.subtitle && (
                  <Typography variant="caption" color={colors.primary} style={styles.projectSubtitle}>
                    {item.subtitle}
                  </Typography>
                )}
                <Typography variant="body" color={colors.textSecondary} style={styles.projectDesc}>
                  {item.description}
                </Typography>
                
                <View style={styles.techRow}>
                  {item.tech.map((t, i) => (
                    <Chip key={i} label={t} />
                  ))}
                </View>

                <View style={styles.actionRow}>
                  <Button 
                    title="GitHub" 
                    onPress={() => {}} 
                    variant="outline" 
                    size="sm" 
                    icon={Github} 
                    style={styles.actionButton}
                  />
                  <Button 
                    title="Live Demo" 
                    onPress={() => {}} 
                    size="sm" 
                    icon={ExternalLink} 
                    style={styles.actionButton}
                  />
                  <TouchableOpacity 
                    style={[styles.detailsButton, { backgroundColor: colors.surface }]}
                    onPress={() => navigation.navigate('ProjectDetails', { projectId: item.id })}
                  >
                    <ChevronRight size={20} color={colors.textMuted} />
                  </TouchableOpacity>
                </View>
              </View>
            </Card>
          </Animated.View>
        )}
        ListFooterComponent={<View style={{ height: 120 }} />}
      />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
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
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
  },
  categoryTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: RADIUS.md,
    borderWidth: 1,
  },
  activeCategoryTab: {
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
  },
  projectCard: {
    marginBottom: SPACING.lg,
  },
  projectImageContainer: {
    position: 'relative',
  },
  projectImage: {
    width: '100%',
    height: 180,
  },
  projectBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  favoriteButton: {
    position: 'absolute',
    top: 12,
    left: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.soft,
  },
  projectInfo: {
    padding: SPACING.md,
  },
  projectSubtitle: {
    marginTop: 2,
    fontWeight: '600',
  },
  projectDesc: {
    marginTop: 8,
    lineHeight: 20,
  },
  techRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: SPACING.md,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.lg,
    gap: SPACING.sm,
  },
  actionButton: {
    flex: 1,
  },
  detailsButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
