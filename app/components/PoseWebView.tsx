// import { WebView } from "react-native-webview";

// export default function PoseWebView({ onPose }: any) {
//   const html = `
// <!DOCTYPE html>
// <html>
// <head>
//   <meta charset="utf-8" />
//   <script src="https://cdn.jsdelivr.net/npm/@mediapipe/pose/pose.js"></script>
//   <script src="https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js"></script>
// </head>
// <body>
//   <video id="video" autoplay playsinline style="display:none"></video>

//   <script>
//     const pose = new Pose({
//       locateFile: (file) =>
//         "https://cdn.jsdelivr.net/npm/@mediapipe/pose/" + file,
//     });

//     pose.setOptions({
//       modelComplexity: 1,
//       smoothLandmarks: true,
//       minDetectionConfidence: 0.6,
//       minTrackingConfidence: 0.6,
//     });

//     pose.onResults((results) => {
//       if (!results.poseLandmarks) return;

//       const shoulder = results.poseLandmarks[11];
//       const hip = results.poseLandmarks[23];

//       window.ReactNativeWebView.postMessage(
//         JSON.stringify({ shoulder, hip })
//       );
//     });

//     const camera = new Camera(
//       document.getElementById("video"),
//       {
//         onFrame: async () => {
//           await pose.send({ image: video });
//         },
//         width: 640,
//         height: 480,
//       }
//     );

//     camera.start();
//   </script>
// </body>
// </html>
// `;

//   return (
//     <WebView
//       source={{ html }}
//       onMessage={(e) => onPose(JSON.parse(e.nativeEvent.data))}
//       javaScriptEnabled
//       mediaPlaybackRequiresUserAction={false}
//       allowsInlineMediaPlayback
//       style={{ flex: 1 }}
//     />
//   );
// }
