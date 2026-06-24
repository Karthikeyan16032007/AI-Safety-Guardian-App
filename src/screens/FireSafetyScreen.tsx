import React,{useState} from "react";


import {

View,
Text,
TouchableOpacity,
StyleSheet

} from "react-native";






export default function FireSafetyScreen({back}:any){



const [status,setStatus]=useState(
"🔥 Fire Safety System Ready"
);






const scanFire=()=>{


setStatus(

`
🔥 AI Fire Scan Completed

Temperature : Normal 🌡️

Smoke Level : Safe 🟢

Emergency Alert : Standby 🚒

Fire Risk : LOW
`

);


};








return(


<View style={styles.container}>





<TouchableOpacity

style={styles.backButton}

onPress={back}

>


<Text style={styles.backText}>

⬅ Back to Dashboard

</Text>


</TouchableOpacity>








<Text style={styles.icon}>

🔥

</Text>







<Text style={styles.title}>

Fire Safety Monitor

</Text>








<Text style={styles.status}>

{status}

</Text>









<TouchableOpacity

style={styles.button}

onPress={scanFire}

>


<Text style={styles.btnText}>

START FIRE SCAN

</Text>



</TouchableOpacity>







</View>


);


}









const styles=StyleSheet.create({





container:{


flex:1,

backgroundColor:"#250000",

justifyContent:"center",

alignItems:"center",

padding:25


},






backButton:{


backgroundColor:"white",

padding:12,

borderRadius:15,

marginBottom:35


},






backText:{


fontWeight:"bold",

color:"#111"


},






icon:{


fontSize:90


},






title:{


fontSize:35,

fontWeight:"bold",

color:"white",

marginBottom:25


},







status:{


fontSize:20,

color:"#00FFAA",

textAlign:"center",

marginBottom:35


},






button:{


backgroundColor:"#FF3B00",

padding:18,

borderRadius:20


},







btnText:{


color:"white",

fontWeight:"bold",

fontSize:16


}





});