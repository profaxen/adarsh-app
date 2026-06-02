import React from 'react';
import { 
  View, 
  StyleSheet, 
  TouchableOpacity, 
  Alert,
  Share as RNShare,
  Linking,
  Image
} from 'react-native';
import { 
  ChevronLeft, 
  Share2,
  FileText,
  ExternalLink
} from 'lucide-react-native';
import { SPACING, RADIUS, SHADOWS } from '../constants/theme';
import { Typography } from '../components/common/Typography';
import { Button } from '../components/common/Button';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../data/data';

import { ScreenWrapper } from '../components/common/ScreenWrapper';
import Animated, { FadeInDown, FadeIn, ZoomIn } from 'react-native-reanimated';

export const ResumeViewerScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
  
  // Resolve the resume source (handle both local require and remote URL)
  const resumeSource = Image.resolveAssetSource(PROFILE.resume);
  const resumeUrl = resumeSource?.uri;

  const handleDownload = async () => {
    try {
      if (resumeUrl) {
        // Use Linking for direct browser/viewer access
        await Linking.openURL(resumeUrl);
      } else {
        Alert.alert('Error', 'Resume file not found.');
      }
    } catch (error) {
      Alert.alert('Browser Error', 'Could not open the resume. Please ensure a browser is installed.');
    }
  };

  const handleShare = async () => {
    try {
      if (resumeUrl) {
        await RNShare.share({
          title: `${PROFILE.name} Resume`,
          message: `Check out ${PROFILE.name}'s professional resume!`,
          url: resumeUrl,
        });
      }
    } catch (error) {
      Alert.alert('Error', 'Could not share resume.');
    }
  };

  const header = (
    <View style={styles.header}>
      <TouchableOpacity 
        style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
        onPress={() => navigation.goBack()}
      >
        <ChevronLeft size={24} color={colors.text} />
      </TouchableOpacity>
      <Typography variant="h2" color={colors.text}>Resume</Typography>
      <TouchableOpacity 
        style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
        onPress={handleShare}
      >
        <Share2 size={24} color={colors.text} />
      </TouchableOpacity>
    </View>
  );

  return (
    <ScreenWrapper header={header}>
      <Animated.View entering={FadeInDown.delay(200).duration(800)} style={[styles.viewerContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.localContainer}>
          <Animated.View entering={ZoomIn.delay(400).duration(600)} style={[styles.iconCircle, { backgroundColor: colors.primary + '15' }]}>
            <FileText size={80} color={colors.primary} />
          </Animated.View>
          
          <Typography variant="h2" color={colors.text} style={{ marginTop: 32 }}>
            Adarsh's Resume
          </Typography>
          <Typography variant="body" color={colors.textSecondary} align="center" style={styles.localDescription}>
            Full Stack Developer & AI Engineer Portfolio
          </Typography>
          
          <Animated.View entering={FadeInDown.delay(600).duration(600)} style={styles.actionCard}>
            <Typography variant="caption" color={colors.textMuted} align="center" style={{ marginBottom: 24 }}>
              Tap below to view the official PDF document.
            </Typography>
            <Button 
              title="View & Download PDF" 
              onPress={handleDownload} 
              icon={ExternalLink}
              style={{ width: '100%' }}
            />
          </Animated.View>
        </View>
      </Animated.View>

      <Animated.View entering={FadeIn.delay(1000).duration(600)} style={styles.footer}>
        <Button 
          title="Share with Recruiters" 
          onPress={handleShare} 
          variant="outline"
          icon={Share2} 
          style={styles.downloadButton}
        />
      </Animated.View>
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
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  viewerContainer: {
    flex: 1,
    margin: SPACING.lg,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    borderWidth: 1,
  },
  localContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  localDescription: {
    marginTop: 12,
    lineHeight: 22,
  },
  actionCard: {
    width: '100%',
    marginTop: 40,
    padding: SPACING.lg,
    borderRadius: RADIUS.md,
    backgroundColor: 'rgba(0,0,0,0.02)',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  footer: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  downloadButton: {
    width: '100%',
  },
});
