import React from "react";

import {
View,
Text,
TouchableOpacity,
StyleSheet
} from "react-native";



export default function MedicalScreen({back}:any){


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
🚑
</Text>


<Text style={styles.title}>
Medical Emergency
</Text>


<Text style={styles.text}>

Heart Rate : Normal ❤️

Health Status : Safe 🟢

Emergency Ambulance Ready 🚑

</Text>


</View>

);

}



const styles=StyleSheet.create({

container:{
flex:1,
backgroundColor:"#13001f",
alignItems:"center",
justifyContent:"center"
},

icon:{
fontSize:90
},

title:{
fontSize:35,
fontWeight:"bold",
color:"white"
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