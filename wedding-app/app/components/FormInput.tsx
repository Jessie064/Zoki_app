/**
 * FormInput.tsx
 * ──────────────────────────────────────────────
 * Labelled text input used on every form screen.
 * Shows a rose focus ring to match the design.
 *
 * Usage:
 *   <FormInput label="Email" placeholder="you@email.com" value={email} onChangeText={setEmail} />
 */

import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TextInputProps,
} from "react-native";
import { COLORS, RADIUS, SHADOWS } from "../theme";

interface Props extends TextInputProps {
  label: string;
}

export default function FormInput({ label, style, ...rest }: Props) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label.toUpperCase()}</Text>
      <TextInput
        style={[
          styles.input,
          focused && styles.inputFocused,
          style as any,
        ]}
        placeholderTextColor={COLORS.text3}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 15,
  },
  label: {
    fontSize: 10,
    fontWeight: "700",
    color: COLORS.text2,
    marginBottom: 6,
    letterSpacing: 0.8,
  },
  input: {
    width: "100%",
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
  inputFocused: {
    borderColor: COLORS.rose,
    shadowColor: COLORS.roseGlow,
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 3,
  },
});
