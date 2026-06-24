import React from "react";
import {
View,
Text,
TouchableOpacity,
StyleSheet
} from "react-native";
export default function HomeSafeScreen({back}:any){
return(
<View style={styles.container}>
<TouchableOpacity
style={styles.back}
onPress={back}
>
<Text>
⬅ Dashboard
</Text>
</TouchableOpacity>
<Text style={styles.icon}>
🏠
</Text>
<Text style={styles.title}>
Home Safety
</Text>
<Text style={styles.text}>
🏠 Home Location Saved
🟢 Family Safety Active
📍 Tracking Enabled
</Text>
</View>
);
}
const styles=StyleSheet.create({
container:{
flex:1,
backgroundColor:"#001f1b",
alignItems:"center",
justifyContent:"center"
},
icon:{
fontSize:90
},
title:{
fontSize:35,
color:"white",
fontWeight:"bold"
},
text:{
color:"#00ffaa",
fontSize:20,
textAlign:"center",
margin:30
},
back:{
backgroundColor:"white",
padding:12,
borderRadius:15,
marginBottom:40
}
});