import React,{useState} from "react";
import {
View,
Text,
TouchableOpacity,
TextInput,
StyleSheet
}
 from "react-native";
import 
{
collection,
addDoc
} 
from "firebase/firestore";
import 
{
auth,
db
} 
from "../services/firebase";
export default function VoiceDetectionScreen({back}:any){
const [voice,setVoice]=useState("");
const [result,setResult]=useState(
"Waiting for voice analysis..."
);
const analyzeVoice=async()=>{
let text = voice.toLowerCase();
let dangerWords = [
"help",
"danger",
"save me",
"emergency",
"sos"
];
let detected = false;
dangerWords.forEach((word)=>{
if(text.includes(word))
{
detected=true;
}
});
let output="";
if(detected)
{
output="🔴 Danger Voice Detected";
}
else
{
output="🟢 Voice Status Safe";
}
setResult(output);
await addDoc(
collection(db,"Voice_Reports"),
{
userID:
auth.currentUser?.uid,
voiceText:
voice,
result:
output,
createdAt:
new Date()
}
);
alert(
"Voice Analysis Completed"
);
};
return(
<View style={styles.container}>
{/* BACK BUTTON */}
<TouchableOpacity
style={styles.backButton}
onPress={back}
>
<Text style={styles.backText}>
⬅ Back to Dashboard
</Text>
</TouchableOpacity>
<Text style={styles.title}>
🎤 Voice Detection
</Text>
<Text style={styles.info}>
Enter detected speech text:
</Text>
<TextInput
placeholder="Example: help me"
style={styles.input}
value={voice}
onChangeText={setVoice}
/>
<Text style={styles.result}>
{result}
</Text>
<TouchableOpacity
style={styles.button}
onPress={analyzeVoice}
>
<Text style={styles.btnText}>
ANALYZE VOICE
</Text>
</TouchableOpacity>
</View>
);
}
const styles=StyleSheet.create({
container:{
flex:1,
backgroundColor:"#EEF2FF",
justifyContent:"center",
padding:25
},
backButton:{
backgroundColor:"#222",
padding:12,
borderRadius:15,
alignSelf:"center",
marginBottom:30
},
backText:{
color:"white",
fontWeight:"bold"
},
title:{
fontSize:32,
fontWeight:"bold",
textAlign:"center",
marginBottom:25
},
info:{
fontSize:17,
textAlign:"center",
marginBottom:15
},
input:{
backgroundColor:"white",
padding:15,
borderRadius:15,
fontSize:16,
marginBottom:25
},
result:{
fontSize:22,
fontWeight:"bold",
textAlign:"center",
marginBottom:30
},
button:{
backgroundColor:"#667eea",
padding:18,
borderRadius:20
},
btnText:{
color:"white",
fontSize:18,
fontWeight:"bold",
textAlign:"center"
}
});