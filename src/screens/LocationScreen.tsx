import React,{useState} from "react";

import {
View,
Text,
TouchableOpacity,
StyleSheet
} from "react-native";


import * as Location from "expo-location";


import {
doc,
setDoc
} from "firebase/firestore";


import {
auth,
db
} from "../services/firebase";





export default function LocationScreen({back}:any){


const [latitude,setLatitude]=useState("");

const [longitude,setLongitude]=useState("");





const getLocation=async()=>{


const permission =
await Location.requestForegroundPermissionsAsync();



if(permission.status!=="granted")
{
alert("Permission denied");
return;
}



const currentLocation =
await Location.getCurrentPositionAsync({});



const lat =
currentLocation.coords.latitude.toString();


const lon =
currentLocation.coords.longitude.toString();




setLatitude(lat);

setLongitude(lon);



if(auth.currentUser)
{


await setDoc(

doc(
db,
"locations",
auth.currentUser.uid
),

{

latitude:lat,

longitude:lon,

time:new Date()

}

);

}


alert("Location Updated");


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

📍 Live Location

</Text>






<Text style={styles.text}>

Latitude: {latitude}

</Text>



<Text style={styles.text}>

Longitude: {longitude}

</Text>






<TouchableOpacity

style={styles.button}

onPress={getLocation}

>


<Text style={styles.btnText}>

GET LOCATION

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

backgroundColor:"#EEF2FF"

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

marginBottom:30

},



text:{

fontSize:18,

margin:10

},



button:{

backgroundColor:"#667eea",

padding:18,

borderRadius:20,

marginTop:30

},



btnText:{

color:"white",

fontWeight:"bold"

}


});