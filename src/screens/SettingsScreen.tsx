import React from "react";


import {

View,
Text,
TouchableOpacity,
StyleSheet,
Alert

} from "react-native";



import {

signOut

} from "firebase/auth";



import {

auth

} from "../services/firebase";







export default function SettingsScreen({back}:any){







// Logout Function

const logoutUser = async()=>{


try{


await signOut(auth);



alert(

"Logged out successfully"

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

⚙️ Settings

</Text>











<View style={styles.card}>







<Text style={styles.option}>

🔔 Notifications : Enabled

</Text>








<Text style={styles.option}>

📍 Location Tracking : ON

</Text>








<Text style={styles.option}>

🤖 AI Protection : Active

</Text>








<Text style={styles.option}>

🚨 SOS Monitoring : Enabled

</Text>








<Text style={styles.option}>

🔐 Account Security : Safe

</Text>







</View>











<TouchableOpacity

style={styles.logoutButton}

onPress={logoutUser}

>


<Text style={styles.logoutText}>

🚪 LOGOUT

</Text>



</TouchableOpacity>









</View>


);



}









const styles = StyleSheet.create({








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

marginBottom:25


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









card:{


backgroundColor:"white",

padding:25,

borderRadius:25,

elevation:8,

marginBottom:30


},









option:{


fontSize:18,

fontWeight:"600",

marginBottom:20


},









logoutButton:{


backgroundColor:"red",

padding:18,

borderRadius:20


},








logoutText:{


color:"white",

fontSize:18,

fontWeight:"bold",

textAlign:"center"


}





});