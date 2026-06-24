import React from "react";

import {
View,
Text,
TouchableOpacity,
StyleSheet
} from "react-native";


export default function WearableScreen({back}:any){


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
⌚
</Text>


<Text style={styles.title}>

Smart Wearable

</Text>



<Text style={styles.text}>

⌚ Device Connected


❤️ Health Monitoring


🚨 Auto SOS Enabled

</Text>


</View>


);

}




const styles=StyleSheet.create({

container:{
flex:1,
backgroundColor:"#110033",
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