/**
 * customer/checklist.tsx  →  ChecklistScreen
 * ──────────────────────────────────────────────
 * Smart wedding checklist organised by time period.
 * Users can tap items to toggle done/undone.
 * Three tabs: 6 Months, 3 Months, 1 Month.
 */

import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  FlatList,
} from "react-native";
import { CHECKLIST_DATA, ChecklistItem, ChecklistTab } from "../constants/data";
import BottomNav from "../components/BottomNav";
import { COLORS, RADIUS, SHADOWS } from "../theme";

const TABS: { key: ChecklistTab; label: string }[] = [
  { key: "6m", label: "6 Months" },
  { key: "3m", label: "3 Months" },
  { key: "1m", label: "1 Month" },
];

export default function ChecklistScreen() {
  const [activeTab, setActiveTab] = useState<ChecklistTab>("6m");

  // Copy of data in local state so toggles persist during session
  const [data, setData] = useState(CHECKLIST_DATA);

  function toggleItem(index: number) {
    setData((prev) => {
      const updated = prev[activeTab].map((item, i) =>
        i === index ? { ...item, done: !item.done } : item
      );
      return { ...prev, [activeTab]: updated };
    });
  }

  const items: ChecklistItem[] = data[activeTab];
  const doneCount = items.filter((i) => i.done).length;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* ── Header ── */}
      <View style={styles.header}>
        <Text style={styles.title}>Smart Checklist</Text>
        <Text style={styles.sub}>
          {doneCount}/{items.length} tasks complete
        </Text>
      </View>

      {/* ── Tabs ── */}
      <View style={styles.tabs}>
        {TABS.map((t) => (
          <TouchableOpacity
            key={t.key}
            style={styles.tab}
            onPress={() => setActiveTab(t.key)}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabTxt, activeTab === t.key && styles.tabTxtOn]}>
              {t.label}
            </Text>
            {activeTab === t.key && <View style={styles.tabLine} />}
          </TouchableOpacity>
        ))}
      </View>

      {/* ── Items list ── */}
      <FlatList
        data={items}
        keyExtractor={(_, i) => String(i)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={[styles.item, item.done && styles.itemDone]}
            onPress={() => toggleItem(index)}
            activeOpacity={0.8}
          >
            {/* Checkbox */}
            <View style={[styles.check, item.done && styles.checkDone]}>
              {item.done && <Text style={styles.checkMark}>✓</Text>}
            </View>

            {/* Text */}
            <View style={styles.itemText}>
              <Text style={[styles.itemTask, item.done && styles.itemTaskDone]}>
                {item.task}
              </Text>
              <Text style={styles.itemSub}>{item.subtitle}</Text>
            </View>

            {/* Due label */}
            <Text style={[styles.due, item.done && styles.dueDone]}>{item.due}</Text>
          </TouchableOpacity>
        )}
      />

      <BottomNav active="checklist" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.cream },

  // Header
  header: {
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  title: {
    fontFamily: "serif",
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.ink,
    letterSpacing: -0.3,
    marginBottom: 2,
  },
  sub: { fontSize: 12, color: COLORS.text2 },

  // Tabs
  tabs: {
    flexDirection: "row",
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    position: "relative",
  },
  tabTxt: { fontSize: 12, fontWeight: "600", color: COLORS.text2 },
  tabTxtOn: { color: COLORS.rose },
  tabLine: {
    position: "absolute",
    bottom: -1,
    left: 0,
    right: 0,
    height: 2.5,
    backgroundColor: COLORS.rose,
  },

  // List
  list: { padding: 14, gap: 9, paddingBottom: 90 },

  // Item
  item: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    padding: 13,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    ...SHADOWS.sm,
  },
  itemDone: {
    backgroundColor: "rgba(90,143,123,0.04)",
    borderColor: "rgba(90,143,123,0.35)",
  },

  // Checkbox
  check: {
    width: 22,
    height: 22,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: COLORS.border2,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  checkDone: { backgroundColor: COLORS.sage, borderColor: COLORS.sage },
  checkMark: { fontSize: 12, color: "#fff" },

  // Item text
  itemText: { flex: 1 },
  itemTask: { fontSize: 14, fontWeight: "600", color: COLORS.ink, marginBottom: 1 },
  itemTaskDone: { textDecorationLine: "line-through", color: COLORS.text2 },
  itemSub: { fontSize: 11, color: COLORS.text3 },

  // Due
  due: { fontSize: 11, color: COLORS.rose, fontWeight: "600", flexShrink: 0 },
  dueDone: { color: COLORS.sage },
});
