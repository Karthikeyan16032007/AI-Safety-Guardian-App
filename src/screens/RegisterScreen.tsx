import React,{useState} from "react";


import {

View,
Text,
TextInput,
TouchableOpacity,
StyleSheet,
ScrollView

} from "react-native";



import {

createUserWithEmailAndPassword,
signInWithEmailAndPassword

} from "firebase/auth";



import {

auth

} from "../services/firebase";



import HomeScreen from "./HomeScreen";








export default function RegisterScreen(){



const [email,setEmail]=useState("");

const [password,setPassword]=useState("");

const [loggedIn,setLoggedIn]=useState(false);








// After Login open Dashboard


if(loggedIn)
{

return <HomeScreen/>;

}








// CREATE ACCOUNT


const createAccount=async()=>{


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

alert(error.message);

}



};









// LOGIN USER


const loginUser=async()=>{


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










return(


<ScrollView

contentContainerStyle={styles.container}

>






<View style={styles.card}>








<Text style={styles.logo}>

🛡

</Text>








<Text style={styles.title}>

AI Safety Guardian

</Text>







<Text style={styles.subtitle}>

Smart Emergency Protection System

</Text>











<TextInput


placeholder="📧 Email Address"

style={styles.input}

value={email}

onChangeText={setEmail}

/>









<TextInput


placeholder="🔒 Password"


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

style={styles.createButton}

onPress={createAccount}

>


<Text style={styles.buttonText}>

CREATE ACCOUNT

</Text>



</TouchableOpacity>









<View style={styles.features}>



<Text style={styles.feature}>

🚨 SOS Emergency Alert

</Text>




<Text style={styles.feature}>

📍 Live Location Tracking

</Text>




<Text style={styles.feature}>

🤖 AI Danger Detection

</Text>



</View>








<Text style={styles.footer}>

🔐 Your Safety, Powered By AI

</Text>








</View>






</ScrollView>


);



}











const styles=StyleSheet.create({







container:{


flexGrow:1,


backgroundColor:"#5B3FFF",


justifyContent:"center",


alignItems:"center",


padding:25


},








card:{


width:"100%",


maxWidth:430,


backgroundColor:"white",


borderRadius:30,


padding:35,


elevation:15,


alignItems:"center"


},








logo:{


fontSize:75,


marginBottom:10


},








title:{


fontSize:32,


fontWeight:"bold",


color:"#1B1B40",


textAlign:"center"


},









subtitle:{


fontSize:15,


color:"#666",


marginBottom:35,


textAlign:"center"


},








input:{



width:"100%",


backgroundColor:"#F2F4FF",


padding:17,


borderRadius:18,


fontSize:16,


marginBottom:18



},








loginButton:{



width:"100%",


backgroundColor:"#5B3FFF",


padding:18,


borderRadius:20,


marginTop:10



},









createButton:{



width:"100%",


backgroundColor:"#00A86B",


padding:18,


borderRadius:20,


marginTop:15



},








buttonText:{


color:"white",


fontWeight:"bold",


fontSize:17,


textAlign:"center"



},








features:{


marginTop:30,


width:"100%"


},







feature:{


fontSize:16,


marginVertical:7,


fontWeight:"600"


},









footer:{



marginTop:30,


color:"green",


fontWeight:"bold"



}





});