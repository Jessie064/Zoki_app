/**
 * vendor/payment.tsx  →  VendorPaymentScreen  (Step 2 of 4)
 * ──────────────────────────────────────────────
 * Subscription activation page.
 * User picks GCash or PayMaya, enters reference/number.
 */

import React, { useState } from "react";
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
import TopNav from "../components/TopNav";

import FormInput from "../components/FormInput";
import GradientButton from "../components/GradientButton";
import { COLORS, RADIUS, SHADOWS } from "../theme";

type PayMethod = "gcash" | "paymaya";

const PAY_OPTIONS: { id: PayMethod; emoji: string; name: string; sub: string }[] = [
  { id: "gcash",   emoji: "📱", name: "GCash",   sub: "Pay with your GCash wallet" },
  { id: "paymaya", emoji: "💳", name: "PayMaya", sub: "Pay with PayMaya / Maya" },
];

export default function VendorPaymentScreen() {
  const router = useRouter();
  const [payMethod, setPayMethod] = useState<PayMethod>("gcash");
  const [refNum, setRefNum] = useState("");

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.cream} />

      <TopNav onBack={() => router.back()} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.form}>
          <Text style={styles.formTitle}>Activate your account 💳</Text>
          <Text style={styles.formSub}>
            Subscribe to start receiving inquiries from wedding couples.
          </Text>

          {/* ── Price card ── */}
          <LinearGradient
            colors={[COLORS.gradStart, COLORS.gradEnd]}
            style={styles.priceCard}
          >
            <Text style={styles.priceAmt}>₱249</Text>
            <Text style={styles.priceLbl}>per month · cancel anytime</Text>
          </LinearGradient>

          {/* ── Payment options ── */}
          <View style={styles.payOpts}>
            {PAY_OPTIONS.map((opt) => {
              const isOn = payMethod === opt.id;
              return (
                <TouchableOpacity
                  key={opt.id}
                  style={[styles.payOpt, isOn && styles.payOptOn]}
                  onPress={() => setPayMethod(opt.id)}
                  activeOpacity={0.8}
                >
                  <View style={styles.payLogo}>
                    <Text style={{ fontSize: 22 }}>{opt.emoji}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.payName}>{opt.name}</Text>
                    <Text style={styles.paySub}>{opt.sub}</Text>
                  </View>
                  {/* Radio */}
                  <View style={[styles.radio, isOn && styles.radioOn]}>
                    {isOn && <View style={styles.radioDot} />}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          <FormInput
            label="Account / Reference Number"
            placeholder={payMethod === "gcash" ? "Enter your GCash number" : "Enter your PayMaya number"}
            keyboardType="number-pad"
            value={refNum}
            onChangeText={setRefNum}
          />

          <GradientButton
            label="Confirm Payment →"
            onPress={() => router.push("/vendor/profile-setup")}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.cream },
  scroll: { flexGrow: 1 },
  form: { padding: 20, paddingTop: 22 },
  formTitle: { fontFamily: "serif", fontSize: 27, fontWeight: "700", color: COLORS.ink, letterSpacing: -0.5, marginBottom: 5 },
  formSub: { fontSize: 13, color: COLORS.text2, marginBottom: 18, lineHeight: 20 },

  // Price card
  priceCard: {
    borderRadius: RADIUS.lg,
    padding: 20,
    alignItems: "center",
    marginBottom: 18,
    overflow: "hidden",
    ...SHADOWS.glow,
  },
  priceAmt: { fontFamily: "serif", fontSize: 42, fontWeight: "700", color: "#fff", letterSpacing: -1 },
  priceLbl: { fontSize: 12, color: "rgba(255,255,255,0.82)", marginTop: 3 },

  // Payment options
  payOpts: { marginBottom: 14, gap: 10 },
  payOpt: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    padding: 14,
    backgroundColor: COLORS.white,
    ...SHADOWS.sm,
  },
  payOptOn: { borderColor: COLORS.rose, backgroundColor: COLORS.roseSoft },
  payLogo: {
    width: 46, height: 46, borderRadius: RADIUS.md,
    backgroundColor: COLORS.cream, borderWidth: 1.5,
    borderColor: COLORS.border, alignItems: "center", justifyContent: "center",
  },
  payName: { fontSize: 14, fontWeight: "700", color: COLORS.ink, marginBottom: 1 },
  paySub: { fontSize: 11, color: COLORS.text2 },
  radio: {
    width: 22, height: 22, borderRadius: 11,
    borderWidth: 2, borderColor: COLORS.border,
    alignItems: "center", justifyContent: "center",
  },
  radioOn: { borderColor: COLORS.rose, backgroundColor: COLORS.rose },
  radioDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#fff" },
});
