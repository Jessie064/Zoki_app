/**
 * customer/chat.tsx  →  ChatScreen
 * ──────────────────────────────────────────────
 * Real-time-style chat between a customer and vendor.
 * Messages are stored in local state.
 * Sending a message triggers a mock auto-reply after 1.2 s.
 */

import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS, RADIUS, SHADOWS } from "../theme";

// ── Message type ─────────────────────────────────────
interface Message {
  id: string;
  text: string;
  from: "me" | "them";
  time: string;
}

// ── Helper: format current time ──────────────────────
function nowTime() {
  const d = new Date();
  return `${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`;
}

// ── Initial mock messages ────────────────────────────
const INITIAL: Message[] = [
  { id: "1", text: "Hello! How can I help you plan your wedding? 💍",           from: "them", time: "10:30 AM" },
  { id: "2", text: "Can I get a quote for 100 guests?",                          from: "me",   time: "10:32 AM" },
  { id: "3", text: "Sure! Here's our special package for you.",                  from: "them", time: "2:41 PM" },
  { id: "4", text: "That looks amazing! Can we include a photobooth?",           from: "me",   time: "2:45 PM" },
  { id: "5", text: "Of course! We have a premium photobooth add-on for ₱3,500. Would you like to include it?", from: "them", time: "2:47 PM" },
];

export default function ChatScreen() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>(INITIAL);
  const [input, setInput] = useState("");
  const listRef = useRef<FlatList>(null);

  function sendMessage() {
    const text = input.trim();
    if (!text) return;

    const myMsg: Message = { id: Date.now().toString(), text, from: "me", time: nowTime() };
    setMessages((prev) => [...prev, myMsg]);
    setInput("");

    // Auto-scroll to bottom
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);

    // Mock auto-reply
    setTimeout(() => {
      const reply: Message = {
        id: (Date.now() + 1).toString(),
        text: "Thank you for reaching out! We'll get back to you shortly. 💍",
        from: "them",
        time: nowTime(),
      };
      setMessages((prev) => [...prev, reply]);
      listRef.current?.scrollToEnd({ animated: true });
    }, 1200);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* ── Header ── */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backTxt}>← Back</Text>
        </TouchableOpacity>

        <View style={styles.vendorInfo}>
          <LinearGradient
            colors={[COLORS.gradStart, COLORS.gradEnd]}
            style={styles.avi}
          >
            <Text>📷</Text>
          </LinearGradient>
          <View>
            <Text style={styles.vendorName}>SilverLight Photography</Text>
            <Text style={styles.onlineStatus}>● Online now</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.moreBtn}>
          <Text style={styles.moreTxt}>⋯</Text>
        </TouchableOpacity>
      </View>

      {/* ── Messages list ── */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={0}
      >
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(m) => m.id}
          contentContainerStyle={styles.msgList}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: false })}
          renderItem={({ item: m }) => (
            <View style={[styles.msgWrap, m.from === "me" ? styles.msgWrapMe : styles.msgWrapThem]}>
              <View style={[styles.bubble, m.from === "me" ? styles.bubbleMe : styles.bubbleThem]}>
                <Text style={[styles.bubbleTxt, m.from === "me" && styles.bubbleTxtMe]}>
                  {m.text}
                </Text>
              </View>
              <Text style={styles.msgTime}>{m.time}</Text>
            </View>
          )}
        />

        {/* ── Input bar ── */}
        <View style={styles.inputBar}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            placeholderTextColor={COLORS.text3}
            value={input}
            onChangeText={setInput}
            onSubmitEditing={sendMessage}
            returnKeyType="send"
          />
          <TouchableOpacity onPress={sendMessage} activeOpacity={0.85}>
            <LinearGradient
              colors={[COLORS.gradStart, COLORS.gradEnd]}
              style={styles.sendBtn}
            >
              <Text style={styles.sendIco}>➤</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.cream },

  // Header
  header: {
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 10,
  },
  backBtn: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  backTxt: { fontSize: 12, color: COLORS.text2, fontWeight: "500" },
  vendorInfo: { flex: 1, flexDirection: "row", alignItems: "center", gap: 10 },
  avi: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  vendorName: { fontSize: 14, fontWeight: "700", color: COLORS.ink },
  onlineStatus: { fontSize: 11, color: COLORS.sage, fontWeight: "500" },
  moreBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  moreTxt: { fontSize: 19, color: COLORS.text2 },

  // Messages
  msgList: { padding: 16, gap: 12 },
  msgWrap: { maxWidth: "80%", gap: 3 },
  msgWrapMe: { alignSelf: "flex-end", alignItems: "flex-end" },
  msgWrapThem: { alignSelf: "flex-start" },
  bubble: {
    padding: 10,
    paddingHorizontal: 14,
    borderRadius: 18,
  },
  bubbleThem: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderBottomLeftRadius: 5,
    ...SHADOWS.sm,
  },
  bubbleMe: {
    backgroundColor: COLORS.gradStart,
    borderBottomRightRadius: 5,
  },
  bubbleTxt: { fontSize: 13, color: COLORS.ink, lineHeight: 20 },
  bubbleTxtMe: { color: "#fff" },
  msgTime: { fontSize: 10, color: COLORS.text3, paddingHorizontal: 4 },

  // Input bar
  inputBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    padding: 10,
    paddingHorizontal: 14,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 24,
    fontSize: 13,
    color: COLORS.ink,
    backgroundColor: COLORS.cream,
    ...SHADOWS.sm,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    ...SHADOWS.glow,
  },
  sendIco: { fontSize: 16, color: "#fff" },
});
