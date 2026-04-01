/**
 * customer/vendor-detail.tsx  →  VendorDetailScreen
 * ──────────────────────────────────────────────
 * Full detail view for a single vendor.
 * Receives `id` param from browse screen.
 * Shows hero, stats, description, and action buttons.
 */

import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { VENDORS } from "../constants/data";
import { COLORS, RADIUS, SHADOWS } from "../theme";

export default function VendorDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [faved, setFaved] = useState(false);

  // Find vendor by id; fall back to first vendor
  const vendor = VENDORS.find((v) => String(v.id) === id) ?? VENDORS[0];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.cream} />

      {/* ── Hero image area ── */}
      <LinearGradient
        colors={["#FDF2F5", "#F0EDF8"]}
        style={styles.hero}
      >
        <Text style={styles.heroEmoji}>{vendor.emoji}</Text>

        {/* Back + fave buttons */}
        <View style={styles.heroBtns}>
          <TouchableOpacity style={styles.heroBtn} onPress={() => router.back()}>
            <Text style={styles.heroBtnTxt}>←</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.heroBtn} onPress={() => setFaved(!faved)}>
            <Text style={styles.heroBtnTxt}>{faved ? "❤️" : "🤍"}</Text>
          </TouchableOpacity>
        </View>

        {/* Price pill */}
        <View style={styles.pricePill}>
          <Text style={styles.priceTxt}>Starts at {vendor.price}</Text>
        </View>
      </LinearGradient>

      {/* ── Scrollable body ── */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.body}>
        <Text style={styles.vendorName}>{vendor.name}</Text>
        <Text style={styles.vendorLoc}>📍 {vendor.location}, Cebu City</Text>
        <Text style={styles.vendorStars}>
          ★★★★{parseFloat(vendor.rating) >= 4.8 ? "★" : "☆"}
          {"  "}
          <Text style={styles.ratingTxt}>{vendor.rating} ({vendor.reviews} reviews)</Text>
        </Text>

        {/* Stats row */}
        <View style={styles.statsRow}>
          {[
            { value: "200+", label: "Weddings" },
            { value: vendor.rating, label: "Rating" },
            { value: "5yr", label: "Experience" },
          ].map((s) => (
            <View key={s.label} style={styles.statBox}>
              <Text style={styles.statNum}>{s.value}</Text>
              <Text style={styles.statLbl}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* About */}
        <Text style={styles.sectionLbl}>ABOUT</Text>
        <Text style={styles.desc}>{vendor.description}</Text>

        {/* Action buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => router.push("/customer/chat")}
          >
            <Text style={styles.actionBtnTxt}>💬 Chat</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionBtnTxt}>📋 Add to Plan</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionBtn, styles.actionBtnBook]}
            onPress={() => router.push("/customer/booked")}
          >
            <Text style={styles.actionBtnBookTxt}>Book Now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.cream },

  // Hero
  hero: {
    height: 220,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  heroEmoji: { fontSize: 76 },
  heroBtns: {
    position: "absolute",
    top: 14,
    left: 14,
    right: 14,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  heroBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.92)",
    alignItems: "center",
    justifyContent: "center",
    ...SHADOWS.md,
  },
  heroBtnTxt: { fontSize: 15 },
  pricePill: {
    position: "absolute",
    bottom: 14,
    right: 14,
    backgroundColor: "rgba(255,255,255,0.94)",
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 13,
    ...SHADOWS.sm,
  },
  priceTxt: { fontSize: 12, fontWeight: "700", color: COLORS.rose },

  // Body
  body: { padding: 18, paddingBottom: 40 },
  vendorName: {
    fontFamily: "serif",
    fontSize: 27,
    fontWeight: "700",
    color: COLORS.ink,
    letterSpacing: -0.5,
    marginBottom: 3,
  },
  vendorLoc: { fontSize: 13, color: COLORS.text2, marginBottom: 6 },
  vendorStars: { fontSize: 13, color: COLORS.gold2, fontWeight: "600", marginBottom: 16 },
  ratingTxt: { color: COLORS.text2, fontWeight: "400", fontSize: 12 },

  // Stats
  statsRow: { flexDirection: "row", gap: 8, marginBottom: 16 },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    padding: 12,
    alignItems: "center",
    ...SHADOWS.sm,
  },
  statNum: { fontFamily: "serif", fontSize: 21, fontWeight: "700", color: COLORS.rose },
  statLbl: {
    fontSize: 10,
    color: COLORS.text2,
    marginTop: 2,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  // About
  sectionLbl: {
    fontSize: 10,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.9,
    color: COLORS.text3,
    marginBottom: 8,
  },
  desc: { fontSize: 13, color: COLORS.text2, lineHeight: 22, marginBottom: 16 },

  // Actions
  actions: { flexDirection: "row", gap: 8 },
  actionBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
    ...SHADOWS.sm,
  },
  actionBtnTxt: { fontSize: 12, fontWeight: "600", color: COLORS.text },
  actionBtnBook: {
    backgroundColor: COLORS.gradStart,
    borderColor: "transparent",
    ...SHADOWS.glow,
  },
  actionBtnBookTxt: { fontSize: 12, fontWeight: "600", color: "#fff" },
});
