/**
 * index.tsx  →  screens/LandingScreen
 * ──────────────────────────────────────────────
 * The very first screen the user sees.
 * Shows the Zoki Kasal logo and lets the user
 * pick "Customer" or "Vendor" to continue.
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
import { COLORS, RADIUS, SHADOWS } from "./theme";

// ── Role cards data ──────────────────────────────────
const ROLES = [
  {
    emoji: "💍",
    title: "Customer",
    subtitle: "Find & book wedding suppliers",
    iconBg: "#fce8ef",
    route: "/customer/signup",
  },
  {
    emoji: "🏪",
    title: "Vendor",
    subtitle: "List your wedding services",
    iconBg: "#e8effe",
    route: "/vendor/register",
  },
] as const;

export default function LandingScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.cream} />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Logo ── */}
        <View style={styles.logoBlock}>
          <LinearGradient
            colors={[COLORS.gradStart, COLORS.gradEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.ringMark}
          >
            <Text style={styles.ringEmoji}>💍</Text>
          </LinearGradient>
          <View style={styles.brandRow}>
            <Text style={styles.brandZoki}>Zoki</Text>
            <Text style={styles.brandKasal}> Kasal</Text>
          </View>
        </View>

        {/* ── Tagline ── */}
        <Text style={styles.tagline}>
          Plan Your Dream Wedding. Within Your Budget.
        </Text>

        {/* ── Role selection ── */}
        <Text style={styles.continueLabel}>CONTINUE AS</Text>
        <View style={styles.roleList}>
          {ROLES.map((role) => (
            <TouchableOpacity
              key={role.title}
              style={styles.roleCard}
              activeOpacity={0.85}
              onPress={() => router.push(role.route as any)}
            >
              <View style={[styles.roleIcon, { backgroundColor: role.iconBg }]}>
                <Text style={styles.roleEmoji}>{role.emoji}</Text>
              </View>
              <View style={styles.roleText}>
                <Text style={styles.roleTitle}>{role.title}</Text>
                <Text style={styles.roleSub}>{role.subtitle}</Text>
              </View>
              <Text style={styles.roleArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Already have an account ── */}
        <View style={styles.loginRow}>
          <Text style={styles.loginText}>Already have an account? </Text>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => router.push("/login")}
          >
            <Text style={styles.loginLink}>Log in</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scroll: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
    paddingVertical: 32,
  },

  // Logo block
  logoBlock: {
    alignItems: "center",
    marginBottom: 24,
  },
  ringMark: {
    width: 88,
    height: 88,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
    ...SHADOWS.glow,
  },
  ringEmoji: {
    fontSize: 38,
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  brandZoki: {
    fontFamily: "serif",
    fontSize: 52,
    fontWeight: "700",
    color: COLORS.rose,
    letterSpacing: -2,
    lineHeight: 58,
  },
  brandKasal: {
    fontFamily: "serif",
    fontSize: 36,
    fontWeight: "500",
    fontStyle: "italic",
    color: COLORS.ink2,
    letterSpacing: -1,
    lineHeight: 58,
  },

  // Tagline
  tagline: {
    fontFamily: "serif",
    fontSize: 15,
    fontStyle: "italic",
    color: COLORS.text2,
    textAlign: "center",
    marginBottom: 36,
    lineHeight: 22,
    maxWidth: 260,
  },

  // Role selection
  continueLabel: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 2.5,
    color: COLORS.text3,
    marginBottom: 14,
  },
  roleList: {
    width: "100%",
    gap: 11,
    marginBottom: 28,
  },
  roleCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    paddingVertical: 16,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    ...SHADOWS.sm,
  },
  roleIcon: {
    width: 50,
    height: 50,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  roleEmoji: {
    fontSize: 24,
  },
  roleText: {
    flex: 1,
  },
  roleTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.ink,
    marginBottom: 2,
  },
  roleSub: {
    fontSize: 12,
    color: COLORS.text2,
  },
  roleArrow: {
    fontSize: 22,
    color: COLORS.text2,
  },

  // Login row
  loginRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  loginText: {
    fontSize: 13,
    color: COLORS.text2,
  },
  loginLink: {
    fontSize: 13,
    color: COLORS.rose,
    fontWeight: "600",
  },
});