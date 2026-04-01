/**
 * login.tsx  →  LoginScreen
 * ──────────────────────────────────────────────
 * Shared login screen for Customer and Vendor.
 * The gradient hero is IMMERSIVE — it extends behind
 * the status bar using useSafeAreaInsets().
 */

import React, { useState } from "react";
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
import FormInput from "./components/FormInput";
import GradientButton from "./components/GradientButton";
import { COLORS, RADIUS, SHADOWS } from "./theme";

type Role = "customer" | "vendor";

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();   // top = height of status bar / notch

  const [role, setRole] = useState<Role>("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin() {
    router.push(role === "customer" ? "/customer/home" : "/vendor/dashboard");
  }

  return (
    <View style={styles.root}>

      {/* ── Immersive gradient hero — fills behind status bar ── */}
      <LinearGradient
        colors={[COLORS.gradStart, COLORS.gradEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.hero, { paddingTop: insets.top + 24 }]}
      >
        <Text style={styles.heroEmoji}>💍</Text>
        <Text style={styles.heroTitle}>
          Zoki <Text style={styles.heroItalic}>Kasal</Text>
        </Text>
        {/* White wave at the bottom of the hero */}
        <View style={styles.wave} />
      </LinearGradient>

      {/* ── Customer / Vendor tab ── */}
      <View style={styles.tabs}>
        {(["customer", "vendor"] as Role[]).map((r) => (
          <TouchableOpacity
            key={r}
            style={styles.tab}
            onPress={() => setRole(r)}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabTxt, role === r && styles.tabTxtOn]}>
              {r === "customer" ? "Customer" : "Vendor"}
            </Text>
            {role === r && <View style={styles.tabUnderline} />}
          </TouchableOpacity>
        ))}
      </View>

      {/* ── Form ── */}
      <ScrollView
        contentContainerStyle={styles.form}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.formTitle}>
          {role === "customer" ? "Welcome back 👋" : "Vendor Sign In 🏪"}
        </Text>
        <Text style={styles.formSub}>
          {role === "customer"
            ? "Sign in to continue planning your dream wedding."
            : "Sign in to your vendor dashboard."}
        </Text>

        <FormInput
          label="Email"
          placeholder="you@email.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <FormInput
          label="Password"
          placeholder="Enter your password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.forgotWrap} activeOpacity={0.7}>
          <Text style={styles.forgotTxt}>Forgot password?</Text>
        </TouchableOpacity>

        <GradientButton
          label={role === "customer" ? "Sign In" : "Sign In to Dashboard"}
          onPress={handleLogin}
        />

        <View style={styles.divider}>
          <View style={styles.divLine} />
          <Text style={styles.divTxt}>don't have an account?</Text>
          <View style={styles.divLine} />
        </View>

        <GradientButton
          label={role === "customer" ? "Create Account" : "Register as Vendor"}
          outline
          onPress={() =>
            router.push(role === "customer" ? "/customer/signup" : "/vendor/register")
          }
        />

        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Text style={styles.backTxt}>← Back to Home</Text>
        </TouchableOpacity>

        {/* Bottom safe area spacer */}
        <View style={{ height: insets.bottom + 16 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.white },

  // Immersive gradient hero (no SafeAreaView — fills to top edge)
  hero: {
    alignItems: "center",
    justifyContent: "flex-end",
    paddingBottom: 28,
    position: "relative",
  },
  heroEmoji: { fontSize: 32, marginBottom: 6 },
  heroTitle: {
    fontFamily: "serif",
    fontSize: 32,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: -1,
  },
  heroItalic: { fontStyle: "italic", fontWeight: "500", fontSize: 24, opacity: 0.85 },
  wave: {
    position: "absolute",
    bottom: -1,
    left: 0,
    right: 0,
    height: 32,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 999,
    borderTopRightRadius: 999,
  },

  // Tabs
  tabs: {
    flexDirection: "row",
    borderBottomWidth: 2,
    borderBottomColor: COLORS.border,
    marginHorizontal: 20,
  },
  tab: { flex: 1, paddingVertical: 12, alignItems: "center", position: "relative" },
  tabTxt: { fontSize: 13, fontWeight: "600", color: COLORS.text2 },
  tabTxtOn: { color: COLORS.rose },
  tabUnderline: {
    position: "absolute", bottom: -2, left: 0, right: 0,
    height: 2.5, backgroundColor: COLORS.rose,
  },

  // Form
  form: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 16 },
  formTitle: {
    fontFamily: "serif", fontSize: 27, fontWeight: "700",
    color: COLORS.ink, letterSpacing: -0.5, marginBottom: 5,
  },
  formSub: { fontSize: 13, color: COLORS.text2, marginBottom: 22, lineHeight: 20 },
  forgotWrap: { alignSelf: "flex-end", marginBottom: 16 },
  forgotTxt: { fontSize: 12, color: COLORS.rose, fontWeight: "500" },

  divider: { flexDirection: "row", alignItems: "center", marginVertical: 16, gap: 10 },
  divLine: { flex: 1, height: 1, backgroundColor: COLORS.border },
  divTxt: { fontSize: 12, color: COLORS.text3, fontStyle: "italic" },

  backBtn: {
    marginTop: 12, borderWidth: 1.5, borderColor: COLORS.border,
    borderRadius: RADIUS.lg, paddingVertical: 12, alignItems: "center", ...SHADOWS.sm,
  },
  backTxt: { fontSize: 13, color: COLORS.text2, fontWeight: "500" },
});
