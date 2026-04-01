/**
 * customer/browse.tsx  →  BrowseScreen
 * ──────────────────────────────────────────────
 * Lists all vendors with search + category filter chips.
 * Tapping a vendor card opens the Vendor Detail screen.
 */

import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  FlatList,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import BottomNav from "../components/BottomNav";
import { VENDORS, Vendor, VendorCategory } from "../constants/data";
import { COLORS, RADIUS, SHADOWS } from "../theme";

type Filter = "All" | VendorCategory;

const FILTER_CHIPS: { label: string; value: Filter }[] = [
  { label: "All",          value: "All" },
  { label: "📷 Photo/Video", value: "Photographer" },
  { label: "💐 Decoration",  value: "Decoration" },
  { label: "🍽 Catering",    value: "Catering" },
  { label: "🏛 Venue",       value: "Venue" },
  { label: "🎵 Music",       value: "Entertainment" },
];

const CARD_BG: [string, string][] = [
  ["#FDF2F5", "#F8E6F0"],
  ["#EDF6F2", "#E4F0F8"],
  ["#FFF5EE", "#FDF8EC"],
  ["#F0EDF8", "#EDF2FA"],
];

export default function BrowseScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ filter?: string }>();

  // Initialise filter from navigation params (e.g. from home category tap)
  const [activeFilter, setActiveFilter] = useState<Filter>(
    (params.filter as Filter) ?? "All"
  );
  const [query, setQuery] = useState("");

  const filteredVendors: Vendor[] = useMemo(() => {
    return VENDORS.filter((v) => {
      const matchCat = activeFilter === "All" || v.category === activeFilter;
      const matchQ =
        !query ||
        v.name.toLowerCase().includes(query.toLowerCase()) ||
        v.location.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQ;
    });
  }, [activeFilter, query]);

  function openDetail(vendor: Vendor) {
    router.push({ pathname: "/customer/vendor-detail", params: { id: vendor.id } });
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* ── Header ── */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.title}>Find Suppliers</Text>
          <TouchableOpacity style={styles.iconBtn}>
            <Text>⚙️</Text>
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchWrap}>
          <Text style={styles.searchIco}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Photographers in Lahug..."
            placeholderTextColor={COLORS.text3}
            value={query}
            onChangeText={setQuery}
          />
        </View>

        {/* Filter chips */}
        <FlatList
          data={FILTER_CHIPS}
          keyExtractor={(c) => c.value}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.chip, activeFilter === item.value && styles.chipOn]}
              onPress={() => setActiveFilter(item.value)}
              activeOpacity={0.75}
            >
              <Text style={[styles.chipTxt, activeFilter === item.value && styles.chipTxtOn]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* ── Vendor cards ── */}
      <FlatList
        data={filteredVendors}
        keyExtractor={(v) => String(v.id)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.empty}>No suppliers found.</Text>
        }
        renderItem={({ item: v, index }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => openDetail(v)}
            activeOpacity={0.87}
          >
            {/* Card image area */}
            <LinearGradient
              colors={CARD_BG[index % CARD_BG.length]}
              style={styles.cardImg}
            >
              <Text style={styles.cardEmoji}>{v.emoji}</Text>
              <View style={styles.priceBadge}>
                <Text style={styles.priceTxt}>Starts at {v.price}</Text>
              </View>
            </LinearGradient>

            {/* Card body */}
            <View style={styles.cardBody}>
              <View style={styles.cardTop}>
                <Text style={styles.cardName}>{v.name}</Text>
                <Text style={styles.faveBtn}>🤍</Text>
              </View>
              <Text style={styles.cardSub}>📍 {v.location}, Cebu City</Text>
              <Text style={styles.cardStars}>
                ★★★★{parseFloat(v.rating) >= 4.8 ? "★" : "☆"}
                {"  "}
                <Text style={styles.cardRating}>{v.rating} ({v.reviews} reviews)</Text>
              </Text>

              {/* Action buttons */}
              <View style={styles.cardBtns}>
                <TouchableOpacity
                  style={styles.sBtn}
                  onPress={() => router.push("/customer/chat")}
                >
                  <Text style={styles.sBtnTxt}>💬 Chat</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.sBtn}>
                  <Text style={styles.sBtnTxt}>📋 Add to Plan</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.sBtn, styles.sBtnBook]}
                  onPress={() => router.push("/customer/booked")}
                >
                  <Text style={styles.sBtnBookTxt}>Book Now</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />

      <BottomNav active="browse" />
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
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 4,
  },
  title: {
    fontFamily: "serif",
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.ink,
    letterSpacing: -0.4,
  },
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

  // Search
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 18,
    marginVertical: 10,
    backgroundColor: COLORS.cream,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 26,
    paddingHorizontal: 14,
    paddingVertical: 10,
    ...SHADOWS.sm,
  },
  searchIco: { fontSize: 14, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 13, color: COLORS.ink },

  // Filter chips
  chips: { paddingHorizontal: 18, paddingBottom: 12, gap: 7 },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    ...SHADOWS.sm,
  },
  chipOn: { backgroundColor: COLORS.gradStart, borderColor: "transparent" },
  chipTxt: { fontSize: 12, color: COLORS.text2, fontWeight: "500" },
  chipTxtOn: { color: "#fff" },

  // List
  list: { padding: 14, gap: 13, paddingBottom: 90 },
  empty: { textAlign: "center", padding: 48, color: COLORS.text2, fontSize: 13, fontStyle: "italic" },

  // Vendor card
  card: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    overflow: "hidden",
    ...SHADOWS.sm,
  },
  cardImg: {
    height: 130,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  cardEmoji: { fontSize: 54 },
  priceBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(255,255,255,0.96)",
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 11,
    ...SHADOWS.sm,
  },
  priceTxt: { fontSize: 11, fontWeight: "700", color: COLORS.rose },

  cardBody: { padding: 13 },
  cardTop: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 4 },
  cardName: { fontSize: 15, fontWeight: "700", color: COLORS.ink, flex: 1 },
  faveBtn: { fontSize: 17 },
  cardSub: { fontSize: 12, color: COLORS.text2, marginBottom: 6 },
  cardStars: { fontSize: 12, color: COLORS.gold2, fontWeight: "600", marginBottom: 11 },
  cardRating: { color: COLORS.text2, fontWeight: "400" },

  cardBtns: { flexDirection: "row", gap: 7 },
  sBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },
  sBtnTxt: { fontSize: 11, fontWeight: "600", color: COLORS.text },
  sBtnBook: {
    backgroundColor: COLORS.gradStart,
    borderColor: "transparent",
    ...SHADOWS.glow,
  },
  sBtnBookTxt: { fontSize: 11, fontWeight: "600", color: "#fff" },
});
