import { StyleSheet, View } from "react-native";

export default function BodyLine() {
  return (
    <View style={styles.container}>
      {/* Head */}
      <View style={styles.head} />

      {/* Upper body box */}
      <View style={styles.torso} />

      {/* Hip line */}
      <View style={styles.hipLine} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: "18%",
    alignSelf: "center",
    alignItems: "center",
    zIndex: 20,
  },

  head: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "white",
    marginBottom: 8,
  },

  torso: {
    width: 160,
    height: 260,
    borderWidth: 2,
    borderColor: "white",
    borderRadius: 20,
  },

  hipLine: {
    width: 120,
    height: 4,
    backgroundColor: "white",
    marginTop: 10,
  },
});
