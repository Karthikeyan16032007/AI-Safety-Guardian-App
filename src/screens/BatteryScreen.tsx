import React,{useEffect,useState} from "react";


import {

View,
Text,
TouchableOpacity,
StyleSheet

} from "react-native";



import * as Battery from "expo-battery";







export default function BatteryScreen({back}:any){



const [battery,setBattery]=useState(0);

const [status,setStatus]=useState("");






useEffect(()=>{


getBattery();


},[]);








const getBattery=async()=>{



const level =

await Battery.getBatteryLevelAsync();




const percentage =

Math.round(level*100);




setBattery(percentage);





if(percentage<=20)
{


setStatus(

"⚠️ Low Battery - Stay Alert"

);


}

else
{


setStatus(

"✅ Battery Level Safe"

);


}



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

🔋 Battery Monitor

</Text>










<View style={styles.card}>






<Text style={styles.percent}>


{battery}%


</Text>








<Text style={styles.status}>


{status}


</Text>







</View>









<TouchableOpacity

style={styles.refresh}

onPress={getBattery}

>



<Text style={styles.refreshText}>


REFRESH BATTERY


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

alignItems:"center",

padding:25


},








backButton:{


backgroundColor:"#222",

padding:12,

borderRadius:15,

marginBottom:30


},








backText:{


color:"white",

fontWeight:"bold"


},








title:{


fontSize:32,

fontWeight:"bold",

marginBottom:30


},









card:{


width:"90%",

backgroundColor:"white",

padding:35,

borderRadius:25,

alignItems:"center",

elevation:8


},








percent:{


fontSize:55,

fontWeight:"bold",

color:"#667eea"


},








status:{


fontSize:18,

marginTop:20,

fontWeight:"bold",

textAlign:"center"


},








refresh:{


backgroundColor:"#667eea",

padding:15,

borderRadius:20,

marginTop:30


},









refreshText:{


color:"white",

fontWeight:"bold",

fontSize:16


}





});