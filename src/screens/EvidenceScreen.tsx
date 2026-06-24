import React,{useState} from "react";
import 
{
View,
Text,
TouchableOpacity,
StyleSheet,
Image
} 
from "react-native";
import * as ImagePicker 
from "expo-image-picker";
import
{
collection,
addDoc
}
 from "firebase/firestore";
import 
{
auth,
db
}
 from "../services/firebase";
export default function EvidenceScreen({back}:any){
const [image,setImage]=useState("");

const [status,setStatus]=useState(
"No Evidence Captured"
);








const captureEvidence=async()=>{



const permission =

await ImagePicker.requestCameraPermissionsAsync();




if(permission.status !== "granted")
{


alert(
"Camera Permission Denied"
);


return;


}







let result =

await ImagePicker.launchCameraAsync({


quality:0.7


});







if(!result.canceled)
{



let imageUri =

result.assets[0].uri;





setImage(imageUri);



setStatus(
"📷 Evidence Captured"
);







await addDoc(

collection(db,"Evidence_Reports"),

{


userID:
auth.currentUser?.uid,


image:
imageUri,


status:
"Captured",


createdAt:
new Date()



}


);






alert(
"Evidence Saved Successfully"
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

📷 Evidence Capture

</Text>










<Text style={styles.status}>

{status}

</Text>










{

image!=="" &&


<Image

source={{uri:image}}

style={styles.image}

/>

}











<TouchableOpacity

style={styles.button}

onPress={captureEvidence}

>



<Text style={styles.btnText}>

OPEN CAMERA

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

fontWeight:"bold",

marginBottom:20


},









image:{


width:220,

height:220,

borderRadius:20,

marginBottom:20


},









button:{


backgroundColor:"#667eea",

padding:18,

borderRadius:20


},








btnText:{


color:"white",

fontWeight:"bold",

fontSize:18


}





});