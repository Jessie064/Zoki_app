/**
 * vendor/booking-detail.tsx  →  BookingDetailScreen
 * ──────────────────────────────────────────────
 * Shows full details of a single inquiry/booking.
 * Vendor can Confirm, Message Client, or Decline.
 * Receives `id` param from the inquiries list.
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
  Alert,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { INQUIRIES, InquiryStatus } from "../constants/data";
import GradientButton from "../components/GradientButton";
import TopNav from "../components/TopNav";
import { COLORS, RADIUS, SHADOWS } from "../theme";

const STATUS_STYLE: Record<InquiryStatus, { bg: string; color: string }> = {
  new:       { bg: COLORS.roseSoft, color: COLORS.rose },
  pending:   { bg: COLORS.goldSoft, color: COLORS.gold2 },
  confirmed: { bg: COLORS.sageSoft, color: COLORS.sage },
};

export default function BookingDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  // Find inquiry by id; fall back to first entry
  const inq = INQUIRIES.find((i) => i.id === id) ?? INQUIRIES[0];
  const status = STATUS_STYLE[inq.status];

  function handleConfirm() {
    Alert.alert("Booking Confirmed", `You confirmed ${inq.client}'s booking.`, [
      { text: "OK", onPress: () => router.back() },
    ]);
  }

  function handleDecline() {
    Alert.alert(
      "Decline Booking",
      `Are you sure you want to decline ${inq.client}'s inquiry?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Decline", style: "destructive", onPress: () => router.back() },
      ]
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <TopNav onBack={() => router.back()} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* ── Gradient hero ── */}
        <LinearGradient
          colors={[COLORS.gradStart, COLORS.gradEnd]}
          style={styles.hero}
        >
          <Text style={styles.heroName}>{inq.client}</Text>
          <Text style={styles.heroRef}>Booking Ref: {inq.id}</Text>
        </LinearGradient>

        <View style={styles.body}>
          {/* ── Booking details card ── */}
          <View style={styles.infoCard}>
            <Text style={styles.cardLabel}>BOOKING DETAILS</Text>

            {[
              { label: "Event Type",   value: inq.event },
              { label: "Wedding Date", value: inq.date },
              { label: "Guests",       value: inq.guests },
              { label: "Package",      value: inq.packageName },
              { label: "Amount",       value: inq.amount, highlight: true },
            ].map((row) => (
              <View key={row.label} style={styles.infoRow}>
                <Text style={styles.infoLbl}>{row.label}</Text>
                <Text style={[styles.infoVal, row.highlight && styles.infoValHighlight]}>
                  {row.value}
                </Text>
              </View>
            ))}

            {/* Status row */}
            <View style={styles.infoRow}>
              <Text style={styles.infoLbl}>Status</Text>
              <View style={[styles.statusChip, { backgroundColor: status.bg }]}>
                <Text style={[styles.statusTxt, { color: status.color }]}>
                  {inq.status.charAt(0).toUpperCase() + inq.status.slice(1)}
                </Text>
              </View>
            </View>
          </View>

          {/* ── Client contact card ── */}
          <View style={styles.infoCard}>
            <Text style={styles.cardLabel}>CLIENT CONTACT</Text>
            <View style={styles.infoRow}>
              <Text style={styles.infoLbl}>Name</Text>
              <Text style={styles.infoVal}>{inq.client}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLbl}>Phone</Text>
              <Text style={[styles.infoVal, styles.infoValHighlight]}>+63 912 345 6789</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLbl}>Email</Text>
              <Text style={[styles.infoVal, styles.infoValHighlight, { fontSize: 11 }]}>
                maria@email.com
              </Text>
            </View>
          </View>
        </View>

        {/* ── Action buttons ── */}
        <View style={styles.actions}>
          <GradientButton label="✓  Confirm Booking" onPress={handleConfirm} />

          <TouchableOpacity
            style={styles.msgBtn}
            onPress={() => router.push("/customer/chat")}
            activeOpacity={0.8}
          >
            <Text style={styles.msgBtnTxt}>💬  Message Client</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.declineBtn}
            onPress={handleDecline}
            activeOpacity={0.8}
          >
            <Text style={styles.declineTxt}>✕  Decline</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.cream },
  scroll: { flexGrow: 1 },

  // Hero
  hero: {
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 28,
    overflow: "hidden",
  },
  heroName: { fontFamily: "serif", fontSize: 22, fontWeight: "700", color: "#fff", marginBottom: 4, letterSpacing: -0.4 },
  heroRef: { fontSize: 11, color: "rgba(255,255,255,0.75)", letterSpacing: 0.5 },

  // Body
  body: { padding: 16, gap: 11 },

  // Info card
  infoCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    padding: 16,
    ...SHADOWS.sm,
  },
  cardLabel: {
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    color: COLORS.text3,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cream2,
  },
  infoLbl: { fontSize: 12, color: COLORS.text2 },
  infoVal: { fontSize: 13, fontWeight: "600", color: COLORS.ink },
  infoValHighlight: { color: COLORS.rose },

  // Status chip
  statusChip: { paddingVertical: 2, paddingHorizontal: 10, borderRadius: 12 },
  statusTxt: { fontSize: 11, fontWeight: "600" },

  // Action buttons
  actions: { paddingHorizontal: 18, gap: 9 },
  msgBtn: {
    paddingVertical: 14,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.sageSoft,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "rgba(90,143,123,0.3)",
  },
  msgBtnTxt: { fontSize: 14, fontWeight: "600", color: COLORS.sage },
  declineBtn: {
    paddingVertical: 14,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.white,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },
  declineTxt: { fontSize: 14, fontWeight: "600", color: COLORS.ink },
});
