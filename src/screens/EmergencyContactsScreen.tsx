import React,{useState} from "react";


import {
View,
Text,
TextInput,
TouchableOpacity,
StyleSheet,
Linking
} from "react-native";



import {
collection,
addDoc
} from "firebase/firestore";


import {
auth,
db
} from "../services/firebase";






export default function EmergencyContactsScreen({back}:any){



const [name,setName]=useState("");

const [phone,setPhone]=useState("");

const [savedPhone,setSavedPhone]=useState("");







const saveContact=async()=>{



if(name==="" || phone==="")
{

alert(
"Enter contact details"
);

return;

}





await addDoc(

collection(db,"EmergencyContacts"),

{

userID:
auth.currentUser?.uid,


name:name,


phone:phone,


createdAt:new Date()

}

);





setSavedPhone(phone);



alert(
"Emergency Contact Saved Successfully"
);



};









const callContact=()=>{



if(savedPhone==="")
{

alert(
"No emergency contact available"
);

return;

}




Linking.openURL(

`tel:${savedPhone}`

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

📞 Emergency Contacts

</Text>









<TextInput

placeholder="Contact Name"

style={styles.input}

value={name}

onChangeText={setName}

/>








<TextInput

placeholder="Phone Number"

keyboardType="phone-pad"

style={styles.input}

value={phone}

onChangeText={setPhone}

/>










<TouchableOpacity

style={styles.button}

onPress={saveContact}

>


<Text style={styles.btnText}>

SAVE CONTACT

</Text>


</TouchableOpacity>









<TouchableOpacity

style={styles.callButton}

onPress={callContact}

>


<Text style={styles.btnText}>

📞 CALL NOW

</Text>


</TouchableOpacity>







</View>


);


}











const styles=StyleSheet.create({





container:{


flex:1,

justifyContent:"center",

padding:25,

backgroundColor:"#EEF2FF"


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


fontSize:30,

fontWeight:"bold",

textAlign:"center",

marginBottom:30


},








input:{


backgroundColor:"white",

padding:15,

borderRadius:15,

marginBottom:15,

fontSize:16


},








button:{


backgroundColor:"#667eea",

padding:18,

borderRadius:20,

marginTop:15


},







callButton:{


backgroundColor:"green",

padding:18,

borderRadius:20,

marginTop:15


},








btnText:{


color:"white",

fontSize:18,

fontWeight:"bold",

textAlign:"center"


}





});