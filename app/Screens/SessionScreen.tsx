// import { useEffect, useRef, useState } from "react";
// import {
//     StyleSheet,
//     Text,
//     TouchableOpacity,
//     Vibration,
//     View,
// } from "react-native";
// // 1. Updated Import: Using CameraView and the new permission hook
// import { CameraView, useCameraPermissions } from "expo-camera";
// import { useLocalSearchParams, useRouter } from "expo-router";
// import { SafeAreaView } from "react-native-safe-area-context";
// import Icon from "react-native-vector-icons/MaterialCommunityIcons";
// import BodyMarker from "../components/BodyMarker";
// import CountDisplay from "../components/CountDisplay";

// export default function SessionScreen() {
//   const router = useRouter();
//   const params = useLocalSearchParams();

//   // 2. Updated Permissions: Using the modern hook
//   const [permission, requestPermission] = useCameraPermissions();
//   const [cameraRef, setCameraRef] = useState(null);
//   const [sessionActive, setSessionActive] = useState(false);
//   const [situpCount, setSitupCount] = useState(0);
//   const [sessionTime, setSessionTime] = useState(0);
//   const [bodyPosition, setBodyPosition] = useState({ x: 0.5, y: 0.5 });
//   const [isUpPosition, setIsUpPosition] = useState(true);

//   const timerRef = useRef(null);

//   // Request permissions on mount
//   useEffect(() => {
//     if (!permission || !permission.granted) {
//       requestPermission();
//     }
//   }, []);

//   useEffect(() => {
//     if (sessionActive) {
//       timerRef.current = setInterval(() => {
//         setSessionTime((prev) => prev + 1);
//       }, 1000);
//     } else {
//       clearInterval(timerRef.current);
//     }
//     return () => clearInterval(timerRef.current);
//   }, [sessionActive]);

//   const startSession = () => {
//     setSessionActive(true);
//     setSitupCount(0);
//     setSessionTime(0);
//     simulateBodyTracking();
//   };

//   const stopSession = () => {
//     setSessionActive(false);
//     // Navigate to Results with parameters
//     router.push({
//       pathname: "/Results",
//       params: {
//         count: situpCount,
//         time: sessionTime,
//       },
//     });
//   };

//   const simulateBodyTracking = () => {
//     let movingDown = true;
//     const movementInterval = setInterval(() => {
//       setSessionActive((current) => {
//         if (!current) {
//           clearInterval(movementInterval);
//           return false;
//         }
//         return true;
//       });

//       if (movingDown) {
//         setBodyPosition((prev) => ({
//           x: 0.5,
//           y: Math.min(0.8, prev.y + 0.02),
//         }));
//         if (bodyPosition.y >= 0.8) {
//           movingDown = false;
//           setIsUpPosition(false);
//         }
//       } else {
//         setBodyPosition((prev) => ({
//           x: 0.5,
//           y: Math.max(0.2, prev.y - 0.02),
//         }));
//         if (bodyPosition.y <= 0.2) {
//           movingDown = true;
//           setIsUpPosition(true);
//           setSitupCount((prev) => prev + 1);
//           Vibration.vibrate(50);
//         }
//       }
//     }, 100);
//   };

//   const handleManualCount = () => {
//     setSitupCount((prev) => prev + 1);
//     Vibration.vibrate(50);
//   };

//   // Permission handling UI
//   if (!permission) {
//     return (
//       <View style={styles.container}>
//         <Text style={{ color: "#fff" }}>Requesting permission...</Text>
//       </View>
//     );
//   }
//   if (!permission.granted) {
//     return (
//       <View style={styles.container}>
//         <Text style={{ color: "#fff", textAlign: "center", marginBottom: 20 }}>
//           We need your permission to show the camera
//         </Text>
//         <TouchableOpacity
//           style={styles.startButton}
//           onPress={requestPermission}
//         >
//           <Text style={styles.buttonText}>Grant Permission</Text>
//         </TouchableOpacity>
//       </View>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.header}>
//         <TouchableOpacity
//           style={styles.backButton}
//           onPress={() => router.back()}
//         >
//           <Icon name="arrow-left" size={24} color="#fff" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Sit-Up Session</Text>
//         <View style={styles.headerRight} />
//       </View>

//       <View style={styles.cameraContainer}>
//         {/* 3. Updated Component: CameraView with 'facing' prop instead of 'type' */}
//         <CameraView
//           style={styles.camera}
//           facing="front"
//           ref={(ref) => setCameraRef(ref)}
//         >
//           <BodyMarker position={bodyPosition} isUp={isUpPosition} />
//         </CameraView>

//         <View style={styles.overlayControls}>
//           <CountDisplay count={situpCount} time={sessionTime} />

//           <View style={styles.instructionBox}>
//             <Text style={styles.instructionText}>
//               Position yourself in the marker
//             </Text>
//             <View style={styles.instructionRow}>
//               <Icon name="circle" size={12} color="#4cc9f0" />
//               <Text style={styles.instructionDetail}>
//                 Blue: Target Position
//               </Text>
//             </View>
//             <View style={styles.instructionRow}>
//               <Icon name="check-circle" size={12} color="#4ade80" />
//               <Text style={styles.instructionDetail}>Green: Rep Complete</Text>
//             </View>
//           </View>
//         </View>
//       </View>

//       <View style={styles.controls}>
//         {!sessionActive ? (
//           <TouchableOpacity style={styles.startButton} onPress={startSession}>
//             <Icon name="play" size={28} color="#fff" />
//             <Text style={styles.buttonText}>Start Session</Text>
//           </TouchableOpacity>
//         ) : (
//           <TouchableOpacity style={styles.stopButton} onPress={stopSession}>
//             <Icon name="stop" size={28} color="#fff" />
//             <Text style={styles.buttonText}>End Session</Text>
//           </TouchableOpacity>
//         )}

