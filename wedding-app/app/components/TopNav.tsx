/**
 * TopNav.tsx
 * ──────────────────────────────────────────────
 * Shared top navigation bar used on multi-step
 * (non-tab) screens. Shows a back button, logo,
 * and an optional step chip (e.g. "1 of 4").
 *
 * The logo is always perfectly centered by using
 * absolute positioning for the left/right items.
 *
 * Usage:
 *   <TopNav onBack={() => router.back()} step="1 of 4" />
 */

import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS, SHADOWS } from "../theme";

interface Props {
  onBack: () => void;
  step?: string;   // "1 of 4" – optional
}

export default function TopNav({ onBack, step }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.nav, { paddingTop: insets.top, height: 52 + insets.top }]}>
      {/* Back button — absolutely pinned to the left */}
      <TouchableOpacity
        style={[styles.side, styles.sideLeft]}
        onPress={onBack}
        activeOpacity={0.7}
      >
        <View style={styles.backBtn}>
          <Text style={styles.backTxt}>← Back</Text>
        </View>
      </TouchableOpacity>

      {/* Logo — always centered in the nav bar */}
      <View style={styles.logo}>
        <Text style={styles.logoRing}>💍</Text>
        <Text style={styles.logoTxt}>
          Zoki <Text style={styles.logoItalic}>Kasal</Text>
        </Text>
      </View>

      {/* Step chip — absolutely pinned to the right */}
      <View style={[styles.side, styles.sideRight]}>
        {step ? (
          <View style={styles.chip}>
            <Text style={styles.chipTxt}>{step}</Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  nav: {
    height: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",   // centers the logo
    paddingHorizontal: 14,
    backgroundColor: "rgba(251,248,244,0.96)",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(235,230,242,0.9)",
    position: "relative",
    ...SHADOWS.sm,
  },

  // Left/right slots sit absolutely so they never nudge the logo
  side: {
    position: "absolute",
    top: 0,
    bottom: 0,
    justifyContent: "center",
  },
  sideLeft: { left: 14 },
  sideRight: { right: 14 },

  backBtn: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 24,
  },
  backTxt: {
    fontSize: 12,
    color: COLORS.text2,
    fontWeight: "500",
  },

  // Logo — centered
  logo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  logoRing: {
    fontSize: 17,
  },
  logoTxt: {
    fontFamily: "serif",
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.rose,
    letterSpacing: -0.2,
  },
  logoItalic: {
    fontStyle: "italic",
    fontWeight: "500",
    color: COLORS.ink2,
  },

  // Step chip
  chip: {
    backgroundColor: COLORS.plumSoft,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  chipTxt: {
    fontSize: 9,
    color: COLORS.plum,
    fontWeight: "700",
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
});
