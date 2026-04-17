import { Stack } from "expo-router";
import React from "react";

export default function TabLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="chapter/[id]/index" />
      <Stack.Screen name="chapter/[id]/section/[sectionId]" />
    </Stack>
  );
}
