/**
 * vendor/dashboard.tsx  →  VendorDashboardScreen
 * ──────────────────────────────────────────────
 * IMMERSIVE: the purple/pink gradient flows all the
 * way to the top of the phone, behind the status bar.
 * insets.top pads the hero content below the notch/clock.
 */

import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS, RADIUS, SHADOWS } from "../theme";

const STATS = [
  { value: "24",  label: "Views" },
  { value: "7",   label: "Inquiries" },
  { value: "4.9", label: "Rating" },
];

const DASH_CARDS = [
  { emoji: "🏪", bg: ["#FDF2F5","#FDE4EE"] as [string,string], title: "Edit Profile",          sub: "Update info & packages",     route: "/vendor/profile-setup", badge: null },
  { emoji: "🎬", bg: ["#EDF6F2","#E0EFF8"] as [string,string], title: "Upload / Change Video", sub: "Showcase your best work",     route: "/vendor/upload",         badge: null },
  { emoji: "📩", bg: ["#FDF8EC","#FDF0D4"] as [string,string], title: "Inquiries & Bookings",  sub: "7 new messages waiting",      route: "/vendor/inquiries",      badge: "7" },
  { emoji: "💳", bg: ["#F3EFF9","#EEE8F8"] as [string,string], title: "Subscription",          sub: "Active — renews June 1",       route: "/vendor/payment",        badge: null },
];

export default function VendorDashboardScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();   // distance from top edge to safe content area

  return (
    <View style={styles.root}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Immersive gradient hero ── */}
        <LinearGradient
          colors={[COLORS.gradStart, COLORS.gradEnd]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.hero, { paddingTop: insets.top + 20 }]}
        >
          {/* Top bar: logo + logout */}
          <View style={styles.heroTop}>
            <View style={styles.heroLogo}>
              <Text style={{ fontSize: 20 }}>💍</Text>
              <Text style={styles.heroLogoTxt}>
                Zoki <Text style={styles.heroLogoItalic}>Kasal</Text>
              </Text>
            </View>
            <TouchableOpacity
              style={styles.logoutBtn}
              onPress={() => router.replace("/")}
              activeOpacity={0.8}
            >
              <Text style={styles.logoutTxt}>Logout</Text>
            </TouchableOpacity>
          </View>

          {/* Greeting */}
          <Text style={styles.dashHi}>Welcome back</Text>
          <Text style={styles.dashName}>Juan dela Cruz</Text>
          <Text style={styles.dashBiz}>SilverLight Photography</Text>

          {/* Live badge */}
          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.liveTxt}>Live &amp; Active</Text>
          </View>
        </LinearGradient>

        {/* ── Floating stats — overlap the hero bottom edge ── */}
        <View style={styles.statsRow}>
          {STATS.map((s) => (
            <View key={s.label} style={styles.statCard}>
              <Text style={styles.statNum}>{s.value}</Text>
              <Text style={styles.statLbl}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* ── Dashboard cards ── */}
        <View style={styles.cards}>
          {DASH_CARDS.map((card) => (
            <TouchableOpacity
              key={card.title}
              style={styles.card}
              onPress={() => router.push(card.route as any)}
              activeOpacity={0.85}
            >
              <LinearGradient colors={card.bg} style={styles.cardIco}>
                <Text style={{ fontSize: 21 }}>{card.emoji}</Text>
              </LinearGradient>
              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>{card.title}</Text>
                <Text style={styles.cardSub}>{card.sub}</Text>
              </View>
              {card.badge ? (
                <LinearGradient colors={[COLORS.gradStart, COLORS.gradEnd]} style={styles.badge}>
                  <Text style={styles.badgeTxt}>{card.badge}</Text>
                </LinearGradient>
              ) : (
                <Text style={styles.cardArrow}>›</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Bottom safe area spacer */}
        <View style={{ height: insets.bottom + 24 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  // Plain View root — no SafeAreaView, so gradient reaches the top edge
  root: { flex: 1, backgroundColor: COLORS.cream },

  // Immersive hero — no top padding here; paddingTop applied dynamically
  hero: {
    paddingHorizontal: 20,
    paddingBottom: 60,
    overflow: "hidden",
  },
  heroTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 18 },
  heroLogo: { flexDirection: "row", alignItems: "center", gap: 7 },
  heroLogoTxt: { fontFamily: "serif", fontSize: 20, fontWeight: "700", color: "#fff", letterSpacing: -0.2 },
  heroLogoItalic: { fontStyle: "italic", fontWeight: "500", color: "rgba(255,255,255,0.8)" },
  logoutBtn: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.3)",
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  logoutTxt: { fontSize: 12, fontWeight: "600", color: "#fff" },
  dashHi: { fontSize: 12, color: "rgba(255,255,255,0.7)", fontStyle: "italic", marginBottom: 3 },
  dashName: { fontFamily: "serif", fontSize: 26, fontWeight: "700", color: "#fff", letterSpacing: -0.4, marginBottom: 3 },
  dashBiz: { fontSize: 12, color: "rgba(255,255,255,0.65)" },
  liveBadge: {
    flexDirection: "row", alignItems: "center", gap: 6, alignSelf: "flex-start",
    marginTop: 11, backgroundColor: "rgba(255,255,255,0.18)",
    paddingVertical: 5, paddingHorizontal: 13, borderRadius: 20,
  },
  liveDot: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: "#7CFFCF" },
  liveTxt: { fontSize: 11, color: "rgba(255,255,255,0.9)", fontWeight: "600" },

  // Floating stats
  statsRow: { flexDirection: "row", gap: 9, marginHorizontal: 16, marginTop: -38, marginBottom: 16, zIndex: 2 },
  statCard: {
    flex: 1, backgroundColor: COLORS.white, borderRadius: RADIUS.md,
    paddingVertical: 13, alignItems: "center",
    ...SHADOWS.lg, borderWidth: 1, borderColor: COLORS.border,
  },
  statNum: { fontFamily: "serif", fontSize: 23, fontWeight: "700", color: COLORS.rose, letterSpacing: -0.4 },
  statLbl: { fontSize: 9, color: COLORS.text2, marginTop: 3, fontWeight: "600", textTransform: "uppercase", letterSpacing: 0.5 },

  // Cards
  cards: { paddingHorizontal: 16, gap: 10 },
  card: {
    backgroundColor: COLORS.white, borderWidth: 1.5, borderColor: COLORS.border,
    borderRadius: RADIUS.lg, padding: 15, flexDirection: "row", alignItems: "center", gap: 14, ...SHADOWS.sm,
  },
  cardIco: { width: 48, height: 48, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  cardText: { flex: 1 },
  cardTitle: { fontSize: 14, fontWeight: "700", color: COLORS.ink, marginBottom: 2 },
  cardSub: { fontSize: 11, color: COLORS.text2 },
  cardArrow: { fontSize: 20, color: COLORS.text3 },
  badge: { borderRadius: 20, paddingVertical: 4, paddingHorizontal: 11 },
  badgeTxt: { fontSize: 11, fontWeight: "700", color: "#fff" },
});
