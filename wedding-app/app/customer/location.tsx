/**
 * customer/location.tsx  →  LocationPickerScreen  (Step 2 of 4)
 * ──────────────────────────────────────────────
 * The user types a barangay name.
 * A dropdown shows filtered results.
 * On confirm, "Find Suppliers →" becomes tappable.
 */

import React, { useState } from "react";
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
import { useRouter } from "expo-router";
import TopNav from "../components/TopNav";

import GradientButton from "../components/GradientButton";
import { BARANGAYS } from "../constants/data";
import { COLORS, RADIUS, SHADOWS } from "../theme";

export default function LocationPickerScreen() {
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Filter barangays that match the typed query
  const filtered = query.length === 0
    ? BARANGAYS.slice(0, 8)   // show first 8 when empty
    : BARANGAYS.filter((b) => b.toLowerCase().includes(query.toLowerCase())).slice(0, 8);

  function pickBarangay(name: string) {
    setSelected(name);
    setQuery(name);
    setDropdownOpen(false);
  }

  function clearSelection() {
    setSelected(null);
    setQuery("");
    setDropdownOpen(false);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.cream} />

      <TopNav onBack={() => router.back()} />

      {/* ── Section header ── */}
      <View style={styles.heroBox}>
        <Text style={styles.heroIco}>📍</Text>
        <Text style={styles.heroTitle}>Where is your wedding?</Text>
        <Text style={styles.heroSub}>
          Search any of the <Text style={styles.heroHighlight}>80 barangays</Text> across Cebu City
        </Text>
      </View>

      {/* ── Search bar ── */}
      {/* ── Search + dropdown container ── */}
      <View style={styles.searchSection}>
        <View style={styles.searchWrap}>
          <Text style={styles.searchIco}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Type a barangay name..."
            placeholderTextColor={COLORS.text3}
            value={query}
            onChangeText={(t) => {
              setQuery(t);
              setSelected(null);
              setDropdownOpen(true);
            }}
            onFocus={() => setDropdownOpen(true)}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={clearSelection} style={styles.clearBtn}>
              <Text style={styles.clearTxt}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* ── Dropdown list ── */}
        {dropdownOpen && filtered.length > 0 && (
          <View style={styles.dropdown}>
            <FlatList
              data={filtered}
              keyExtractor={(item) => item}
              keyboardShouldPersistTaps="handled"
              renderItem={({ item }) => {
                const lower = item.toLowerCase();
                const q = query.toLowerCase();
                const idx = lower.indexOf(q);
                return (
                  <TouchableOpacity
                    style={styles.ddItem}
                    onPress={() => pickBarangay(item)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.ddItemTxt}>
                      📍{" "}
                      {idx >= 0 && query.length > 0 ? (
                        <>
                          {item.substring(0, idx)}
                          <Text style={styles.ddHighlight}>
                            {item.substring(idx, idx + query.length)}
                          </Text>
                          {item.substring(idx + query.length)}
                        </>
                      ) : (
                        item
                      )}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        )}
      </View>

      {/* ── Selected barangay card ── */}
      {selected && (
        <View style={styles.selectedCard}>
          <View style={styles.selectedIco}>
            <Text style={{ fontSize: 20 }}>📍</Text>
          </View>
          <View style={styles.selectedInfo}>
            <Text style={styles.selectedName}>{selected}</Text>
            <Text style={styles.selectedSub}>Cebu City, Cebu</Text>
          </View>
          <TouchableOpacity style={styles.changeBtn} onPress={clearSelection}>
            <Text style={styles.changeTxt}>Change</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* ── Footer button ── */}
      <View style={styles.footer}>
        <GradientButton
          label="Find Suppliers →"
          onPress={() => router.push("/customer/home")}
          style={selected ? undefined : styles.disabled}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.cream },

  // Hero
  heroBox: {
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingVertical: 20,
    paddingHorizontal: 22,
    alignItems: "center",
  },
  heroIco: { fontSize: 38, marginBottom: 10 },
  heroTitle: {
    fontFamily: "serif",
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.ink,
    marginBottom: 5,
    letterSpacing: -0.4,
  },
  heroSub: { fontSize: 12, color: COLORS.text2, textAlign: "center", lineHeight: 18 },
  heroHighlight: { color: COLORS.rose, fontWeight: "600" },

  // Search section wrapper (search bar + dropdown together)
  searchSection: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 8,
    zIndex: 50,
  },
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    paddingHorizontal: 14,
    paddingVertical: 12,
    ...SHADOWS.sm,
  },
  searchIco: { fontSize: 16, marginRight: 8 },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.ink,
    paddingVertical: 0,
  },
  clearBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.cream2,
    alignItems: "center",
    justifyContent: "center",
  },
  clearTxt: { fontSize: 10, color: COLORS.text2 },

  // Dropdown — flows naturally below the search bar with a small gap
  dropdown: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    marginTop: 6,
    maxHeight: 230,
    ...SHADOWS.lg,
  },
  ddItem: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cream2,
  },
  ddItemTxt: { fontSize: 13, color: COLORS.ink },
  ddHighlight: { fontWeight: "700", color: COLORS.rose },

  // Selected card
  selectedCard: {
    flexDirection: "row",
    alignItems: "center",
    margin: 18,
    padding: 16,
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: COLORS.rose,
    borderRadius: RADIUS.lg,
    gap: 14,
    ...SHADOWS.md,
  },
  selectedIco: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.gradStart,
    alignItems: "center",
    justifyContent: "center",
  },
  selectedInfo: { flex: 1 },
  selectedName: {
    fontFamily: "serif",
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.ink,
    marginBottom: 1,
  },
  selectedSub: { fontSize: 11, color: COLORS.text2 },
  changeBtn: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  changeTxt: { fontSize: 12, fontWeight: "600", color: COLORS.rose },

  // Footer
  footer: {
    padding: 18,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  disabled: { opacity: 0.45 },
});
