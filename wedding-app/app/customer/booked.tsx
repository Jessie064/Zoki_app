/**
 * customer/booked.tsx  →  BookedSuccessScreen
 * ──────────────────────────────────────────────
 * Shown after a customer books a vendor.
 * Displays a randomised booking reference number.
 */

import React, { useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  SafeAreaView,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import GradientButton from "../components/GradientButton";
import { COLORS, RADIUS, SHADOWS } from "../theme";

export default function BookedScreen() {
  const router = useRouter();

  // Generate a booking reference once when screen mounts
  const refCode = useMemo(
    () => `ZK-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 8999)}`,
    []
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.content}>
        {/* Animated pulse icon */}
        <LinearGradient
          colors={[COLORS.gradStart, COLORS.gradEnd]}
          style={styles.successIcon}
        >
          <Text style={styles.successEmoji}>🎉</Text>
        </LinearGradient>

        <Text style={styles.title}>Vendor Booked!</Text>
        <Text style={styles.sub}>
          Your inquiry has been sent. The vendor will contact you soon.
          Your wedding is going to be magical!
        </Text>

        {/* Reference number */}
        <View style={styles.refCard}>
          <Text style={styles.refLabel}>BOOKING REFERENCE</Text>
          <Text style={styles.refCode}>{refCode}</Text>
        </View>

        {/* Action buttons */}
        <View style={styles.btns}>
          <GradientButton
            label="Browse More Suppliers"
            onPress={() => router.push("/customer/browse")}
          />
          <GradientButton
            label="Back to Home"
            outline
            onPress={() => router.push("/customer/home")}
            style={{ marginTop: 10 }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },

  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 36,
  },

  // Success icon
  successIcon: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 22,
    ...SHADOWS.glow,
  },
  successEmoji: { fontSize: 40 },

  // Text
  title: {
    fontFamily: "serif",
    fontSize: 30,
    fontWeight: "700",
    color: COLORS.ink,
    marginBottom: 9,
    letterSpacing: -0.5,
  },
  sub: {
    fontSize: 13,
    color: COLORS.text2,
    lineHeight: 22,
    textAlign: "center",
    marginBottom: 24,
    maxWidth: 275,
  },

  // Reference card
  refCard: {
    backgroundColor: COLORS.cream,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingVertical: 14,
    paddingHorizontal: 22,
    marginBottom: 26,
    alignItems: "center",
    ...SHADOWS.sm,
  },
  refLabel: {
    fontSize: 10,
    color: COLORS.text3,
    textTransform: "uppercase",
    letterSpacing: 0.9,
    marginBottom: 4,
    fontWeight: "600",
  },
  refCode: {
    fontFamily: "serif",
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.rose,
    letterSpacing: 1,
  },

  btns: { width: "100%", maxWidth: 320 },
});
