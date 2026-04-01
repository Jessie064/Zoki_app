/**
 * vendor/profile-setup.tsx  →  VendorProfileSetupScreen  (Step 3 of 4)
 * ──────────────────────────────────────────────
 * Vendor fills in category, barangay, price, description,
 * and contact number. Barangay uses a searchable dropdown.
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
  ScrollView,
  FlatList,
} from "react-native";
import { useRouter } from "expo-router";
import TopNav from "../components/TopNav";

import FormInput from "../components/FormInput";
import GradientButton from "../components/GradientButton";
import { BARANGAYS } from "../constants/data";
import { COLORS, RADIUS, SHADOWS } from "../theme";

const CATEGORIES = [
  "📷 Photographer / Videographer",
  "💐 Decoration / Florist",
  "🍽 Catering / Restaurant",
  "🏛 Venue / Hotel",
  "🎵 Entertainment / Band",
  "💄 Makeup & Hair",
  "🎂 Cake & Pastries",
];

export default function VendorProfileSetupScreen() {
  const router = useRouter();

  const [category, setCategory] = useState(CATEGORIES[0]);
  const [catOpen, setCatOpen] = useState(false);
  const [brgy, setBrgy] = useState("");
  const [brgyOpen, setBrgyOpen] = useState(false);
  const [price, setPrice] = useState("");
  const [desc, setDesc] = useState("");
  const [contact, setContact] = useState("");

  const filteredBrgy = brgy.length === 0
    ? BARANGAYS.slice(0, 6)
    : BARANGAYS.filter((b) => b.toLowerCase().includes(brgy.toLowerCase())).slice(0, 6);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.cream} />

      <TopNav onBack={() => router.back()} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled
      >
        <View style={styles.form}>
          <Text style={styles.formTitle}>Set up your profile ✍️</Text>
          <Text style={styles.formSub}>Help couples discover your wedding business.</Text>

          {/* ── Category picker ── */}
          <View style={styles.fieldWrap}>
            <Text style={styles.fieldLabel}>CATEGORY</Text>
            <TouchableOpacity
              style={styles.picker}
              onPress={() => setCatOpen(!catOpen)}
              activeOpacity={0.8}
            >
              <Text style={styles.pickerTxt}>{category}</Text>
              <Text style={styles.pickerArrow}>{catOpen ? "▲" : "▼"}</Text>
            </TouchableOpacity>
            {catOpen && (
              <View style={styles.dropdown}>
                {CATEGORIES.map((c) => (
                  <TouchableOpacity
                    key={c}
                    style={styles.ddItem}
                    onPress={() => { setCategory(c); setCatOpen(false); }}
                  >
                    <Text style={[styles.ddTxt, category === c && styles.ddTxtOn]}>{c}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* ── Barangay search ── */}
          <View style={styles.fieldWrap}>
            <Text style={styles.fieldLabel}>BARANGAY</Text>
            <TextInput
              style={styles.input}
              placeholder="Search barangay..."
              placeholderTextColor={COLORS.text3}
              value={brgy}
              onChangeText={(t) => { setBrgy(t); setBrgyOpen(true); }}
              onFocus={() => setBrgyOpen(true)}
            />
            {brgyOpen && filteredBrgy.length > 0 && (
              <View style={styles.dropdown}>
                {filteredBrgy.map((b) => (
                  <TouchableOpacity
                    key={b}
                    style={styles.ddItem}
                    onPress={() => { setBrgy(b); setBrgyOpen(false); }}
                  >
                    <Text style={styles.ddTxt}>{b}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          <FormInput
            label="Starting Price"
            placeholder="e.g. ₱10,000"
            value={price}
            onChangeText={setPrice}
            keyboardType="default"
          />
          <FormInput
            label="Business Description"
            placeholder="What makes your service special?"
            value={desc}
            onChangeText={setDesc}
          />
          <FormInput
            label="Contact Number"
            placeholder="+63 912 345 6789"
            keyboardType="phone-pad"
            value={contact}
            onChangeText={setContact}
          />

          <GradientButton
            label="Next: Upload Showcase →"
            onPress={() => router.push("/vendor/upload")}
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
  formSub: { fontSize: 13, color: COLORS.text2, marginBottom: 22, lineHeight: 20 },

  // Generic field wrapper
  fieldWrap: { marginBottom: 15, position: "relative", zIndex: 10 },
  fieldLabel: {
    fontSize: 10, fontWeight: "700", color: COLORS.text2,
    marginBottom: 6, letterSpacing: 0.8,
  },

  // Picker (category)
  picker: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 13,
    paddingHorizontal: 15,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.white,
    ...SHADOWS.sm,
  },
  pickerTxt: { fontSize: 14, color: COLORS.ink, flex: 1 },
  pickerArrow: { fontSize: 12, color: COLORS.text2 },

  // Shared input
  input: {
    paddingVertical: 13,
    paddingHorizontal: 15,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    fontSize: 14,
    color: COLORS.ink,
    backgroundColor: COLORS.white,
    ...SHADOWS.sm,
  },

  // Dropdown
  dropdown: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    marginTop: 4,
    overflow: "hidden",
    ...SHADOWS.lg,
  },
  ddItem: {
    paddingVertical: 11,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cream2,
  },
  ddTxt: { fontSize: 13, color: COLORS.ink },
  ddTxtOn: { color: COLORS.rose, fontWeight: "700" },
});
