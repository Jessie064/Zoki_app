/**
 * vendor/inquiries.tsx  →  InquiriesScreen
 * ──────────────────────────────────────────────
 * Lists all customer inquiries with tabs to filter
 * by All / New / Pending / Confirmed.
 * Tapping an inquiry opens the Booking Detail screen.
 */

import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  FlatList,
} from "react-native";
import { useRouter } from "expo-router";
import TopNav from "../components/TopNav";
import { INQUIRIES, Inquiry, InquiryStatus } from "../constants/data";
import { COLORS, RADIUS, SHADOWS } from "../theme";

type Filter = "all" | InquiryStatus;

const TABS: { key: Filter; label: string }[] = [
  { key: "all",       label: "All" },
  { key: "new",       label: "New" },
  { key: "pending",   label: "Pending" },
  { key: "confirmed", label: "Confirmed" },
];

// Status badge colours
const STATUS_STYLE: Record<InquiryStatus, { bg: string; color: string }> = {
  new:       { bg: COLORS.roseSoft,  color: COLORS.rose },
  pending:   { bg: COLORS.goldSoft,  color: COLORS.gold2 },
  confirmed: { bg: COLORS.sageSoft,  color: COLORS.sage },
};

const NEW_COUNT = INQUIRIES.filter((i) => i.status === "new").length;

export default function InquiriesScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>("all");

  const displayed =
    filter === "all" ? INQUIRIES : INQUIRIES.filter((i) => i.status === filter);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* ── Top nav ── */}
      <View style={styles.topRow}>
        <TopNav onBack={() => router.back()} />
        <TouchableOpacity style={styles.bellBtn}>
          <Text>🔔</Text>
        </TouchableOpacity>
      </View>

      {/* ── Header ── */}
      <View style={styles.header}>
        <Text style={styles.title}>Inquiries &amp; Bookings</Text>
        <Text style={styles.sub}>Manage your client requests</Text>
      </View>

      {/* ── Filter tabs ── */}
      <View style={styles.tabs}>
        {TABS.map((t) => (
          <TouchableOpacity
            key={t.key}
            style={styles.tab}
            onPress={() => setFilter(t.key)}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabTxt, filter === t.key && styles.tabTxtOn]}>
              {t.label}
            </Text>
            {/* Badge on "All" tab */}
            {t.key === "all" && (
              <View style={styles.badge}>
                <Text style={styles.badgeTxt}>{NEW_COUNT}</Text>
              </View>
            )}
            {filter === t.key && <View style={styles.tabLine} />}
          </TouchableOpacity>
        ))}
      </View>

      {/* ── Inquiry cards ── */}
      <FlatList
        data={displayed}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.empty}>No inquiries in this category.</Text>
        }
        renderItem={({ item }) => {
          const statusStyle = STATUS_STYLE[item.status];
          return (
            <TouchableOpacity
              style={[styles.card, item.status === "new" && styles.cardNew]}
              onPress={() =>
                router.push({ pathname: "/vendor/booking-detail", params: { id: item.id } })
              }
              activeOpacity={0.85}
            >
              {/* NEW label for new inquiries */}
              {item.status === "new" && (
                <View style={styles.newBadge}>
                  <Text style={styles.newBadgeTxt}>NEW</Text>
                </View>
              )}

              {/* Avatar circle */}
              <View style={styles.avi}>
                <Text style={styles.aviTxt}>{item.initials}</Text>
              </View>

              {/* Info */}
              <View style={styles.info}>
                <Text style={styles.clientName}>{item.client}</Text>
                <Text style={styles.msgPreview} numberOfLines={1}>
                  {item.message}
                </Text>
                <View style={styles.meta}>
                  <Text style={styles.date}>📅 {item.date}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
                    <Text style={[styles.statusTxt, { color: statusStyle.color }]}>
                      {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                    </Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.cream },

  // Hack: TopNav is a separate component so we layer a bell button on the same row
  topRow: { flexDirection: "row", alignItems: "center" },
  bellBtn: {
    position: "absolute",
    right: 18,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.cream,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },

  header: {
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  title: { fontFamily: "serif", fontSize: 22, fontWeight: "700", color: COLORS.ink, letterSpacing: -0.4, marginBottom: 2 },
  sub: { fontSize: 12, color: COLORS.text2 },

  // Tabs
  tabs: {
    flexDirection: "row",
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    position: "relative",
  },
  tabTxt: { fontSize: 12, fontWeight: "600", color: COLORS.text2 },
  tabTxtOn: { color: COLORS.rose },
  tabLine: { position: "absolute", bottom: -1, left: 0, right: 0, height: 2.5, backgroundColor: COLORS.rose },
  badge: {
    position: "absolute",
    top: 8,
    right: "20%",
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.rose,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeTxt: { fontSize: 9, fontWeight: "700", color: "#fff" },

  // List
  list: { padding: 14, gap: 10, paddingBottom: 40 },
  empty: { textAlign: "center", padding: 48, color: COLORS.text2, fontSize: 13, fontStyle: "italic" },

  // Inquiry card
  card: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    padding: 14,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 13,
    position: "relative",
    ...SHADOWS.sm,
  },
  cardNew: { borderColor: COLORS.rose2 },

  // NEW badge overlay
  newBadge: {
    position: "absolute",
    top: 12,
    right: 14,
    backgroundColor: COLORS.gradStart,
    borderRadius: 20,
    paddingVertical: 3,
    paddingHorizontal: 8,
  },
  newBadgeTxt: { fontSize: 9, fontWeight: "700", color: "#fff", letterSpacing: 0.5 },

  // Avatar
  avi: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.gradStart,
    alignItems: "center",
    justifyContent: "center",
    ...SHADOWS.sm,
  },
  aviTxt: { fontFamily: "serif", fontSize: 17, fontWeight: "700", color: "#fff" },

  // Info
  info: { flex: 1, paddingRight: 40 },
  clientName: { fontSize: 14, fontWeight: "700", color: COLORS.ink, marginBottom: 2 },
  msgPreview: { fontSize: 12, color: COLORS.text2, marginBottom: 5 },
  meta: { flexDirection: "row", alignItems: "center", gap: 8 },
  date: { fontSize: 10, color: COLORS.text3 },
  statusBadge: { paddingVertical: 2, paddingHorizontal: 8, borderRadius: 12 },
  statusTxt: { fontSize: 10, fontWeight: "600" },
});
