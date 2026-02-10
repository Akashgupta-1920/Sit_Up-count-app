import { Stack } from "expo-router"; // Ensure this import is here

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#1a1a2e" },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "bold" },
      }}
    >
      {/* Name matches the files we created in Step 1 */}
      <Stack.Screen name="index" options={{ title: "Sit-Up Counter" }} />
      <Stack.Screen name="Session" options={{ headerShown: false }} />
      <Stack.Screen name="Results" options={{ title: "Session Results" }} />
    </Stack>
  );
}
