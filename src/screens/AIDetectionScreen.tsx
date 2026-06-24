import React,{useState} from "react";
import {
View,
Text,
TouchableOpacity,
StyleSheet
} from "react-native";
import {
collection,
addDoc
} from "firebase/firestore";
import {
auth,
db
} from "../services/firebase";
export default function AIDetectionScreen({back}:any){
const [risk,setRisk]=useState(
"Not Checked"
);
const [score,setScore]=useState(0);
const analyzeRisk=async()=>{
// AI sample input values
let batteryLow=false;
let nightTime=true;
let unknownArea=true;
let noMovement=false;
let riskScore=0;
// AI decision logic
if(batteryLow)
{
riskScore +=25;
}
if(nightTime)
{
riskScore +=30;
}
if(unknownArea)
{
riskScore +=30;
}
if(noMovement)
{
riskScore +=40;
}
let result="";
if(riskScore<30)
{
result="🟢 SAFE";
}
else if(riskScore<70)
{
result="🟡 MEDIUM RISK";
}
else
{
result="🔴 DANGER";
}
setScore(riskScore);
setRisk(result);
await addDoc(
collection(db,"AI_Reports"),
{
userID:
auth.currentUser?.uid,
riskScore:
riskScore,
status:
result,
createdAt:
new Date()
}
);
alert(
"AI Analysis Completed"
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
🤖 AI Danger Detection
</Text>
<Text style={styles.score}>
Safety Score : {score}
</Text>
<Text style={styles.result}>
{risk}
</Text>
<TouchableOpacity
style={styles.button}
onPress={analyzeRisk}
>
<Text style={styles.btnText}>
START AI SCAN
</Text>
</TouchableOpacity>
</View>
);
}
const styles=StyleSheet.create({
container:{
flex:1,
justifyContent:"center",
alignItems:"center",
backgroundColor:"#EEF2FF",
padding:20
},
backButton:{
backgroundColor:"#222",
padding:12,
borderRadius:15,
marginBottom:25
},
backText:{
color:"white",
fontWeight:"bold"
},
title:{
fontSize:30,
fontWeight:"bold",
marginBottom:40,
textAlign:"center"
},
score:{
fontSize:22,
margin:20
},
result:{
fontSize:30,
fontWeight:"bold",
margin:30
},
button:{
backgroundColor:"#667eea",
padding:18,
borderRadius:20
},






btnText:{


color:"white",

fontSize:18,

fontWeight:"bold"


}





});