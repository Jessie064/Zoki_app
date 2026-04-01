/**
 * vendor/upload.tsx  →  VendorUploadScreen  (Step 4 of 4)
 * ──────────────────────────────────────────────
 * Vendor uploads a showcase video and selects
 * service tags. Tapping the upload zone simulates upload.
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

const SERVICE_TAGS = ["Prenuptial", "Ceremony", "Reception", "Same Day Edit", "Album"];

export default function VendorUploadScreen() {
  const router = useRouter();

  const [uploaded, setUploaded] = useState(false);
  const [videoTitle, setVideoTitle] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>(["Prenuptial"]);

  function toggleTag(tag: string) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }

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
          <Text style={styles.formTitle}>Your showcase video 🎬</Text>
          <Text style={styles.formSub}>
            Couples watch your video first — make it unforgettable!
          </Text>

          {/* ── Upload zone ── */}
          <TouchableOpacity
            style={[styles.uploadZone, uploaded && styles.uploadZoneDone]}
            onPress={() => setUploaded(true)}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={[COLORS.gradStart, COLORS.gradEnd]}
              style={styles.uploadIco}
            >
              <Text style={styles.uploadIcoTxt}>{uploaded ? "✅" : "🎬"}</Text>
            </LinearGradient>
            <Text style={styles.uploadTitle}>
              {uploaded ? "Video uploaded successfully!" : "Tap to upload your video"}
            </Text>
            <Text style={styles.uploadSub}>
              {uploaded ? "Ready to go!" : "MP4, MOV — up to 200MB"}
            </Text>
          </TouchableOpacity>

          <FormInput
            label="Video Title"
            placeholder="e.g. Our Wedding Highlight Reel 2025"
            value={videoTitle}
            onChangeText={setVideoTitle}
          />

          {/* ── Service tags ── */}
          <Text style={styles.tagsLabel}>SERVICES FEATURED</Text>
          <View style={styles.tags}>
            {SERVICE_TAGS.map((tag) => {
              const on = selectedTags.includes(tag);
              return (
                <TouchableOpacity
                  key={tag}
                  style={[styles.tag, on && styles.tagOn]}
                  onPress={() => toggleTag(tag)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.tagTxt, on && styles.tagTxtOn]}>{tag}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <GradientButton
            label="Publish & Go Live! 🚀"
            onPress={() => router.push("/vendor/dashboard")}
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

  // Upload zone
  uploadZone: {
    borderWidth: 2,
    borderColor: COLORS.border2,
    borderStyle: "dashed",
    borderRadius: RADIUS.lg,
    paddingVertical: 34,
    paddingHorizontal: 18,
    alignItems: "center",
    backgroundColor: COLORS.cream,
    marginBottom: 16,
  },
  uploadZoneDone: {
    borderColor: COLORS.sage,
    borderStyle: "solid",
    backgroundColor: COLORS.sageSoft,
  },
  uploadIco: {
    width: 62,
    height: 62,
    borderRadius: 31,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
    ...SHADOWS.glow,
  },
  uploadIcoTxt: { fontSize: 26 },
  uploadTitle: { fontSize: 15, fontWeight: "700", color: COLORS.ink, marginBottom: 4 },
  uploadSub: { fontSize: 12, color: COLORS.text2 },

  // Tags
  tagsLabel: {
    fontSize: 10, fontWeight: "700", color: COLORS.text2,
    marginBottom: 10, letterSpacing: 0.8,
  },
  tags: { flexDirection: "row", flexWrap: "wrap", gap: 7, marginBottom: 20 },
  tag: {
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    ...SHADOWS.sm,
  },
  tagOn: { backgroundColor: COLORS.gradStart, borderColor: "transparent" },
  tagTxt: { fontSize: 12, color: COLORS.text2, fontWeight: "500" },
  tagTxtOn: { color: "#fff" },
});
