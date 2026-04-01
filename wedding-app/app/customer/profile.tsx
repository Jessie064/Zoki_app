/**
 * customer/profile.tsx  →  CustomerProfileScreen
 * ──────────────────────────────────────────────
 * IMMERSIVE: the gradient hero extends behind the status
 * bar. insets.top pads the hero content so it isn't
 * obscured by the clock / notch.
 */

import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  Pressable,
} from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import BottomNav from "../components/BottomNav";
import { COLORS, RADIUS, SHADOWS } from "../theme";

const ACCOUNT_ITEMS = [
  { emoji: "✏️", bg: ["#FDF2F5","#FDE4EE"] as [string,string], title: "Edit Profile",    sub: "Name, photo, wedding date" },
  { emoji: "💰", bg: ["#FDF8EC","#FDF0D4"] as [string,string], title: "Budget Settings", sub: "Manage your wedding budget" },
  { emoji: "☑️", bg: ["#EDF6F2","#E0EFF8"] as [string,string], title: "My Checklist",    sub: "View your wedding timeline", route: "/customer/checklist" },
];

const PREF_ITEMS = [
  { emoji: "🔔", bg: ["#F3EFF9","#EEE8F8"] as [string,string], title: "Notifications",   sub: "Manage alerts & reminders" },
  { emoji: "🔒", bg: ["#FDF2F5","#FDE4EE"] as [string,string], title: "Privacy & Security", sub: "Password, data & privacy" },
];

