/**
 * customer/home.tsx  →  CustomerHomeScreen
 * ──────────────────────────────────────────────
 * Main hub for customers after login.
 * Shows budget card, quick actions, and supplier categories.
 * Has a bottom tab bar shared by all customer screens.
 */

import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS, RADIUS, SHADOWS } from "../theme";
import BottomNav from "../components/BottomNav";

// ── Supplier categories shown on the home feed ──
const CATEGORIES = [
  { emoji: "🏛", name: "Venue",          count: "18 suppliers nearby", filter: "Venue" },
  { emoji: "🍽", name: "Catering",       count: "24 suppliers nearby", filter: "Catering" },
  { emoji: "📷", name: "Photo & Video",  count: "31 suppliers nearby", filter: "Photographer" },
  { emoji: "💐", name: "Decoration",     count: "16 suppliers nearby", filter: "Decoration" },
  { emoji: "🎵", name: "Entertainment",  count: "12 suppliers nearby", filter: "Entertainment" },
];

// Category icon backgrounds
const CAT_BG = [
  ["#FDF2F5", "#FDE4EE"],
  ["#EDF6F2", "#E0EFF8"],
  ["#F3EFF9", "#F0E8F8"],
  ["#FFF5EE", "#FDF8EC"],
  ["#F0F4FF", "#E8EEFF"],
];

export default function CustomerHomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* ── Top bar ── */}
      <View style={styles.topBar}>
        <View>
          <Text style={styles.hiSmall}>Welcome back 👋</Text>
          <Text style={styles.hiName}>Maria Santos</Text>
        </View>
        <View style={styles.topBtns}>
          <TouchableOpacity style={styles.iconBtn} onPress={() => router.push("/customer/checklist")}>
            <Text>📋</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={() => router.push("/customer/chat")}>
            <Text>💬</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* ── Budget card ── */}
        <View style={styles.budgetWrap}>
          <LinearGradient
            colors={[COLORS.gradStart, COLORS.gradEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.budgetCard}
          >
            <View style={styles.budgetRow}>
              <View>
                <Text style={styles.budLbl}>Total Budget</Text>
                <Text style={styles.budAmt}>₱150,000</Text>
                <Text style={styles.budDays}>122 days to go</Text>
              </View>
              <View style={{ alignItems: "flex-end" }}>
                <Text style={styles.budLbl}>To Go</Text>
                <Text style={styles.budAmt}>₱45,000</Text>
                <Text style={styles.budDays}>remaining</Text>
              </View>
            </View>
            {/* Progress bar */}
            <View style={styles.barBg}>
              <View style={styles.barFill} />
            </View>
          </LinearGradient>
        </View>

        {/* ── Quick actions ── */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.quickRow}
        >
          {[
            { label: "🏪 Find Suppliers", route: "/customer/browse", rose: true },
            { label: "➕ Add Expense",    route: "/customer/checklist" },
            { label: "💬 Messages",       route: "/customer/chat" },
            { label: "☑️ Checklist",      route: "/customer/checklist" },
          ].map((q) => (
            <TouchableOpacity
              key={q.label}
              style={[styles.qBtn, q.rose && styles.qBtnRose]}
              onPress={() => router.push(q.route as any)}
              activeOpacity={0.75}
            >
              <Text style={[styles.qBtnTxt, q.rose && styles.qBtnTxtRose]}>{q.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ── Categories ── */}
        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>Supplier Categories</Text>
          <TouchableOpacity onPress={() => router.push("/customer/browse")}>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.catList}>
          {CATEGORIES.map((cat, i) => (
            <TouchableOpacity
              key={cat.name}
              style={styles.catRow}
              onPress={() =>
                router.push({ pathname: "/customer/browse", params: { filter: cat.filter } })
              }
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={CAT_BG[i % CAT_BG.length] as [string, string]}
                style={styles.catIcon}
              >
                <Text style={{ fontSize: 22 }}>{cat.emoji}</Text>
              </LinearGradient>
              <View style={styles.catInfo}>
                <Text style={styles.catName}>{cat.name}</Text>
                <Text style={styles.catCount}>{cat.count}</Text>
              </View>
              <Text style={styles.catArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 14 }} />
      </ScrollView>

      <BottomNav active="home" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.cream },

  // Top bar
  topBar: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  hiSmall: { fontSize: 11, color: COLORS.text2 },
  hiName: {
    fontFamily: "serif",
    fontSize: 19,
    fontWeight: "700",
    color: COLORS.ink,
    letterSpacing: -0.3,
  },
  topBtns: { flexDirection: "row", gap: 7 },
  iconBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.cream,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },

  scroll: { paddingBottom: 90 },

  // Budget card
  budgetWrap: { padding: 14, paddingBottom: 6 },
  budgetCard: {
    borderRadius: RADIUS.lg,
    padding: 17,
    ...SHADOWS.glow,
    overflow: "hidden",
  },
  budgetRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  budLbl: { fontSize: 10, color: "rgba(255,255,255,0.7)", letterSpacing: 0.9, textTransform: "uppercase", marginBottom: 3 },
  budAmt: { fontFamily: "serif", fontSize: 26, fontWeight: "700", color: "#fff", letterSpacing: -0.5 },
  budDays: { fontSize: 11, color: "rgba(255,255,255,0.65)", marginTop: 2 },
  barBg: { backgroundColor: "rgba(255,255,255,0.22)", borderRadius: 6, height: 5 },
  barFill: { height: 5, backgroundColor: "rgba(255,255,255,0.88)", borderRadius: 6, width: "70%" },

  // Quick actions
  quickRow: { paddingHorizontal: 18, paddingTop: 13, gap: 8 },
  qBtn: {
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    ...SHADOWS.sm,
  },
  qBtnRose: { backgroundColor: COLORS.roseSoft, borderColor: COLORS.rose },
  qBtnTxt: { fontSize: 12, fontWeight: "600", color: COLORS.text },
  qBtnTxtRose: { color: COLORS.rose },

  // Section header
  sectionHead: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 10,
  },
  sectionTitle: {
    fontFamily: "serif",
    fontSize: 19,
    fontWeight: "700",
    color: COLORS.ink,
    letterSpacing: -0.3,
  },
  seeAll: { fontSize: 12, color: COLORS.rose, fontWeight: "500" },

  // Categories
  catList: { paddingHorizontal: 18, gap: 9 },
  catRow: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    padding: 13,
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    ...SHADOWS.sm,
  },
  catIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  catInfo: { flex: 1 },
  catName: { fontSize: 14, fontWeight: "600", color: COLORS.ink, marginBottom: 1 },
  catCount: { fontSize: 11, color: COLORS.text2 },
  catArrow: { fontSize: 18, color: COLORS.text3 },
});
