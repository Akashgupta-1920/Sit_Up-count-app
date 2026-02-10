import { StyleSheet, View } from "react-native";

export default function BodyMarker({ isUp }) {
  return (
    <View
      style={[
        styles.marker,
        {
          backgroundColor: isUp
            ? "rgba(74,222,128,0.3)"
            : "rgba(76,201,240,0.3)",
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  marker: {
    position: "absolute",
    width: 80,
    height: 160,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: "white",
  },
});
