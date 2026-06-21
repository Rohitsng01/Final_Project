import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, Modal, TouchableOpacity,
  TextInput, ScrollView, KeyboardAvoidingView, Platform,
  ActivityIndicator, Image, Animated
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SHADOWS } from '../utils/colors';
import api from '../config/axios';
import { useAuth } from '../context/AuthContext';
import { getImageUrl } from '../utils/helpers';

// Quick-reply suggestion chips
const QUICK_REPLIES = [
  { label: '🍱 Tiffin', query: 'Show me tiffin' },
  { label: '🍦 Ice Cream', query: 'Ice cream' },
  { label: '🍔 Fast Food', query: 'Fast food' },
  { label: '🍮 Sweets', query: 'Show sweets' },
  { label: '💰 Cheap Items', query: 'Cheap items' },
  { label: '📦 Track Order', query: 'Track my order' },
];

// Typing animation dots
const TypingIndicator = () => {
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animate = (dot, delay) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(dot, { toValue: -6, duration: 300, useNativeDriver: true }),
          Animated.timing(dot, { toValue: 0, duration: 300, useNativeDriver: true }),
        ])
      ).start();
    animate(dot1, 0);
    animate(dot2, 150);
    animate(dot3, 300);
  }, []);

  return (
    <View style={typStyles.row}>
      {[dot1, dot2, dot3].map((dot, i) => (
        <Animated.View key={i} style={[typStyles.dot, { transform: [{ translateY: dot }] }]} />
      ))}
    </View>
  );
};

const typStyles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingVertical: 4 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.gray400 },
});

