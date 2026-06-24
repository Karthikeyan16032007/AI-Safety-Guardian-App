import React,{useState} from "react";


import {

View,
Text,
TouchableOpacity,
TextInput,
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








export default function SafeRouteScreen({back}:any){



const [destination,setDestination]=useState("");

const [result,setResult]=useState(
"Route not analyzed"
);









const analyzeRoute=async()=>{



if(destination==="")
{

alert(
"Enter destination"
);

return;

}







const permission =

await Location.requestForegroundPermissionsAsync();





if(permission.status!=="granted")
{

alert(
"Location Permission Denied"
);

return;

}







const location =

await Location.getCurrentPositionAsync({});








// AI route sample logic


let nightTravel=true;

let unknownPlace=true;

let riskScore=0;






if(nightTravel)
{

riskScore +=30;

}


if(unknownPlace)
{

riskScore +=25;

}








let status="";



if(riskScore<30)
{

status="🟢 Safe Route";

}

else if(riskScore<70)
{

status="🟡 Be Careful Route";

}

else
{

status="🔴 Dangerous Route";

}







setResult(status);









await addDoc(

collection(db,"Route_Reports"),

{


userID:
auth.currentUser?.uid,


destination:
destination,


latitude:
location.coords.latitude,


longitude:
location.coords.longitude,


riskScore:
riskScore,


result:
status,


createdAt:
new Date()



}


);







alert(
"Route Analysis Completed"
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

🗺 Safe Route Finder

</Text>










<TextInput

placeholder="Enter Destination"

style={styles.input}

value={destination}

onChangeText={setDestination}

/>











<Text style={styles.result}>

{result}

</Text>










<TouchableOpacity

style={styles.button}

onPress={analyzeRoute}

>


<Text style={styles.btnText}>

ANALYZE ROUTE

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

padding:25


},









backButton:{


backgroundColor:"#222",

padding:12,

borderRadius:15,

alignSelf:"center",

marginBottom:30


},








backText:{


color:"white",

fontWeight:"bold"


},








title:{


fontSize:32,

fontWeight:"bold",

textAlign:"center",

marginBottom:30


},









input:{


backgroundColor:"white",

padding:15,

borderRadius:15,

fontSize:16,

marginBottom:25


},








result:{


fontSize:24,

fontWeight:"bold",

textAlign:"center",

marginBottom:30


},






button:{


backgroundColor:"#667eea",

padding:18,

borderRadius:20


},









btnText:{


color:"white",

fontSize:18,

fontWeight:"bold",

textAlign:"center"


}





});