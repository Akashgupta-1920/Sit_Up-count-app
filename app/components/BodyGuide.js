import { StyleSheet, View } from "react-native";

export default function BodyGuide() {
  return (
    <View style={styles.container}>
      {/* Head */}
      <View style={styles.head} />

      {/* Body line */}
      <View style={styles.bodyLine} />

      {/* Hip */}
      <View style={styles.hip} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: "28%",
    alignSelf: "center",
    alignItems: "center",
  },
  head: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.7)",
    marginBottom: 6,
  },
  bodyLine: {
    width: 4,
    height: 120,
    backgroundColor: "rgba(255,255,255,0.7)",
  },
  hip: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.7)",
    marginTop: 6,
  },
});
