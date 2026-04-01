/**
 * GradientButton.tsx
 * ──────────────────────────────────────────────
 * A full-width button that uses the brand gradient.
 * Wraps expo-linear-gradient so every screen gets
 * the same look without copy-pasting.
 *
 * Usage:
 *   <GradientButton label="Continue →" onPress={() => {}} />
 *   <GradientButton label="Cancel" outline onPress={() => {}} />
 */

import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS, RADIUS, SHADOWS } from "../theme";

interface Props {
  label: string;
  onPress: () => void;
  outline?: boolean;    // renders a bordered button instead
  loading?: boolean;    // shows a spinner
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export default function GradientButton({
  label,
  onPress,
  outline = false,
  loading = false,
  style,
  textStyle,
}: Props) {
  if (outline) {
    return (
      <TouchableOpacity
        style={[styles.outlineBtn, style]}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <Text style={[styles.outlineText, textStyle]}>{label}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[styles.wrapper, style]}
    >
      <LinearGradient
        colors={[COLORS.gradStart, COLORS.gradEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={[styles.label, textStyle]}>{label}</Text>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: RADIUS.lg,
    overflow: "hidden",
    ...SHADOWS.glow,
  },
  gradient: {
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: 0.2,
  },

  // Outline variant
  outlineBtn: {
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "center",
    ...SHADOWS.sm,
  },
  outlineText: {
    color: COLORS.ink,
    fontSize: 14,
    fontWeight: "600",
  },
});
