import React from "react";
import {
    ImageBackground,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
// 1. Corrected SafeAreaView import
import { SafeAreaView } from "react-native-safe-area-context";
// 2. Import the Router hook
import { useRouter } from "expo-router";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { styles } from "../styles";

export default function HomeScreen() {
  // Remove { navigation } prop
  const router = useRouter(); // Initialize the router

  return (
    <SafeAreaView style={[styles.container, { flex: 1 }]}>
      <ImageBackground
        source={require("../../assets/images/background.jpg")}
        style={styles.background}
        resizeMode="cover"
      >
        <View style={homeStyles.overlay}>
          <View style={homeStyles.header}>
            <Icon name="weight-lifter" size={80} color="#4cc9f0" />
            <Text style={homeStyles.title}>Sit-Up Counter Pro</Text>
            <Text style={homeStyles.subtitle}>
              Track your sit-ups with real-time body tracking
            </Text>
          </View>

          <View style={homeStyles.features}>
            <View style={homeStyles.featureItem}>
              <Icon name="camera" size={24} color="#4cc9f0" />
              <Text style={homeStyles.featureText}>Camera-based tracking</Text>
            </View>
            <View style={homeStyles.featureItem}>
              <Icon name="chart-bar" size={24} color="#4cc9f0" />
              <Text style={homeStyles.featureText}>Real-time counting</Text>
            </View>
            <View style={homeStyles.featureItem}>
              <Icon name="timer" size={24} color="#4cc9f0" />
              <Text style={homeStyles.featureText}>Session tracking</Text>
            </View>
          </View>

          <TouchableOpacity
            style={homeStyles.startButton}
            onPress={() => router.push("/Screens/SessionScreen")} // 3. Updated navigation method
          >
            <Icon name="play-circle" size={28} color="#fff" />
            <Text style={homeStyles.startButtonText}>Start Session</Text>
          </TouchableOpacity>

          <View style={homeStyles.infoBox}>
            <Text style={homeStyles.infoTitle}>How it works:</Text>
            <Text style={homeStyles.infoText}>
              1. Position yourself in frame{"\n"}
              2. Follow the body markers{"\n"}
              3. Complete sit-ups naturally{"\n"}
              4. Get your session results
            </Text>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

const homeStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(26, 26, 46, 0.9)",
    padding: 20,
    justifyContent: "space-between",
  },
  header: {
    alignItems: "center",
    marginTop: 20, // Adjusted for SafeAreaView
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 20,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#b0b0d0",
    marginTop: 10,
    textAlign: "center",
    lineHeight: 22,
  },
  features: {
    marginTop: 20,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(76, 201, 240, 0.1)",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  featureText: {
    color: "#fff",
    fontSize: 16,
    marginLeft: 15,
  },
  startButton: {
    backgroundColor: "#4361ee",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    borderRadius: 15,
    marginVertical: 30,
    shadowColor: "#4361ee",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  startButtonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: 10,
  },
  infoBox: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  infoTitle: {
    color: "#4cc9f0",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  infoText: {
    color: "#fff",
    fontSize: 14,
    lineHeight: 22,
  },
});
