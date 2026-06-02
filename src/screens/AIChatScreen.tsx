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
import { 
  ChevronLeft, 
  Send, 
  Bot, 
  User as UserIcon,
  Sparkles,
  Trash2
} from 'lucide-react-native';
import { SPACING, RADIUS, SHADOWS } from '../constants/theme';
import { Typography } from '../components/common/Typography';
import { useTheme } from '../context/ThemeContext';
import { getAIResponse } from '../utils/AiService';
import { ScreenWrapper } from '../components/common/ScreenWrapper';
import Animated, { 
  FadeIn, 
  Layout,
  SlideInRight,
  SlideInLeft
} from 'react-native-reanimated';

interface Message {
  id: string;
  text: string;
  sender: 'ai' | 'user';
  timestamp: Date;
}

export const AIChatScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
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
    // Automatically send if preferred, or just set text
    // For better UX, let's send it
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

    // Prepare chat history for API
    const history = messages.slice(1).map(m => ({
      role: m.sender === 'ai' ? 'assistant' as const : 'user' as const,
      content: m.text
    }));

    // Get response from AI service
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
        entering={isAI ? SlideInLeft.duration(400) : SlideInRight.duration(400)}
        layout={Layout.springify()}
        style={[
          styles.messageWrapper,
          isAI ? styles.aiWrapper : styles.userWrapper
        ]}
      >
        {isAI && (
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Bot size={16} color="#FFFFFF" />
          </View>
        )}
        <View style={[
          styles.messageBubble,
          { 
            backgroundColor: isAI ? colors.surface : colors.primary,
            borderBottomLeftRadius: isAI ? 4 : RADIUS.md,
            borderBottomRightRadius: isAI ? RADIUS.md : 4,
          }
        ]}>
          <Typography 
            variant="body" 
            color={isAI ? colors.text : '#FFFFFF'}
          >
            {item.text}
          </Typography>
          <Typography 
            variant="caption" 
            color={isAI ? colors.textMuted : 'rgba(255,255,255,0.7)'}
            style={styles.timestamp}
          >
            {item.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Typography>
        </View>
        {!isAI && (
          <View style={[styles.avatar, { backgroundColor: colors.accent }]}>
            <UserIcon size={16} color="#FFFFFF" />
          </View>
        )}
      </Animated.View>
    );
  };

  const header = (
    <Animated.View entering={FadeIn.duration(600)} style={styles.header}>
      <TouchableOpacity 
        style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
        onPress={() => navigation.canGoBack() ? navigation.goBack() : navigation.navigate('Home')}
      >
        <ChevronLeft size={24} color={colors.text} />
      </TouchableOpacity>
      <View style={styles.headerTitle}>
        <Typography variant="h2" color={colors.text}>AI Assistant</Typography>
        <View style={styles.onlineRow}>
          <View style={[styles.onlineDot, { backgroundColor: colors.success }]} />
          <Typography variant="caption" color={colors.textSecondary}>Online | Adarsh's AI</Typography>
        </View>
      </View>
      <TouchableOpacity 
        style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
        onPress={() => setMessages([messages[0]])}
      >
        <Trash2 size={20} color={colors.error || colors.text} />
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <ScreenWrapper header={header} scrollable={false} keyboardAvoiding={false}>
      {/* Chat Area */}
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.chatContent}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
          onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
          ListFooterComponent={isTyping ? (
            <View style={styles.typingContainer}>
              <ActivityIndicator size="small" color={colors.primary} />
              <Typography variant="caption" color={colors.textSecondary} style={{ marginLeft: 8 }}>
                AI is thinking...
              </Typography>
            </View>
          ) : null}
        />

        {/* Input Area */}
        <View style={[styles.inputContainer, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
          {/* Quick Replies */}
          {!isTyping && messages.length < 5 && (
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false} 
              style={styles.quickReplyContainer}
              contentContainerStyle={styles.quickReplyContent}
            >
              {quickReplies.map((reply, index) => (
                <TouchableOpacity 
                  key={index} 
                  style={[styles.quickReplyChip, { backgroundColor: colors.surface, borderColor: colors.border }]}
                  onPress={() => handleQuickReply(reply)}
                >
                  <Typography variant="label" color={colors.primary}>{reply}</Typography>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

          <View style={[styles.inputWrapper, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <TextInput
              style={[styles.input, { color: colors.text }]}
              placeholder="Ask me anything..."
              placeholderTextColor={colors.textMuted}
              value={inputText}
              onChangeText={setInputText}
              multiline
            />
            <TouchableOpacity 
              style={[styles.sendButton, { backgroundColor: colors.primary, opacity: (isTyping || inputText.trim() === '') ? 0.6 : 1 }]} 
              onPress={() => handleSend()}
              disabled={isTyping || inputText.trim() === ''}
            >
              <Send size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
          <View style={styles.disclaimer}>
             <Typography variant="caption" color={colors.textMuted} align="center">
                <Sparkles size={10} color={colors.textMuted} /> Developed & Engineered by Adarsh
              </Typography>
          </View>
        </View>
      </KeyboardAvoidingView>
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
  headerTitle: {
    alignItems: 'center',
  },
  onlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#22C55E',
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
    marginBottom: SPACING.md,
    maxWidth: '85%',
    alignItems: 'flex-end',
  },
  aiWrapper: {
    alignSelf: 'flex-start',
    gap: 8,
  },
  userWrapper: {
    alignSelf: 'flex-end',
    gap: 8,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageBubble: {
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    ...SHADOWS.soft,
  },
  timestamp: {
    fontSize: 9,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  typingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.sm,
    marginLeft: 40,
  },
  inputContainer: {
    padding: SPACING.lg,
    borderTopWidth: 1,
  },
  quickReplyContainer: {
    marginBottom: SPACING.md,
  },
  quickReplyContent: {
    paddingRight: SPACING.lg,
    gap: SPACING.sm,
  },
  quickReplyChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADIUS.full,
    borderWidth: 1,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: RADIUS.xl,
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
  },
  input: {
    flex: 1,
    maxHeight: 100,
    paddingVertical: 10,
    fontSize: 14,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  disclaimer: {
    marginTop: 12,
  },
});
