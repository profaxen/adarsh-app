import React from 'react';
import { 
  View, 
  StyleSheet, 
  TouchableOpacity, 
  ActivityIndicator,
  Alert,
  Share as RNShare,
  Linking,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  ChevronLeft, 
  Download, 
  Share2,
  FileText,
  ExternalLink
} from 'lucide-react-native';
import { SPACING, RADIUS } from '../constants/theme';
import { Typography } from '../components/common/Typography';
import { Button } from '../components/common/Button';
import WebView from 'react-native-webview';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../data/data';

export const ResumeViewerScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
  const [loading, setLoading] = React.useState(true);
  
  // Resolve the resume source (handle both local require and remote URL)
  const resumeSource = Image.resolveAssetSource(PROFILE.resume);
  const resumeUrl = resumeSource?.uri;
  const isLocalAsset = typeof PROFILE.resume === 'number';

  // Google Docs Viewer ONLY works with public URLs
  const googleDocsUrl = !isLocalAsset 
    ? `https://docs.google.com/viewer?url=${encodeURIComponent(resumeUrl)}&embedded=true`
    : null;

  const handleDownload = async () => {
    try {
      if (resumeUrl) {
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
        <Typography variant="h2" color={colors.text}>Resume</Typography>
        <TouchableOpacity 
          style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
          onPress={handleShare}
        >
          <Share2 size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <View style={[styles.viewerContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.localContainer}>
          <View style={[styles.iconCircle, { backgroundColor: colors.primary + '15' }]}>
            <FileText size={64} color={colors.primary} />
          </View>
          <Typography variant="h2" color={colors.text} style={{ marginTop: 24 }}>
            Adarsh's Resume
          </Typography>
          <Typography variant="body" color={colors.textSecondary} align="center" style={styles.localDescription}>
            Professional Resume - Full Stack Developer & AI Engineer
          </Typography>
          
          <View style={styles.actionCard}>
            <Typography variant="caption" color={colors.textMuted} align="center" style={{ marginBottom: 20 }}>
              The file is ready to be viewed or downloaded.
            </Typography>
            <Button 
              title="View & Download PDF" 
              onPress={handleDownload} 
              icon={ExternalLink}
              style={{ width: '100%' }}
            />
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Button 
          title="Share Resume" 
          onPress={handleShare} 
          variant="outline"
          icon={Share2} 
          style={styles.downloadButton}
        />
      </View>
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
  viewerContainer: {
    flex: 1,
    margin: SPACING.lg,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    borderWidth: 1,
  },
  webview: {
    flex: 1,
  },
  loading: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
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
  localNotice: {
    marginTop: 16,
    paddingHorizontal: 20,
  },
  fallbackButton: {
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  footer: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  downloadButton: {
    width: '100%',
  },
});
