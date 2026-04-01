/**
 * BottomNav.tsx
 * ──────────────────────────────────────────────
 * Shared bottom tab bar used by all customer screens.
 * Pass `active` prop to highlight the current tab.
 *
 * Usage:
 *   <BottomNav active="home" />
 *   <BottomNav active="browse" />
 */

import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { COLORS } from "../theme";

type Tab = "home" | "browse" | "chat" | "checklist" | "profile";

interface Props {
  active: Tab;
}

const TABS: { key: Tab; emoji: string; label: string; route: string }[] = [
  { key: "home",      emoji: "🏠", label: "Home",      route: "/customer/home" },
  { key: "browse",    emoji: "🔍", label: "Suppliers",  route: "/customer/browse" },
  { key: "chat",      emoji: "💬", label: "Messages",   route: "/customer/chat" },
  { key: "checklist", emoji: "☑️", label: "Checklist",  route: "/customer/checklist" },
  { key: "profile",   emoji: "👤", label: "Profile",    route: "/customer/profile" },
];

export default function BottomNav({ active }: Props) {
  const router = useRouter();

  return (
    <View style={styles.nav}>
      {TABS.map((tab) => {
        const isActive = tab.key === active;
        return (
          <TouchableOpacity
            key={tab.key}
            style={styles.item}
            onPress={() => router.push(tab.route as any)}
            activeOpacity={0.7}
          >
            <Text style={styles.emoji}>{tab.emoji}</Text>
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  nav: {
    height: 60,
    backgroundColor: "rgba(255,255,255,0.97)",
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  item: {
    flex: 1,
    alignItems: "center",
    gap: 3,
    paddingVertical: 8,
  },
  emoji: { fontSize: 20, lineHeight: 24 },
  label: {
    fontSize: 9,
    color: COLORS.text3,
    fontWeight: "500",
  },
  labelActive: {
    color: COLORS.rose,
    fontWeight: "700",
  },
});
