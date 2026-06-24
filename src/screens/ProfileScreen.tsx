import React from "react";


import {

View,
Text,
TouchableOpacity,
StyleSheet

} from "react-native";



import {

auth

} from "../services/firebase";








export default function ProfileScreen({back}:any){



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

👤 My Profile

</Text>










<View style={styles.card}>





<Text style={styles.label}>

📧 Email

</Text>



<Text style={styles.value}>

{auth.currentUser?.email}

</Text>









<Text style={styles.label}>

🆔 User ID

</Text>



<Text style={styles.uid}>

{auth.currentUser?.uid}

</Text>










<Text style={styles.label}>

🔐 Account Status

</Text>



<Text style={styles.safe}>

Active & Protected

</Text>








</View>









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









card:{


backgroundColor:"white",

padding:25,

borderRadius:25,

elevation:8


},








label:{


fontSize:18,

fontWeight:"bold",

marginTop:15


},








value:{


fontSize:16,

color:"#555",

marginTop:5


},








uid:{


fontSize:12,

color:"#555",

marginTop:5


},









safe:{


fontSize:18,

color:"green",

fontWeight:"bold",

marginTop:5


}





});