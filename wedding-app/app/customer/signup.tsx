/**
 * customer/signup.tsx  →  CustomerSignupScreen  (Step 1 of 4)
 * ──────────────────────────────────────────────
 * Collects basic info: name, email, wedding date, password.
 * On "Continue" goes to the location picker (step 2).
 */

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import TopNav from "../components/TopNav";

import FormInput from "../components/FormInput";
import GradientButton from "../components/GradientButton";
import { COLORS } from "../theme";

export default function CustomerSignupScreen() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [weddingDate, setWeddingDate] = useState("");
  const [password, setPassword] = useState("");

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.cream} />

      {/* ── Top nav: back + logo + step chip ── */}
      <TopNav onBack={() => router.back()} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Hero banner ── */}
        <LinearGradient
          colors={[COLORS.gradStart, COLORS.gradEnd]}
          style={styles.hero}
        >
          <Text style={styles.heroTitle}>Plan your wedding ✨</Text>
          <Text style={styles.heroSub}>
            Create your account and start building your dream wedding in Cebu.
          </Text>
          {/* Wave cutout */}
          <View style={styles.heroWave} />
        </LinearGradient>

        {/* ── Form fields ── */}
        <View style={styles.form}>
          <FormInput
            label="Full Name"
            placeholder="Maria Santos"
            value={name}
            onChangeText={setName}
          />
          <FormInput
            label="Email"
            placeholder="maria@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
          <FormInput
            label="Wedding Date"
            placeholder="YYYY-MM-DD"
            value={weddingDate}
            onChangeText={setWeddingDate}
          />
          <FormInput
            label="Password"
            placeholder="Create a password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <GradientButton
            label="Continue →"
            onPress={() => router.push("/customer/location")}
          />

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.divLine} />
            <Text style={styles.divTxt}>already have an account?</Text>
            <View style={styles.divLine} />
          </View>

          <GradientButton
            label="Log in"
            outline
            onPress={() => router.push("/login")}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.cream },

  scroll: { flexGrow: 1 },

  // Hero banner
  hero: {
    paddingHorizontal: 22,
    paddingTop: 28,
    paddingBottom: 50,  // extra space for wave overlap
    position: "relative",
    overflow: "hidden",
  },
  heroTitle: {
    fontFamily: "serif",
    fontSize: 26,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  heroSub: {
    fontSize: 12,
    color: "rgba(255,255,255,0.75)",
    lineHeight: 18,
  },
  heroWave: {
    position: "absolute",
    bottom: -1,
    left: 0,
    right: 0,
    height: 28,
    backgroundColor: COLORS.cream,
    borderTopLeftRadius: 999,
    borderTopRightRadius: 999,
  },

  // Form
  form: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 32,
  },

  // Divider
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 16,
    gap: 10,
  },
  divLine: { flex: 1, height: 1, backgroundColor: COLORS.border },
  divTxt: { fontSize: 12, color: COLORS.text3, fontStyle: "italic" },
});
