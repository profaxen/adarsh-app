import React, { useState, useRef } from 'react';
import { 
  View, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput, 
  KeyboardAvoidingView, 
  Platform,
  FlatList,
  ActivityIndicator,
  ScrollView
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  ChevronLeft, 
  Send, 
  Trash2, 
  Cpu, 
  User as UserIcon,
  Sparkles
} from 'lucide-react-native';
import { SPACING, RADIUS, SHADOWS } from '../constants/theme';
import { Typography } from '../components/common/Typography';
import { useTheme } from '../context/ThemeContext';
import { getAIResponse } from '../utils/AiService';
import { ScreenWrapper } from '../components/common/ScreenWrapper';
import Animated, { 
  FadeIn, 
  FadeInDown, 
  Layout, 
  SlideInLeft, 
  SlideInRight, 
  SlideInUp 
} from 'react-native-reanimated';

interface Message {
  id: string;
  text: string;
  sender: 'ai' | 'user';
  timestamp: Date;
}

export const AIChatScreen = ({ navigation }: any) => {
  const { colors, isDark } = useTheme();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: `Hello. I am the AI Assistant for Adarsh. Please select a topic below or type your inquiry regarding his professional background and projects.`,
      sender: 'ai',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const quickReplies = [
    "Tell me about your projects",
    "What are your technical skills?",
    "How can I contact Adarsh?",
    "What is your expertise in AI?",
  ];

  const handleQuickReply = (text: string) => {
    setInputText(text);
    handleSend(text);
  };

  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || inputText;
    if (textToSend.trim() === '' || isTyping) return;

    const userText = textToSend.trim();
    const userMessage: Message = {
      id: Date.now().toString(),
      text: userText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    const history = messages.slice(1).map(m => ({
      role: m.sender === 'ai' ? 'assistant' as const : 'user' as const,
      content: m.text
    }));

    const responseText = await getAIResponse(userText, history);

    const aiResponse: Message = {
      id: (Date.now() + 1).toString(),
      text: responseText,
      sender: 'ai',
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, aiResponse]);
    setIsTyping(false);
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isAI = item.sender === 'ai';
    return (
      <Animated.View 
        layout={Layout.springify().damping(15)}
        style={isAI ? styles.aiWrapper : styles.userWrapper}
      >
        <Animated.View 
          entering={isAI ? SlideInLeft.springify().damping(15).stiffness(100) : SlideInRight.springify().damping(15).stiffness(100)}
          style={styles.messageWrapper}
        >
          {isAI && (
            <View style={[styles.avatar, { backgroundColor: colors.primary + '10', borderWidth: 1, borderColor: colors.primary + '20' }]}>
              <LinearGradient
                colors={colors.gradients.primary}
                style={StyleSheet.absoluteFill}
              />
              <Cpu size={14} color="#FFF" />
            </View>
          )}
          <View style={[
            styles.messageBubble,
            { 
              backgroundColor: isAI ? colors.surface : colors.primary,
              borderBottomLeftRadius: isAI ? 4 : RADIUS.md,
              borderBottomRightRadius: isAI ? RADIUS.md : 4,
              ...SHADOWS.soft
            },
            !isAI && styles.userBubble
          ]}>
            {!isAI ? (
              <LinearGradient
                colors={colors.gradients.primary}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFill}
              />
            ) : null}
            <Typography 
              variant="body" 
              color={isAI ? colors.text : '#FFFFFF'}
              style={{ zIndex: 1, lineHeight: 22 }}
            >
              {item.text}
            </Typography>
            <View style={[styles.messageFooter, { zIndex: 1 }]}>
              <Typography 
                variant="small" 
                color={isAI ? colors.textMuted : 'rgba(255,255,255,0.7)'}
                style={styles.timestamp}
              >
                {item.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </Typography>
              {!isAI && <Sparkles size={10} color="rgba(255,255,255,0.7)" style={{ marginLeft: 4 }} />}
            </View>
          </View>
          {!isAI && (
            <View style={[styles.avatar, { backgroundColor: colors.accent + '10', borderWidth: 1, borderColor: colors.accent + '20' }]}>
              <LinearGradient
                colors={colors.gradients.sunset}
                style={StyleSheet.absoluteFill}
              />
              <UserIcon size={14} color="#FFF" />
            </View>
          )}
        </Animated.View>
      </Animated.View>
    );
  };

  const header = (
    <View style={styles.headerContainer}>
      <Animated.View entering={SlideInUp.duration(800)} style={styles.header}>
        <TouchableOpacity 
          style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
          onPress={() => navigation.canGoBack() ? navigation.goBack() : navigation.navigate('Home')}
        >
          <ChevronLeft size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerTitle}>
          <Typography variant="h3" color={colors.text}>AI Assistant</Typography>
          <View style={styles.onlineRow}>
            <View style={[styles.onlineDot, { backgroundColor: colors.success }]} />
            <Typography variant="small" color={colors.textMuted} style={{ fontSize: 10 }}>Active | Production Ready</Typography>
          </View>
        </View>
        <TouchableOpacity 
          style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
          onPress={() => setMessages([messages[0]])}
        >
          <Trash2 size={18} color={colors.error} />
        </TouchableOpacity>
      </Animated.View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Custom Header */}
      <View style={[styles.headerWrapper, { paddingTop: Platform.OS === 'ios' ? 60 : 40 }]}>
        <Animated.View entering={SlideInUp.duration(600)} style={styles.header}>
          <TouchableOpacity 
            style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
            onPress={() => navigation.canGoBack() ? navigation.goBack() : navigation.navigate('Home')}
          >
            <ChevronLeft size={22} color={colors.text} />
          </TouchableOpacity>
          <View style={styles.headerTitle}>
            <Typography variant="h3" color={colors.text}>AI Assistant</Typography>
            <View style={styles.onlineRow}>
              <View style={[styles.onlineDot, { backgroundColor: colors.success }]} />
              <Typography variant="small" color={colors.textMuted} style={{ fontSize: 10 }}>Active | Production Ready</Typography>
            </View>
          </View>
          <TouchableOpacity 
            style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
            onPress={() => setMessages([messages[0]])}
          >
            <Trash2 size={18} color={colors.error} />
          </TouchableOpacity>
        </Animated.View>
      </View>

      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.chatContent}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
          onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
          keyboardShouldPersistTaps="always"
          ListFooterComponent={isTyping ? (
            <Animated.View entering={FadeIn} style={styles.typingContainer}>
              <View style={[styles.typingDot, { backgroundColor: colors.primary }]} />
              <ActivityIndicator size="small" color={colors.primary} />
              <Typography variant="small" color={colors.textMuted} style={{ marginLeft: 8, fontSize: 11 }}>
                Architecting response...
              </Typography>
            </Animated.View>
          ) : null}
        />

        <View style={[styles.inputContainer, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
          {!isTyping && messages.length < 12 && (
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false} 
              style={styles.quickReplyContainer}
              contentContainerStyle={styles.quickReplyContent}
              keyboardShouldPersistTaps="always"
            >
              {quickReplies.map((reply, index) => (
                <TouchableOpacity 
                  key={index} 
                  style={[styles.quickReplyChip, { backgroundColor: colors.surface, borderColor: colors.border }]}
                  onPress={() => handleQuickReply(reply)}
                >
                  <LinearGradient
                    colors={[colors.primary + '10', 'transparent']}
                    style={StyleSheet.absoluteFill}
                  />
                  <Typography variant="small" color={colors.primary} style={{ fontSize: 12, fontWeight: '700' }}>{reply}</Typography>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

          <View style={[styles.inputWrapper, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <TextInput
              style={[styles.input, { color: colors.text }]}
              placeholder="Inquire about expertise..."
              placeholderTextColor={colors.textMuted}
              value={inputText}
              onChangeText={setInputText}
              multiline
              selectionColor={colors.primary}
              blurOnSubmit={false}
            />
            <TouchableOpacity 
              style={[styles.sendButton, { backgroundColor: colors.primary, opacity: (isTyping || inputText.trim() === '') ? 0.6 : 1 }]} 
              onPress={() => handleSend()}
              disabled={isTyping || inputText.trim() === ''}
            >
              <LinearGradient
                colors={colors.gradients.primary}
                style={StyleSheet.absoluteFill}
              />
              <Send size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
          <View style={styles.disclaimer}>
             <Typography variant="small" color={colors.textMuted} align="center" style={{ fontSize: 9, letterSpacing: 2, fontWeight: '700' }}>
                <Sparkles size={8} color={colors.textMuted} /> ENGINEERED BY ADARSH
              </Typography>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerWrapper: {
    backgroundColor: 'transparent',
  },
  headerContainer: {
    paddingBottom: SPACING.xs,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  headerTitle: {
    alignItems: 'center',
  },
  onlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  chatContent: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  messageWrapper: {
    flexDirection: 'row',
    marginBottom: SPACING.xl,
    maxWidth: '85%',
    alignItems: 'flex-end',
  },
  aiWrapper: {
    alignSelf: 'flex-start',
    gap: 12,
  },
  userWrapper: {
    alignSelf: 'flex-end',
    gap: 12,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  messageBubble: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
  },
  messageFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 4,
  },
  userBubble: {
    ...SHADOWS.glow,
  },
  timestamp: {
    fontSize: 10,
  },
  typingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    marginBottom: SPACING.lg,
  },
  typingDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginRight: 8,
  },
  inputContainer: {
    padding: SPACING.md,
    paddingBottom: Platform.OS === 'ios' ? SPACING.xl : SPACING.lg,
  },
  quickReplyContainer: {
    marginBottom: SPACING.md,
  },
  quickReplyContent: {
    gap: SPACING.sm,
    paddingRight: SPACING.lg,
  },
  quickReplyChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    overflow: 'hidden',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    paddingLeft: SPACING.lg,
    paddingRight: 6,
    paddingVertical: 6,
  },
  input: {
    flex: 1,
    fontSize: 15,
    maxHeight: 100,
    paddingVertical: 8,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  disclaimer: {
    marginTop: SPACING.md,
    opacity: 0.6,
  },
});
