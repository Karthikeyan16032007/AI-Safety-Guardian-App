import React, { useState } from "react";


import {

View,
Text,
TextInput,
TouchableOpacity,
StyleSheet,
ScrollView

} from "react-native";



import {

signInWithEmailAndPassword,
createUserWithEmailAndPassword

} from "firebase/auth";



// CORRECT PATHS FOR YOUR PROJECT

import { auth } from "../services/firebase";


import HomeScreen from "../screens/HomeScreen";








export default function Index(){



const [email,setEmail] = useState("");

const [password,setPassword] = useState("");

const [loggedIn,setLoggedIn] = useState(false);








// OPEN DASHBOARD AFTER LOGIN

if(loggedIn)
{

return <HomeScreen/>;

}










// LOGIN FUNCTION

const loginUser = async()=>{


try{


await signInWithEmailAndPassword(

auth,

email,

password

);



alert(

"Login Successful"

);



setLoggedIn(true);



}



catch(error:any)
{


alert(

error.message

);


}



};









// CREATE ACCOUNT FUNCTION

const createAccount = async()=>{


try{



await createUserWithEmailAndPassword(

auth,

email,

password

);



alert(

"Account Created Successfully"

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


<ScrollView contentContainerStyle={styles.page}>






<View style={styles.mainBox}>









{/* LEFT DESIGN PANEL */}


<View style={styles.left}>






<View style={styles.circle}>


<Text style={styles.logo}>

🛡️

</Text>


</View>








<Text style={styles.appName}>

AI Safety Guardian

</Text>








<Text style={styles.tag}>

Next Generation Personal Protection

</Text>









<Text style={styles.info}>


AI powered emergency response system 
with smart monitoring and instant 
protection anywhere.

</Text>











<View style={styles.featureBox}>


<Text style={styles.feature}>

🤖 AI Threat Detection

</Text>



<Text style={styles.feature}>

🚨 Emergency SOS Alert

</Text>



<Text style={styles.feature}>

📍 Live Location Tracking

</Text>



<Text style={styles.feature}>

🔒 Secure Data Protection

</Text>



</View>







</View>









{/* RIGHT LOGIN PANEL */}



<View style={styles.right}>








<Text style={styles.title}>

Welcome Back 👋

</Text>








<Text style={styles.subtitle}>

Login to continue your safety journey

</Text>











<TextInput

placeholder="📧 Email Address"

style={styles.input}

value={email}

onChangeText={setEmail}

/>











<TextInput

placeholder="🔐 Password"

secureTextEntry

style={styles.input}

value={password}

onChangeText={setPassword}

/>









<TouchableOpacity

style={styles.loginButton}

onPress={loginUser}

>


<Text style={styles.buttonText}>

LOGIN

</Text>


</TouchableOpacity>









<TouchableOpacity

style={styles.google}

>


<Text style={styles.googleText}>

🌐 Continue With Google

</Text>



</TouchableOpacity>











<TouchableOpacity

onPress={createAccount}

>


<Text style={styles.create}>

Create New Account

</Text>


</TouchableOpacity>











<Text style={styles.footer}>

🟢 AI Security Enabled

</Text>








</View>







</View>





</ScrollView>


);



}









const styles = StyleSheet.create({








page:{


flexGrow:1,

backgroundColor:"#6C4DFF",

justifyContent:"center",

alignItems:"center",

padding:30


},









mainBox:{


width:"95%",

minHeight:650,

backgroundColor:"white",

borderRadius:35,

flexDirection:"row",

overflow:"hidden",

elevation:20


},










left:{


flex:1,

backgroundColor:"#070B35",

justifyContent:"center",

alignItems:"center",

padding:45


},







circle:{


height:130,

width:130,

borderRadius:65,

backgroundColor:"#625BFF",

justifyContent:"center",

alignItems:"center",

marginBottom:30


},








logo:{


fontSize:65


},









appName:{


fontSize:34,

fontWeight:"bold",

color:"white",

textAlign:"center"


},









tag:{


fontSize:16,

color:"#AAA",

marginTop:10


},








info:{


color:"white",

fontSize:17,

lineHeight:28,

textAlign:"center",

marginTop:35


},









featureBox:{


marginTop:35,

width:"100%"


},









feature:{


backgroundColor:"#1A1D55",

padding:15,

borderRadius:15,

color:"white",

fontSize:16,

marginBottom:12


},











right:{


flex:1,

padding:60,

justifyContent:"center"


},









title:{


fontSize:36,

fontWeight:"bold",

textAlign:"center"


},








subtitle:{


textAlign:"center",

color:"#777",

marginBottom:35


},








input:{


backgroundColor:"#F1F3FA",

padding:18,

borderRadius:18,

fontSize:16,

marginBottom:18


},









loginButton:{


backgroundColor:"#625BFF",

padding:18,

borderRadius:18,

marginTop:10


},








buttonText:{


color:"white",

fontSize:18,

fontWeight:"bold",

textAlign:"center"


},









google:{


borderWidth:1,

borderColor:"#DDD",

padding:17,

borderRadius:18,

alignItems:"center",

marginTop:20


},









googleText:{


fontWeight:"bold"


},








create:{


textAlign:"center",

color:"#625BFF",

fontWeight:"bold",

marginTop:25


},









footer:{


textAlign:"center",

color:"green",

fontWeight:"bold",

marginTop:35


}




});