export default function CustomerProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [logoutVisible, setLogoutVisible] = useState(false);

  function handleLogout() {
    setLogoutVisible(false);
    router.replace("/");
  }

  return (
    <View style={styles.root}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Immersive gradient hero ── */}
        <LinearGradient
          colors={[COLORS.gradStart, COLORS.gradEnd]}
          style={[styles.hero, { paddingTop: insets.top + 24 }]}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarEmoji}>👰</Text>
          </View>
          <Text style={styles.heroName}>Maria Santos</Text>
          <Text style={styles.heroEmail}>maria@email.com</Text>
          <View style={styles.weddingBadge}>
            <Text style={styles.weddingBadgeTxt}>💍 Wedding: Dec 14, 2025 · 122 days to go</Text>
          </View>
        </LinearGradient>

        {/* ── Stats row ── */}
        <View style={styles.statsRow}>
          {[
            { ico: "💍", bg: ["#FDF2F5","#FDE4EE"] as [string,string], value: "5",     label: "Booked" },
            { ico: "💰", bg: ["#FDF8EC","#FDF0D4"] as [string,string], value: "₱105k", label: "Spent" },
            { ico: "🤍", bg: ["#F3EFF9","#EEE8F8"] as [string,string], value: "12",    label: "Saved" },
          ].map((s) => (
            <View key={s.label} style={styles.statBox}>
              <LinearGradient colors={s.bg} style={styles.statIco}>
                <Text style={{ fontSize: 16 }}>{s.ico}</Text>
              </LinearGradient>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* ── Account section ── */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>ACCOUNT</Text>
          {ACCOUNT_ITEMS.map((item) => (
            <TouchableOpacity
              key={item.title}
              style={styles.row}
              activeOpacity={0.8}
              onPress={() => (item as any).route && router.push((item as any).route)}
            >
              <LinearGradient colors={item.bg} style={styles.rowIco}>
                <Text style={{ fontSize: 18 }}>{item.emoji}</Text>
              </LinearGradient>
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>{item.title}</Text>
                <Text style={styles.rowSub}>{item.sub}</Text>
              </View>
              <Text style={styles.rowArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Preferences section ── */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>PREFERENCES</Text>
          {PREF_ITEMS.map((item) => (
            <TouchableOpacity key={item.title} style={styles.row} activeOpacity={0.8}>
              <LinearGradient colors={item.bg} style={styles.rowIco}>
                <Text style={{ fontSize: 18 }}>{item.emoji}</Text>
              </LinearGradient>
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>{item.title}</Text>
                <Text style={styles.rowSub}>{item.sub}</Text>
              </View>
              <Text style={styles.rowArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Logout button ── */}
        <TouchableOpacity
          style={styles.logoutRow}
          activeOpacity={0.8}
          onPress={() => setLogoutVisible(true)}
        >
          <View style={styles.logoutIco}>
            <Text style={{ fontSize: 18 }}>🚪</Text>
          </View>
          <View>
            <Text style={styles.logoutTitle}>Log Out</Text>
            <Text style={styles.logoutSub}>You can always log back in</Text>
          </View>
        </TouchableOpacity>

        <View style={{ height: insets.bottom + 80 }} />
      </ScrollView>

      <BottomNav active="profile" />

      {/* ── Logout modal ── */}
      <Modal visible={logoutVisible} transparent animationType="fade">
        <Pressable style={styles.overlay} onPress={() => setLogoutVisible(false)}>
          <Pressable style={styles.sheet} onPress={() => {}}>
            <View style={styles.sheetIco}><Text style={{ fontSize: 28 }}>🚪</Text></View>
            <Text style={styles.sheetTitle}>Log out of Zoki Kasal?</Text>
            <Text style={styles.sheetSub}>
              You'll need to sign in again to access your wedding planning. Your data will be saved.
            </Text>
            <TouchableOpacity style={styles.confirmBtn} onPress={handleLogout}>
              <Text style={styles.confirmTxt}>Yes, Log Me Out</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelBtn} onPress={() => setLogoutVisible(false)}>
              <Text style={styles.cancelTxt}>Cancel, Stay Here</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.cream },

  // Immersive hero
  hero: { paddingBottom: 28, paddingHorizontal: 20, alignItems: "center" },
  avatar: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderWidth: 3, borderColor: "rgba(255,255,255,0.5)",
    alignItems: "center", justifyContent: "center", marginBottom: 12,
  },
  avatarEmoji: { fontSize: 34 },
  heroName: { fontFamily: "serif", fontSize: 24, fontWeight: "700", color: "#fff", letterSpacing: -0.4, marginBottom: 3 },
  heroEmail: { fontSize: 12, color: "rgba(255,255,255,0.7)" },
  weddingBadge: {
    marginTop: 10, backgroundColor: "rgba(255,255,255,0.18)",
    borderWidth: 1, borderColor: "rgba(255,255,255,0.3)",
    borderRadius: 20, paddingVertical: 5, paddingHorizontal: 14,
  },
  weddingBadgeTxt: { color: "#fff", fontSize: 11, fontWeight: "600" },

  // Stats
  statsRow: { flexDirection: "row", padding: 16, gap: 10, marginTop: 4 },
  statBox: {
    flex: 1, backgroundColor: COLORS.white, borderWidth: 1.5, borderColor: COLORS.border,
    borderRadius: RADIUS.lg, paddingVertical: 16, alignItems: "center", gap: 6, ...SHADOWS.md,
  },
  statIco: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  statValue: { fontFamily: "serif", fontSize: 22, fontWeight: "700", color: COLORS.ink, letterSpacing: -0.4, lineHeight: 26 },
  statLabel: { fontSize: 10, color: COLORS.text2, fontWeight: "600", textTransform: "uppercase", letterSpacing: 0.5 },

  // Sections
  section: { paddingHorizontal: 16, marginBottom: 6 },
  sectionLabel: { fontSize: 10, fontWeight: "700", color: COLORS.text3, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8, paddingHorizontal: 2 },
  row: {
    backgroundColor: COLORS.white, borderWidth: 1.5, borderColor: COLORS.border,
    borderRadius: RADIUS.md, padding: 14, flexDirection: "row", alignItems: "center",
    gap: 13, marginBottom: 8, ...SHADOWS.sm,
  },
  rowIco: { width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center", flexShrink: 0 },
  rowText: { flex: 1 },
  rowTitle: { fontSize: 14, fontWeight: "600", color: COLORS.ink, marginBottom: 1 },
  rowSub: { fontSize: 11, color: COLORS.text2 },
  rowArrow: { fontSize: 18, color: COLORS.text3 },

  // Logout row
  logoutRow: {
    marginHorizontal: 16, marginTop: 4, backgroundColor: COLORS.white,
    borderWidth: 1.5, borderColor: "#F5C0C0", borderRadius: RADIUS.md,
    padding: 14, flexDirection: "row", alignItems: "center", gap: 13, ...SHADOWS.sm,
  },
  logoutIco: { width: 40, height: 40, borderRadius: 12, backgroundColor: "#FFF2F2", alignItems: "center", justifyContent: "center" },
  logoutTitle: { fontSize: 14, fontWeight: "600", color: "#D94040" },
  logoutSub: { fontSize: 11, color: "#E07070" },

  // Modal
  overlay: { flex: 1, backgroundColor: "rgba(14,12,30,0.6)", justifyContent: "flex-end", alignItems: "center" },
  sheet: {
    backgroundColor: COLORS.white, borderTopLeftRadius: 24, borderTopRightRadius: 24,
    padding: 28, paddingBottom: 36, width: "100%", alignItems: "center",
  },
  sheetIco: { width: 64, height: 64, borderRadius: 20, backgroundColor: "#FFF2F2", alignItems: "center", justifyContent: "center", marginBottom: 16 },
  sheetTitle: { fontFamily: "serif", fontSize: 22, fontWeight: "700", color: COLORS.ink, marginBottom: 6, letterSpacing: -0.4 },
  sheetSub: { fontSize: 13, color: COLORS.text2, lineHeight: 20, textAlign: "center", marginBottom: 24, maxWidth: 260 },
  confirmBtn: { width: "100%", paddingVertical: 15, borderRadius: RADIUS.lg, backgroundColor: "#D94040", alignItems: "center", marginBottom: 9 },
  confirmTxt: { fontSize: 14, fontWeight: "700", color: "#fff" },
  cancelBtn: { width: "100%", paddingVertical: 15, borderRadius: RADIUS.lg, borderWidth: 1.5, borderColor: COLORS.border, alignItems: "center", backgroundColor: COLORS.white },
  cancelTxt: { fontSize: 14, fontWeight: "600", color: COLORS.ink },
});