//         <TouchableOpacity
//           style={styles.manualButton}
//           onPress={handleManualCount}
//           disabled={!sessionActive}
//         >
//           <Icon
//             name="plus-circle"
//             size={24}
//             color={sessionActive ? "#fff" : "#666"}
//           />
//           <Text
//             style={[
//               styles.manualButtonText,
//               { color: sessionActive ? "#fff" : "#666" },
//             ]}
//           >
//             Manual Count
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#1a1a2e",
//   },
//   header: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     padding: 20,
//   },
//   backButton: {
//     padding: 8,
//   },
//   headerTitle: {
//     color: "#fff",
//     fontSize: 20,
//     fontWeight: "bold",
//   },
//   headerRight: {
//     width: 40,
//   },
//   cameraContainer: {
//     flex: 1,
//     marginHorizontal: 20,
//     borderRadius: 20,
//     overflow: "hidden",
//     position: "relative",
//   },
//   camera: {
//     flex: 1,
//   },
//   overlayControls: {
//     position: "absolute",
//     top: 20,
//     left: 20,
//     right: 20,
//     bottom: 20,
//     justifyContent: "space-between",
//   },
//   instructionBox: {
//     backgroundColor: "rgba(0, 0, 0, 0.7)",
//     padding: 15,
//     borderRadius: 10,
//     marginBottom: 20,
//   },
//   instructionText: {
//     color: "#fff",
//     fontSize: 14,
//     fontWeight: "600",
//     marginBottom: 10,
//   },
//   instructionRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginTop: 5,
//   },
//   instructionDetail: {
//     color: "#b0b0d0",
//     fontSize: 12,
//     marginLeft: 8,
//   },
//   controls: {
//     padding: 20,
//     backgroundColor: "#16213e",
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//   },
//   startButton: {
//     backgroundColor: "#4361ee",
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: 18,
//     borderRadius: 12,
//     marginBottom: 15,
//   },
//   stopButton: {
//     backgroundColor: "#ef4444",
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: 18,
//     borderRadius: 12,
//     marginBottom: 15,
//   },
//   buttonText: {
//     color: "#fff",
//     fontSize: 18,
//     fontWeight: "bold",
//     marginLeft: 10,
//   },
//   manualButton: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: 15,
//     borderRadius: 12,
//     backgroundColor: "rgba(255, 255, 255, 0.1)",
//     marginBottom: 15,
//   },
//   manualButtonText: {
//     fontSize: 16,
//     fontWeight: "600",
//     marginLeft: 10,
//   },
// });
import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import { Accelerometer } from "expo-sensors";
import { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  Vibration,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import BodyLine from "../components/BodyLine";
import BodyMarker from "../components/BodyMarker";
import CountDisplay from "../components/CountDisplay";

export default function SessionScreen() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();

  const [sessionActive, setSessionActive] = useState(false);
  const [situpCount, setSitupCount] = useState(0);
  const [sessionTime, setSessionTime] = useState(0);
  const [isUpPosition, setIsUpPosition] = useState(true);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const downRef = useRef(false);

  // Camera permission
  useEffect(() => {
    if (!permission?.granted) requestPermission();
  }, []);

  // Timer
  useEffect(() => {
    if (sessionActive) {
      timerRef.current = setInterval(() => {
        setSessionTime((t) => t + 1);
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => timerRef.current && clearInterval(timerRef.current);
  }, [sessionActive]);

  // Accelerometer sit-up detection
  useEffect(() => {
    if (!sessionActive) return;

    Accelerometer.setUpdateInterval(200);

    const sub = Accelerometer.addListener(({ z }) => {
      if (z < -0.6 && !downRef.current) {
        downRef.current = true;
        setIsUpPosition(false);
      }

      if (z > 0.6 && downRef.current) {
        downRef.current = false;
        setSitupCount((c) => c + 1);
        setIsUpPosition(true);
        Vibration.vibrate(40);
      }
    });

    return () => sub.remove();
  }, [sessionActive]);

  const stopSession = () => {
    setSessionActive(false);
    router.push({
      pathname: "/Screens/ResultsScreen",
      params: { count: situpCount, time: sessionTime },
    });
  };

  if (!permission?.granted) {
    return (
      <View style={styles.container}>
        <Text style={{ color: "#fff" }}>Camera Permission Needed</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Sit-Up Session</Text>

      {/* Camera */}
      <View style={styles.cameraContainer}>
        <CameraView style={styles.camera} facing="front" />

        {/* Overlay */}
        <View style={styles.overlay}>
          <CountDisplay count={situpCount} time={sessionTime} />
          <BodyLine />
          <BodyMarker isUp={isUpPosition} />
        </View>
      </View>

      {/* Controls */}
      {!sessionActive ? (
        <TouchableOpacity
          style={styles.startBtn}
          onPress={() => {
            setSitupCount(0);
            setSessionTime(0);
            downRef.current = false;
            setSessionActive(true);
          }}
        >
          <Text style={styles.btnText}>START</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.stopBtn} onPress={stopSession}>
          <Text style={styles.btnText}>END</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1a1a2e" },
  header: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    paddingVertical: 15,
  },
  cameraContainer: {
    flex: 1,
    margin: 15,
    borderRadius: 20,
    overflow: "hidden",
  },
  camera: { flex: 1 },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },
  startBtn: {
    backgroundColor: "#4361ee",
    padding: 18,
    margin: 20,
    borderRadius: 12,
    alignItems: "center",
  },
  stopBtn: {
    backgroundColor: "#ef4444",
    padding: 18,
    margin: 20,
    borderRadius: 12,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});
