import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
// OLD SCREENS
import AIDetectionScreen from "./AIDetectionScreen";
import BatteryScreen from "./BatteryScreen";
import EmergencyContactsScreen from "./EmergencyContactsScreen";
import EvidenceScreen from "./EvidenceScreen";
import LocationScreen from "./LocationScreen";
import ProfileScreen from "./ProfileScreen";
import SafeRouteScreen from "./SafeRouteScreen";
import SettingsScreen from "./SettingsScreen";
import SOSHistoryScreen from "./SOSHistoryScreen";
import SOSScreen from "./SOSScreen";
import VoiceDetectionScreen from "./VoiceDetectionScreen";
// NEW SCREENS
import CloudSyncScreen from "./CloudSyncScreen";
import FireSafetyScreen from "./FireSafetyScreen";
import GPSTrackScreen from "./GPSTrackscreen";
import HomeSafeScreen from "./HomeSafeScreen";
import MedicalScreen from "./MedicalScreen";
import NetworkScreen from "./NetworkScreen";
import PoliceScreen from "./PoliceScreen";
import SecurityScreen from "./SecurityScreen";
import WearableScreen from "./WearableScreen";
export default function HomeScreen() {
  const [page, setPage] = useState("home");
  // OLD NAVIGATION
  if (page === "sos") return <SOSScreen back={() => setPage("home")} />;
  if (page === "location")
    return <LocationScreen back={() => setPage("home")} />;
  if (page === "contact")
    return <EmergencyContactsScreen back={() => setPage("home")} />;
  if (page === "ai") return <AIDetectionScreen back={() => setPage("home")} />;
  if (page === "history")
    return <SOSHistoryScreen back={() => setPage("home")} />;
  if (page === "profile") return <ProfileScreen back={() => setPage("home")} />;
  if (page === "battery") return <BatteryScreen back={() => setPage("home")} />;
  if (page === "voice")
    return <VoiceDetectionScreen back={() => setPage("home")} />;
  if (page === "evidence")
    return <EvidenceScreen back={() => setPage("home")} />;
  if (page === "route") return <SafeRouteScreen back={() => setPage("home")} />;
  if (page === "settings")
    return <SettingsScreen back={() => setPage("home")} />;
  // NEW NAVIGATION
  if (page === "gps") return <GPSTrackScreen back={() => setPage("home")} />;
  if (page === "medical") return <MedicalScreen back={() => setPage("home")} />;
  if (page === "police") return <PoliceScreen back={() => setPage("home")} />;
  if (page === "fire") return <FireSafetyScreen back={() => setPage("home")} />;
  if (page === "homesafe")
    return <HomeSafeScreen back={() => setPage("home")} />;
  if (page === "wear") return <WearableScreen back={() => setPage("home")} />;
  if (page === "network") return <NetworkScreen back={() => setPage("home")} />;
  if (page === "security")
    return <SecurityScreen back={() => setPage("home")} />;
  if (page === "cloud") return <CloudSyncScreen back={() => setPage("home")} />;
  return (
    <LinearGradient
      colors={["#020024", "#090979", "#240046", "#000000"]}
      style={styles.container}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>🛡 AI Safety Guardian</Text>
        <Text style={styles.subtitle}>
          Advanced Emergency Protection Dashboard
        </Text>
        <TouchableOpacity style={styles.sosBox} onPress={() => setPage("sos")}>
          <Text style={styles.sosIcon}>🚨</Text>
          <Text style={styles.sosText}>EMERGENCY SOS</Text>
        </TouchableOpacity>
        <View style={styles.grid}>
          <Card icon="📍" name="Location" click={() => setPage("location")} />
          <Card icon="🚨" name="SOS Alert" click={() => setPage("sos")} />
          <Card icon="🤖" name="AI Detect" click={() => setPage("ai")} />
          <Card icon="📞" name="Contacts" click={() => setPage("contact")} />
          <Card icon="📜" name="History" click={() => setPage("history")} />
          <Card icon="👤" name="Profile" click={() => setPage("profile")} />
          <Card icon="🔋" name="Battery" click={() => setPage("battery")} />
          <Card icon="🎤" name="Voice AI" click={() => setPage("voice")} />
          <Card icon="📷" name="Evidence" click={() => setPage("evidence")} />
          <Card icon="🗺️" name="Route" click={() => setPage("route")} />
          <Card icon="⚙️" name="Settings" click={() => setPage("settings")} />
          <Card icon="🛰️" name="GPS Track" click={() => setPage("gps")} />
          <Card icon="🚑" name="Medical" click={() => setPage("medical")} />
          <Card icon="👮" name="Police" click={() => setPage("police")} />
          <Card icon="🔥" name="Fire Safe" click={() => setPage("fire")} />
          <Card icon="🏠" name="Home Safe" click={() => setPage("homesafe")} />
          <Card icon="⌚" name="Wearable" click={() => setPage("wear")} />
          <Card icon="🌐" name="Network" click={() => setPage("network")} />
          <Card icon="🔐" name="Security" click={() => setPage("security")} />
          <Card icon="☁️" name="Cloud Sync" click={() => setPage("cloud")} />
        </View>
        <Text style={styles.footer}>🟢 AI Protection System Running</Text>
      </ScrollView>
    </LinearGradient>
  );
}
function Card({ icon, name, click }: any) {
  return (
    <TouchableOpacity style={styles.card} onPress={click}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.name}>{name}</Text>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
  },
  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginTop: 20,
  },
  subtitle: {
    color: "#BBBBFF",
    textAlign: "center",
    marginBottom: 25,
  },
  sosBox: {
    height: 120,
    backgroundColor: "#FF003C",
    borderRadius: 35,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
  },
  sosIcon: {
    fontSize: 45,
  },
  sosText: {
    color: "white",
    fontSize: 25,
    fontWeight: "bold",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "23%",
    height: 135,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  icon: {
    fontSize: 48,
    marginBottom: 10,
  },
  name: {
    fontSize: 15,
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  footer: {
    textAlign: "center",
    color: "#00FFAA",
    fontSize: 16,
    fontWeight: "bold",
    marginVertical: 30,
  },
});
