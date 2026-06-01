import React from 'react';
import { 
  View, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput,
  Linking,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Mail, 
  Phone, 
  Linkedin, 
  Github, 
  MapPin,
  Send,
  MessageCircle,
  ChevronLeft
} from 'lucide-react-native';
import { SPACING, RADIUS, SHADOWS } from '../constants/theme';
import { Typography } from '../components/common/Typography';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { PROFILE } from '../data/data';
import { useTheme } from '../context/ThemeContext';

import { ScreenWrapper } from '../components/common/ScreenWrapper';

export const ContactScreen = ({ navigation }: any) => {
  const { colors } = useTheme();

  const handleWhatsApp = () => {
    const message = "Hi Adarsh, I saw your portfolio app and would like to connect!";
    const url = `whatsapp://send?phone=${PROFILE.phone.replace(/\D/g, '')}&text=${encodeURIComponent(message)}`;
    
    Linking.canOpenURL(url).then(supported => {
      if (supported) {
        Linking.openURL(url);
      } else {
        // Fallback to web WhatsApp if app is not installed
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
      color: '#EF4444',
      onPress: handleEmail 
    },
    { 
      icon: Phone, 
      label: 'Phone', 
      value: PROFILE.phone, 
      color: '#10B981',
      onPress: handleCall 
    },
    { 
      icon: Linkedin, 
      label: 'LinkedIn', 
      value: 'Adarsh Tiwari', 
      color: '#0077B5', 
      onPress: () => Linking.openURL('https://' + PROFILE.linkedin) 
    },
    { 
      icon: Github, 
      label: 'GitHub', 
      value: 'profaxen', 
      color: '#181717', 
      onPress: () => Linking.openURL('https://' + PROFILE.github) 
    },
  ];

  const header = (
    <View style={styles.header}>
      <TouchableOpacity 
        style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
        onPress={() => navigation.goBack()}
      >
        <ChevronLeft size={24} color={colors.text} />
      </TouchableOpacity>
      <Typography variant="h2" color={colors.text}>Get in Touch</Typography>
      <View style={{ width: 40 }} />
    </View>
  );

  return (
    <ScreenWrapper header={header} contentContainerStyle={styles.scrollContent}>
      <Typography variant="body" color={colors.textSecondary} align="center" style={styles.intro}>
        Have a project in mind or want to collaborate? Feel free to reach out!
      </Typography>

      {/* Contact Info Grid */}
      <View style={styles.contactGrid}>
        {contactMethods.map((method, idx) => (
          <Card 
            key={method.label} 
            style={[styles.contactCard, { backgroundColor: colors.card, borderColor: colors.border }]} 
            padding="md"
            onPress={method.onPress}
            variant="outlined"
          >
            <View style={[styles.contactIconContainer, { backgroundColor: method.color + '15' }]}>
              <method.icon size={24} color={method.color} />
            </View>
            <Typography variant="bodyBold" style={styles.contactLabel} color={colors.text}>{method.label}</Typography>
            <Typography variant="caption" color={colors.textSecondary} numberOfLines={1}>
              {method.value}
            </Typography>
          </Card>
        ))}
      </View>

      {/* Contact Form */}
      <Card style={[styles.formCard, { backgroundColor: colors.card }]} padding="lg">
        <Typography variant="h3" style={styles.formTitle} color={colors.text}>Send a Message</Typography>
        
        <View style={styles.inputGroup}>
          <Typography variant="bodyBold" style={styles.inputLabel} color={colors.text}>Name</Typography>
          <TextInput 
            style={[styles.input, { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text }]} 
            placeholder="Your Name"
            placeholderTextColor={colors.textMuted}
          />
        </View>

        <View style={styles.inputGroup}>
          <Typography variant="bodyBold" style={styles.inputLabel} color={colors.text}>Email</Typography>
          <TextInput 
            style={[styles.input, { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text }]} 
            placeholder="Your Email"
            keyboardType="email-address"
            placeholderTextColor={colors.textMuted}
          />
        </View>

        <View style={styles.inputGroup}>
          <Typography variant="bodyBold" style={styles.inputLabel} color={colors.text}>Message</Typography>
          <TextInput 
            style={[styles.input, styles.textArea, { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text }]} 
            placeholder="How can I help you?"
            multiline
            numberOfLines={4}
            placeholderTextColor={colors.textMuted}
          />
        </View>

        <Button 
          title="Send Message" 
          onPress={() => Alert.alert('Sent', 'Message received! Adarsh will get back to you soon.')} 
          icon={Send} 
          style={styles.submitButton}
        />
      </Card>

      {/* Location Card */}
      <Card style={[styles.locationCard, { backgroundColor: colors.card, borderColor: colors.border }]} variant="outlined">
        <View style={styles.locationIcon}>
          <MapPin size={24} color={colors.primary} />
        </View>
        <View>
          <Typography variant="bodyBold" color={colors.text}>Location</Typography>
          <Typography variant="body" color={colors.textSecondary}>{PROFILE.location}</Typography>
        </View>
      </Card>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <Button 
          title="WhatsApp" 
          onPress={handleWhatsApp} 
          variant="outline" 
          icon={MessageCircle} 
          style={styles.quickActionButton}
        />
        <Button 
          title="Call Now" 
          onPress={handleCall} 
          variant="outline" 
          icon={Phone} 
          style={styles.quickActionButton}
        />
      </View>
    </ScreenWrapper>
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
  intro: {
    marginBottom: SPACING.xl,
    paddingHorizontal: SPACING.md,
  },
  contactGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  contactCard: {
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
  },
  contactIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  contactLabel: {
    marginBottom: 2,
  },
  formCard: {
    marginBottom: SPACING.xl,
  },
  formTitle: {
    marginBottom: SPACING.lg,
  },
  inputGroup: {
    marginBottom: SPACING.md,
  },
  inputLabel: {
    marginBottom: 8,
    fontSize: 14,
  },
  input: {
    borderWidth: 1,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: 12,
    fontSize: 14,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  submitButton: {
    marginTop: SPACING.md,
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  locationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#6366f110',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActions: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  quickActionButton: {
    flex: 1,
  },
});