const ChatbotModal = ({ visible, onClose, onNavigateToProduct }) => {
  const { user } = useAuth();
  const initialMessage = {
    id: '1',
    text: `Hello${user?.name ? ` ${user.name}` : ''}! 👋 I'm your FoodApp Assistant.\n\nTry asking me:\n• "Show me tiffin"\n• "Cheap items"\n• "Track my order"`,
    sender: 'bot'
  };
  const [messages, setMessages] = useState([initialMessage]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollViewRef = useRef();
  const inputRef = useRef();

  // Reset chat when user logs in/out
  useEffect(() => {
    setMessages([{
      ...initialMessage,
      text: `Hello${user?.name ? ` ${user.name}` : ''}! 👋 I'm your FoodApp Assistant.\n\nTry asking me:\n• "Show me tiffin"\n• "Cheap items"\n• "Track my order"`,
    }]);
  }, [user?.id]);

  // ✅ FIX: handleSend never receives event objects
  // retryText is always a plain string or null — never an event
  const handleSend = useCallback(async (retryText = null) => {
    const textToSend = typeof retryText === 'string' ? retryText : input.trim();
    if (!textToSend || loading) return;

    // Add user message if not retrying
    if (typeof retryText !== 'string') {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        text: textToSend,
        sender: 'user'
      }]);
      setInput('');
    }

    setLoading(true);

    try {
      const payload = { query: textToSend };
      // Send userId for personalized tracking if logged in
      if (user?.id) payload.userId = user.id;

      const res = await api.post('/chatbot/query', payload);

      const botMsg = {
        id: (Date.now() + 1).toString(),
        text: res.data.reply,
        sender: 'bot',
        data: res.data.data || null
      };

      setMessages(prev => {
        // Remove old error message if retrying
        const filtered = typeof retryText === 'string'
          ? prev.filter(m => !m.isError)
          : prev;
        return [...filtered, botMsg];
      });
    } catch (err) {
      const errCode = err?.response?.status;
      const errMsg = errCode === 400
        ? "Please ask me something specific like 'Show tiffin' or 'Track my order'."
        : "Sorry, I'm having trouble reaching the server. Please check your connection.";

      setMessages(prev => [...prev.filter(m => !m.isError), {
        id: (Date.now() + 1).toString(),
        text: errMsg,
        sender: 'bot',
        isError: true,
        originalQuery: textToSend
      }]);
    } finally {
      setLoading(false);
    }
  }, [input, loading, user?.id]);

  // ✅ FIX: onSubmitEditing calls a wrapper that takes no args
  const handleSubmitEditing = useCallback(() => {
    handleSend();
  }, [handleSend]);

  return (
    <Modal visible={visible} animationType="slide" transparent={true} onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <View style={styles.container}>

          {/* ── HEADER ── */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <View style={styles.botIconWrap}>
                <MaterialIcons name="smart-toy" size={20} color={COLORS.white} />
              </View>
              <View>
                <Text style={styles.headerTitle}>FoodApp Assistant</Text>
                <Text style={styles.headerSub}>
                  {loading ? 'Typing...' : 'Online'}
                </Text>
              </View>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <MaterialIcons name="close" size={22} color={COLORS.gray700} />
            </TouchableOpacity>
          </View>

          {/* ── QUICK REPLY CHIPS ── */}
          {messages.length <= 1 && !loading && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.chipsScroll}
              contentContainerStyle={{ paddingHorizontal: 12, paddingVertical: 8 }}
            >
              {QUICK_REPLIES.map(chip => (
                <TouchableOpacity
                  key={chip.query}
                  style={styles.chip}
                  onPress={() => handleSend(chip.query)}
                >
                  <Text style={styles.chipText}>{chip.label}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

          {/* ── CHAT AREA ── */}
          <ScrollView
            ref={scrollViewRef}
            style={styles.chatArea}
            contentContainerStyle={{ padding: 16, paddingBottom: 8 }}
            onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
            keyboardShouldPersistTaps="handled"
          >
            {messages.map(m => (
              <View key={m.id} style={[styles.messageRow, m.sender === 'user' ? styles.msgRight : styles.msgLeft]}>
                {m.sender === 'bot' && (
                  <View style={styles.botAvatar}>
                    <MaterialIcons name="smart-toy" size={14} color={COLORS.white} />
                  </View>
                )}
                <View style={[
                  styles.bubble,
                  m.sender === 'user' ? styles.bubbleUser : styles.bubbleBot,
                  m.isError && styles.bubbleError
                ]}>
                  <Text style={[styles.messageText, m.sender === 'user' && { color: COLORS.white }]}>
                    {m.text}
                  </Text>

                  {/* Product Suggestion Cards */}
                  {m.data && m.data.length > 0 && (
                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      style={styles.productsScroll}
                      keyboardShouldPersistTaps="handled"
                    >
                      {m.data.map((item) => (
                        <TouchableOpacity
                          key={item._id}
                          style={styles.productCard}
                          onPress={() => {
                            onClose();
                            if (onNavigateToProduct) onNavigateToProduct(item);
                          }}
                          activeOpacity={0.85}
                        >
                          <Image
                            source={{ uri: getImageUrl(item.image) }}
                            style={styles.productImg}
                            defaultSource={{ uri: 'https://via.placeholder.com/120x80?text=Food' }}
                          />
                          <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
                          <Text style={styles.productPrice}>₹{item.price}</Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  )}

                  {/* Retry Button on Error */}
                  {m.isError && (
                    <TouchableOpacity
                      style={styles.retryBtn}
                      onPress={() => handleSend(m.originalQuery)}
                    >
                      <MaterialIcons name="refresh" size={14} color={COLORS.primary} />
                      <Text style={styles.retryText}>Tap to Retry</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}

            {/* Typing Indicator */}
            {loading && (
              <View style={[styles.messageRow, styles.msgLeft]}>
                <View style={styles.botAvatar}>
                  <MaterialIcons name="smart-toy" size={14} color={COLORS.white} />
                </View>
                <View style={[styles.bubble, styles.bubbleBot]}>
                  <TypingIndicator />
                </View>
              </View>
            )}
          </ScrollView>

          {/* ── INPUT AREA ── */}
          <View style={styles.inputContainer}>
            <TextInput
              ref={inputRef}
              style={styles.input}
              value={input}
              onChangeText={setInput}
              placeholder="Ask me anything..."
              placeholderTextColor={COLORS.gray400}
              onSubmitEditing={handleSubmitEditing}  // ✅ wrapper, no event passed
              returnKeyType="send"
              blurOnSubmit={false}
              editable={!loading}
            />
            <TouchableOpacity
              style={[styles.sendBtn, (!input.trim() || loading) && { opacity: 0.45 }]}
              onPress={() => handleSend()}  // ✅ explicit arrow function, no args
              disabled={!input.trim() || loading}
              activeOpacity={0.8}
            >
              {loading
                ? <ActivityIndicator size="small" color={COLORS.white} />
                : <MaterialIcons name="send" size={20} color={COLORS.white} />
              }
            </TouchableOpacity>
          </View>

        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    height: '82%',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 16, paddingTop: 18,
    borderBottomWidth: 1, borderBottomColor: COLORS.gray200,
    backgroundColor: COLORS.white,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  botIconWrap: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center',
  },
  headerTitle: { fontSize: 15, fontWeight: '700', color: COLORS.gray900 },
  headerSub: { fontSize: 11, color: COLORS.success, fontWeight: '500', marginTop: 1 },
  closeBtn: {
    width: 32, height: 32, borderRadius: 16, backgroundColor: COLORS.gray100,
    justifyContent: 'center', alignItems: 'center',
  },

  // Quick Chips
  chipsScroll: { borderBottomWidth: 1, borderBottomColor: COLORS.gray100, flexGrow: 0 },
  chip: {
    backgroundColor: COLORS.primary + '15', borderRadius: 20,
    paddingHorizontal: 14, paddingVertical: 7, marginRight: 8,
    borderWidth: 1, borderColor: COLORS.primary + '40',
  },
  chipText: { fontSize: 12, color: COLORS.primary, fontWeight: '600' },

  // Chat
  chatArea: { flex: 1 },
  messageRow: { flexDirection: 'row', marginBottom: 14, maxWidth: '88%' },
  msgLeft: { alignSelf: 'flex-start' },
  msgRight: { alignSelf: 'flex-end', flexDirection: 'row-reverse' },
  botAvatar: {
    width: 26, height: 26, borderRadius: 13, backgroundColor: COLORS.primary,
    justifyContent: 'center', alignItems: 'center', marginRight: 8, alignSelf: 'flex-end',
  },
  bubble: { padding: 12, borderRadius: 18, flexShrink: 1 },
  bubbleUser: {
    backgroundColor: COLORS.primary, borderBottomRightRadius: 4,
  },
  bubbleBot: {
    backgroundColor: '#F1F5F9', borderBottomLeftRadius: 4,
  },
  bubbleError: {
    backgroundColor: '#FEF2F2', borderWidth: 1, borderColor: '#FECACA',
  },
  messageText: { fontSize: 14, color: COLORS.gray800, lineHeight: 21 },

  // Product Cards
  productsScroll: { marginTop: 10 },
  productCard: {
    width: 110, backgroundColor: COLORS.white, borderRadius: 12,
    marginRight: 10, overflow: 'hidden', paddingBottom: 8,
    borderWidth: 1, borderColor: COLORS.gray200, ...SHADOWS ? SHADOWS.small : {},
  },
  productImg: { width: '100%', height: 70, resizeMode: 'cover' },
  productName: {
    fontSize: 11, fontWeight: '600', color: COLORS.gray900,
    marginTop: 6, marginHorizontal: 6, lineHeight: 15,
  },
  productPrice: {
    fontSize: 12, fontWeight: '700', color: COLORS.primary,
    marginTop: 2, marginHorizontal: 6,
  },

  // Retry
  retryBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 8,
    backgroundColor: COLORS.white, paddingHorizontal: 10, paddingVertical: 5,
    borderRadius: 10, alignSelf: 'flex-start', borderWidth: 1, borderColor: COLORS.primary,
  },
  retryText: { fontSize: 11, fontWeight: '700', color: COLORS.primary },

  // Input
  inputContainer: {
    flexDirection: 'row', alignItems: 'center',
    padding: 12, paddingBottom: Platform.OS === 'ios' ? 28 : 12,
    borderTopWidth: 1, borderTopColor: COLORS.gray200, backgroundColor: COLORS.white,
  },
  input: {
    flex: 1, height: 44, backgroundColor: '#F1F5F9',
    borderRadius: 22, paddingHorizontal: 16, fontSize: 14,
    color: COLORS.gray900, marginRight: 10,
  },
  sendBtn: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.primary,
    justifyContent: 'center', alignItems: 'center',
  },
});

export default ChatbotModal;
