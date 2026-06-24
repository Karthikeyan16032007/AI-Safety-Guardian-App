import React,{useState} from "react";

import {
View,
Text,
TouchableOpacity,
StyleSheet
} from "react-native";


import * as Location from "expo-location";


export default function GPSTrackScreen({back}:any){


const [data,setData]=useState(
"Tracking not started"
);



const startTracking=async()=>{


let permission =
await Location.requestForegroundPermissionsAsync();


if(permission.status!="granted")
{

alert("Permission Denied");
return;

}



let location =
await Location.getCurrentPositionAsync({});


setData(

`
Latitude : ${location.coords.latitude}

Longitude : ${location.coords.longitude}

Status : Live Tracking Active
`

);


};




return(

<View style={styles.container}>


<TouchableOpacity
style={styles.back}
onPress={back}
>

<Text style={styles.backText}>
⬅ Dashboard
</Text>

</TouchableOpacity>




<Text style={styles.title}>

🛰️ GPS Tracking

</Text>



<Text style={styles.info}>

{data}

</Text>



<TouchableOpacity
style={styles.button}
onPress={startTracking}
>


<Text style={styles.btnText}>

START TRACKING

</Text>


</TouchableOpacity>



</View>

);


}




const styles=StyleSheet.create({


container:{

flex:1,
backgroundColor:"#050014",
alignItems:"center",
justifyContent:"center",
padding:25

},


title:{

fontSize:35,
color:"white",
fontWeight:"bold"

},


info:{

color:"#00FFAA",
fontSize:18,
margin:30,
textAlign:"center"

},


button:{

backgroundColor:"#6C63FF",
padding:18,
borderRadius:20

},


btnText:{

color:"white",
fontWeight:"bold"

},


back:{

backgroundColor:"white",
padding:12,
borderRadius:15,
marginBottom:40

},

backText:{

fontWeight:"bold"

}


});