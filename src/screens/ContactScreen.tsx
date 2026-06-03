import React, { useState } from 'react';
import { 
  View, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput,
  Linking,
  Alert,
  Platform,
  ActivityIndicator
} from 'react-native';
import { 
  Mail, 
  Phone, 
  MapPin,
  Send,
  MessageCircle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react-native';
import { SPACING, RADIUS, SHADOWS } from '../constants/theme';
import { Typography } from '../components/common/Typography';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { PROFILE } from '../data/data';
import { useTheme } from '../context/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';
import { ScreenWrapper } from '../components/common/ScreenWrapper';
import Animated, { 
  FadeInDown, 
  FadeIn,
  FadeInLeft,
  Layout,
  ZoomIn
} from 'react-native-reanimated';

export const ContactScreen = ({ navigation }: any) => {
  const { colors, isDark } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSend = async () => {
    const { name, email, message } = formData;

    if (!name || !email || !message) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert('Error', 'Please enter a valid email address.');
      return;
    }

    setLoading(true);

    try {
      // Using Formspree - You can get your own form ID at formspree.io for free
      // Replacing this with your email directly might work with some services, 
      // but Formspree is the most reliable free way.
      const response = await fetch('https://formspree.io/f/maqzwkrk', { 
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: name,
          email: email,
          message: message,
          _subject: `New Portfolio Message from ${name}`
        })
      });

      if (response.ok) {
        Alert.alert(
          'Message Sent!',
          'Thank you for reaching out. I will get back to you soon.',
          [{ text: 'OK', onPress: () => setFormData({ name: '', email: '', message: '' }) }]
        );
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      Alert.alert(
        'Submission Failed',
        'Sorry, something went wrong. Please try again later or contact me via WhatsApp.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsApp = () => {
    const message = "Hi Adarsh, I saw your portfolio app and would like to connect!";
    const url = `whatsapp://send?phone=${PROFILE.phone.replace(/\D/g, '')}&text=${encodeURIComponent(message)}`;
    
    Linking.canOpenURL(url).then(supported => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Linking.openURL(`https://wa.me/${PROFILE.phone.replace(/\D/g, '')}`);
      }
    });
  };

  const handleCall = () => {
    Linking.openURL(`tel:${PROFILE.phone}`);
  };

  const handleEmail = () => {
    Linking.openURL(`mailto:${PROFILE.email}?subject=Collaboration Inquiry`);
  };

  const contactMethods = [
    { 
      icon: Mail, 
      label: 'Email', 
      value: PROFILE.email, 
      colors: colors.gradients.primary,
      onPress: handleEmail 
    },
    { 
      icon: Phone, 
      label: 'Phone', 
      value: PROFILE.phone, 
      colors: colors.gradients.secondary,
      onPress: handleCall 
    },
  ];

  const header = (
    <View style={styles.headerContainer}>
      <Animated.View entering={FadeIn.duration(600)} style={styles.header}>
        <TouchableOpacity 
          style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
          onPress={() => navigation.canGoBack() ? navigation.goBack() : navigation.navigate('Home')}
        >
          <ChevronLeft size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Typography variant="h3" color={colors.text}>Connect</Typography>
          <Typography variant="caption" color={colors.textMuted}>Get in touch today</Typography>
        </View>
        <View style={{ width: 40 }} />
      </Animated.View>
    </View>
  );

  return (
    <ScreenWrapper header={header} contentContainerStyle={styles.scrollContent}>
      <Animated.View entering={FadeInDown.springify().delay(200)}>
        <Typography variant="body" color={colors.textSecondary} align="center" style={styles.intro}>
          Ready to architect your next high-performance solution? Reach out for collaboration or professional consulting.
        </Typography>
      </Animated.View>

      <View style={styles.contactGrid}>
        {contactMethods.map((method, idx) => (
          <Animated.View 
            key={method.label} 
            entering={FadeInDown.duration(800).delay(400 + (idx * 100))} 
            style={styles.gridItem}
          >
            <Card 
              style={styles.contactCard} 
              padding="none"
              onPress={method.onPress}
              variant="premium"
            >
              <View style={styles.contactCardInner}>
                <LinearGradient
                  colors={method.colors}
                  style={styles.contactIconContainer}
                >
                  <method.icon size={20} color="#FFF" />
                </LinearGradient>
                <View style={{ flex: 1 }}>
                  <Typography variant="label" color={colors.textMuted} style={{ fontSize: 9, letterSpacing: 1 }}>{method.label.toUpperCase()}</Typography>
                  <Typography variant="bodyBold" color={colors.text} style={{ fontSize: 16 }}>{method.value}</Typography>
                </View>
                <View style={[styles.arrowContainer, { backgroundColor: colors.surface }]}>
                  <ChevronRight size={16} color={colors.primary} />
                </View>
              </View>
              <View style={[styles.contactIndicator, { backgroundColor: method.colors[0] }]} />
            </Card>
          </Animated.View>
        ))}
      </View>

      <Animated.View entering={FadeInDown.duration(800).delay(700)}>
        <Card style={styles.formCard} padding="lg" variant="glass">
          <Typography variant="h3" style={styles.formTitle} color={colors.text}>Direct Inquiry</Typography>
          
          {[
            { id: 'name', label: 'FULL NAME', placeholder: 'Enter your name', value: formData.name },
            { id: 'email', label: 'EMAIL ADDRESS', placeholder: 'your@email.com', value: formData.email, keyboardType: 'email-address' },
            { id: 'message', label: 'MESSAGE', placeholder: 'How can we collaborate?', value: formData.message, multiline: true },
          ].map((field, i) => (
            <Animated.View key={field.id} entering={FadeInLeft.delay(900 + (i * 100))} style={styles.inputGroup}>
              <Typography variant="label" style={styles.inputLabel} color={colors.primary}>{field.label}</Typography>
              <View style={[styles.inputWrapper, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <TextInput 
                  style={[
                    styles.input, 
                    field.multiline && styles.textArea,
                    { color: colors.text }
                  ]} 
                  placeholder={field.placeholder}
                  placeholderTextColor={colors.textMuted}
                  multiline={field.multiline}
                  numberOfLines={field.multiline ? 4 : 1}
                  keyboardType={field.keyboardType as any}
                  selectionColor={colors.primary}
                  value={field.value}
                  onChangeText={(text) => handleInputChange(field.id, text)}
                  editable={!loading}
                />
              </View>
            </Animated.View>
          ))}

          <Animated.View entering={FadeInDown.delay(1300)}>
            <Button 
              title={loading ? "Sending..." : "Send Message"} 
              onPress={handleSend} 
              variant="premium"
              icon={loading ? undefined : Send} 
              style={styles.submitButton}
              disabled={loading}
              loading={loading}
            />
          </Animated.View>
        </Card>
      </Animated.View>

      <Animated.View entering={FadeInDown.springify().delay(1500)}>
        <Card style={styles.locationCard} variant="premium" padding="md">
          <LinearGradient
            colors={[colors.primary + '20', colors.primary + '05']}
            style={styles.locationIcon}
          >
            <MapPin size={20} color={colors.primary} />
          </LinearGradient>
          <View>
            <Typography variant="label" color={colors.textMuted} style={{ fontSize: 9 }}>LOCATION</Typography>
            <Typography variant="bodyBold" color={colors.text}>{PROFILE.location}</Typography>
          </View>
        </Card>
      </Animated.View>

      <View style={[styles.quickActions, { marginBottom: 100 }]}>
        <Animated.View entering={FadeInLeft.delay(1700)} style={{ flex: 1 }}>
          <Button 
            title="WhatsApp" 
            onPress={handleWhatsApp} 
            variant="outline" 
            icon={MessageCircle} 
            size="md"
            style={styles.quickActionButton}
          />
        </Animated.View>
        <Animated.View entering={FadeInDown.delay(1800)} style={{ flex: 1 }}>
          <Button 
            title="Call Now" 
            onPress={handleCall} 
            variant="outline" 
            icon={Phone} 
            size="md"
            style={styles.quickActionButton}
          />
        </Animated.View>
      </View>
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
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
  },
  intro: {
    marginBottom: SPACING.xl,
    lineHeight: 22,
    opacity: 0.8,
  },
  contactGrid: {
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  gridItem: {
    width: '100%',
  },
  contactCard: {
    overflow: 'hidden',
  },
  contactCardInner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  contactIconContainer: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.medium,
  },
  arrowContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactIndicator: {
    position: 'absolute',
    right: 0,
    top: '25%',
    bottom: '25%',
    width: 3,
    borderTopLeftRadius: 3,
    borderBottomLeftRadius: 3,
  },
  formCard: {
    marginBottom: SPACING.xl,
  },
  formTitle: {
    marginBottom: SPACING.xl,
  },
  inputGroup: {
    marginBottom: SPACING.lg,
  },
  inputLabel: {
    marginBottom: 8,
    fontWeight: '800',
    letterSpacing: 1.5,
    fontSize: 10,
  },
  inputWrapper: {
    borderRadius: RADIUS.md,
    borderWidth: 1,
    overflow: 'hidden',
  },
  input: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 14,
    fontSize: 15,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  submitButton: {
    marginTop: SPACING.md,
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  locationIcon: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActions: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  quickActionButton: {
    width: '100%',
  },
});
