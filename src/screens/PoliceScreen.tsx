import React from "react";
import {
View,
Text,
TouchableOpacity,
StyleSheet
} from "react-native";
export default function PoliceScreen({back}:any){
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
👮
</Text>
<Text style={styles.title}>
Police Assistance
</Text>
<Text style={styles.text}>
Nearest police alert system active.
AI monitoring enabled.
</Text>
</View>
);
}
const styles=StyleSheet.create({
container:{
flex:1,
backgroundColor:"#001b33",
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
textAlign:"center"
},
back:{
backgroundColor:"white",
padding:12,
borderRadius:15,
marginBottom:40
}
});