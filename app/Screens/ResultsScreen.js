import {
    ScrollView,
    Share,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
// 1. Correct imports for Expo Router and SafeArea
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

export default function ResultsScreen() {
  // 2. Use hooks instead of props
  const router = useRouter();
  const { count: rawCount, time: rawTime } = useLocalSearchParams();

  // Ensure we have numbers to work with
  const count = parseInt(rawCount) || 0;
  const time = parseInt(rawTime) || 0;

  const calculateStats = () => {
    const mins = time / 60;
    const rate = mins > 0 ? (count / mins).toFixed(1) : 0;
    const avgTimePerSitup = count > 0 ? (time / count).toFixed(1) : 0;

    return { rate, avgTimePerSitup };
  };

  const { rate, avgTimePerSitup } = calculateStats();

  const shareResults = async () => {
    try {
      await Share.share({
        message: `🏋️ I just completed ${count} sit-ups in ${Math.floor(time / 60)}:${String(time % 60).padStart(2, "0")} minutes! Using Sit-Up Counter Pro.`,
      });
    } catch (error) {
      console.error(error);
    }
  };

  const getAchievement = () => {
    if (count >= 100)
      return { icon: "trophy", color: "#FFD700", text: "Elite Athlete" };
    if (count >= 50)
      return { icon: "medal", color: "#C0C0C0", text: "Advanced" };
    if (count >= 25)
      return { icon: "star", color: "#CD7F32", text: "Intermediate" };
    return { icon: "flag-checkered", color: "#4cc9f0", text: "Beginner" };
  };

  const achievement = getAchievement();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.replace("/")} // 3. Go back to Home
          >
            <Icon name="home" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Session Results</Text>
          <TouchableOpacity style={styles.shareButton} onPress={shareResults}>
            <Icon name="share-variant" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.achievementCard}>
          <View
            style={[
              styles.achievementIcon,
              { backgroundColor: achievement.color },
            ]}
          >
            <Icon name={achievement.icon} size={50} color="#fff" />
          </View>
          <Text style={styles.achievementTitle}>{achievement.text}</Text>
          <Text style={styles.achievementSubtitle}>Workout Complete!</Text>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Icon name="counter" size={32} color="#4361ee" />
            <Text style={styles.statValue}>{count}</Text>
            <Text style={styles.statLabel}>Total Sit-Ups</Text>
          </View>

          <View style={styles.statCard}>
            <Icon name="timer" size={32} color="#4361ee" />
            <Text style={styles.statValue}>
              {Math.floor(time / 60)}:{String(time % 60).padStart(2, "0")}
            </Text>
            <Text style={styles.statLabel}>Total Time</Text>
          </View>

          <View style={styles.statCard}>
            <Icon name="speedometer" size={32} color="#4361ee" />
            <Text style={styles.statValue}>{rate}</Text>
            <Text style={styles.statLabel}>Rate (per min)</Text>
          </View>

          <View style={styles.statCard}>
            <Icon name="clock" size={32} color="#4361ee" />
            <Text style={styles.statValue}>{avgTimePerSitup}s</Text>
            <Text style={styles.statLabel}>Avg per Sit-Up</Text>
          </View>
        </View>

        <View style={styles.progressCard}>
          <Text style={styles.progressTitle}>Progress Summary</Text>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${(Math.min(count, 100) / 100) * 100}%` },
              ]}
            />
          </View>
          <View style={styles.progressLabels}>
            <Text style={styles.progressLabel}>0</Text>
            <Text style={styles.progressLabel}>50</Text>
            <Text style={styles.progressLabel}>100+</Text>
          </View>
          <Text style={styles.progressHint}>
            Next goal: {Math.ceil((count + 1) / 10) * 10} sit-ups
          </Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => router.push("/Session")} // Navigate to new session
          >
            <Icon name="refresh" size={24} color="#fff" />
            <Text style={styles.retryButtonText}>New Session</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>💪 Tips for Next Time</Text>
          <View style={styles.tipItem}>
            <Icon name="check-circle" size={20} color="#4ade80" />
            <Text style={styles.tipText}>
              Keep your back straight during movement
            </Text>
          </View>
          <View style={styles.tipItem}>
            <Icon name="check-circle" size={20} color="#4ade80" />
            <Text style={styles.tipText}>
              Breathe out as you lift, in as you lower
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ... styles remain exactly as your original provided code

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a2e",
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  backButton: {
    padding: 8,
  },
  shareButton: {
    padding: 8,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  achievementCard: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    marginBottom: 30,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  achievementIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  achievementTitle: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 5,
  },
  achievementSubtitle: {
    color: "#b0b0d0",
    fontSize: 16,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  statCard: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
    width: "48%",
    marginBottom: 15,
  },
  statValue: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    marginVertical: 10,
  },
  statLabel: {
    color: "#b0b0d0",
    fontSize: 14,
  },
  progressCard: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
  },
  progressTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  progressBar: {
    height: 10,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 5,
    overflow: "hidden",
    marginBottom: 10,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#4361ee",
    borderRadius: 5,
  },
  progressLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  progressLabel: {
    color: "#b0b0d0",
    fontSize: 12,
  },
  progressHint: {
    color: "#4cc9f0",
    fontSize: 14,
    marginTop: 15,
    textAlign: "center",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  retryButton: {
    backgroundColor: "#4361ee",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 18,
    borderRadius: 12,
    flex: 1,
    marginRight: 10,
  },
  retryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 10,
  },
  historyButton: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 18,
    borderRadius: 12,
    flex: 1,
    marginLeft: 10,
  },
  historyButtonText: {
    color: "#4361ee",
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 10,
  },
  tipsCard: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 15,
    padding: 20,
  },
  tipsTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  tipItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  tipText: {
    color: "#b0b0d0",
    fontSize: 14,
    marginLeft: 10,
    flex: 1,
  },
});
