/**
 * vendor/register.tsx  →  VendorRegisterScreen  (Step 1 of 4)
 * ──────────────────────────────────────────────
 * Collects business name, owner name, email, password.
 * On continue → vendor subscription payment (step 2).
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

export default function VendorRegisterScreen() {
  const router = useRouter();

  const [bizName, setBizName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.cream} />

      <TopNav onBack={() => router.back()} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Hero banner ── */}
        <LinearGradient colors={[COLORS.gradStart, COLORS.gradEnd]} style={styles.hero}>
          <Text style={styles.heroTitle}>Join as a Vendor 🏪</Text>
          <Text style={styles.heroSub}>
            Reach engaged couples in Cebu and grow your wedding business.
          </Text>
          <View style={styles.heroWave} />
        </LinearGradient>

        {/* ── Form ── */}
        <View style={styles.form}>
          <FormInput
            label="Business Name"
            placeholder="SilverLight Photography"
            value={bizName}
            onChangeText={setBizName}
          />
          <FormInput
            label="Owner Name"
            placeholder="Juan dela Cruz"
            value={ownerName}
            onChangeText={setOwnerName}
          />
          <FormInput
            label="Email"
            placeholder="info@silverlight.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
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
            onPress={() => router.push("/vendor/payment")}
          />

          <View style={styles.divider}>
            <View style={styles.divLine} />
            <Text style={styles.divTxt}>already registered?</Text>
            <View style={styles.divLine} />
          </View>

          <GradientButton
            label="Log in as Vendor"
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
  hero: {
    paddingHorizontal: 22,
    paddingTop: 28,
    paddingBottom: 50,
    position: "relative",
    overflow: "hidden",
  },
  heroTitle: { fontFamily: "serif", fontSize: 26, fontWeight: "700", color: "#fff", letterSpacing: -0.5, marginBottom: 4 },
  heroSub: { fontSize: 12, color: "rgba(255,255,255,0.75)", lineHeight: 18 },
  heroWave: {
    position: "absolute", bottom: -1, left: 0, right: 0, height: 28,
    backgroundColor: COLORS.cream, borderTopLeftRadius: 999, borderTopRightRadius: 999,
  },
  form: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 32 },
  divider: { flexDirection: "row", alignItems: "center", marginVertical: 16, gap: 10 },
  divLine: { flex: 1, height: 1, backgroundColor: COLORS.border },
  divTxt: { fontSize: 12, color: COLORS.text3, fontStyle: "italic" },
});
