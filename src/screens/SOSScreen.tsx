import React,{useState} from "react";

import {
View,
Text,
TouchableOpacity,
StyleSheet
} from "react-native";


import * as Location from "expo-location";


import {
collection,
addDoc
} from "firebase/firestore";


import {
auth,
db
} from "../services/firebase";





export default function SOSScreen({back}:any){


const [status,setStatus]=useState(
"Waiting for emergency..."
);






const sendSOS=async()=>{


try{


setStatus(
"Getting Location..."
);




const permission =
await Location.requestForegroundPermissionsAsync();



if(permission.status!=="granted")
{

alert(
"Location Permission Denied"
);

return;

}




const currentLocation =
await Location.getCurrentPositionAsync({});




const latitude =
currentLocation.coords.latitude;



const longitude =
currentLocation.coords.longitude;





setStatus(
"Sending Emergency Alert..."
);





await addDoc(

collection(db,"SOS_Alerts"),

{


userID:
auth.currentUser?.uid,


latitude:latitude,


longitude:longitude,


status:
"Emergency",


createdAt:
new Date()


}

);






setStatus(
"🚨 SOS Alert Sent Successfully"
);




alert(
"Emergency Alert Sent Successfully"
);





}



catch(error:any)
{


alert(
error.message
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

🚨 Emergency SOS

</Text>






<Text style={styles.status}>

{status}

</Text>








<TouchableOpacity

style={styles.sosButton}

onPress={sendSOS}

>


<Text style={styles.sosText}>

SOS

</Text>



</TouchableOpacity>








<Text style={styles.info}>

Your live location will be sent securely

</Text>






</View>

);


}











const styles=StyleSheet.create({




container:{

flex:1,

justifyContent:"center",

alignItems:"center",

backgroundColor:"#FFECEC",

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

fontSize:32,

fontWeight:"bold",

marginBottom:30

},






status:{

fontSize:18,

marginBottom:35,

textAlign:"center"

},






sosButton:{


width:200,

height:200,

borderRadius:100,

backgroundColor:"red",

justifyContent:"center",

alignItems:"center",

elevation:10


},






sosText:{


color:"white",

fontSize:55,

fontWeight:"bold"


},






info:{

marginTop:30,

color:"#555"

}




});