import React,{useEffect,useState} from "react";


import {
View,
Text,
FlatList,
TouchableOpacity,
StyleSheet
} from "react-native";



import {
collection,
getDocs
} from "firebase/firestore";



import {
db,
auth
} from "../services/firebase";






export default function SOSHistoryScreen({back}:any){



const [history,setHistory]=useState<any[]>([]);






useEffect(()=>{

loadHistory();

},[]);







const loadHistory=async()=>{



try{



const result =

await getDocs(

collection(db,"SOS_Alerts")

);





const list:any[] = [];





result.forEach((doc)=>{



const data = doc.data();





if(
data.userID === auth.currentUser?.uid
)
{


list.push(data);


}



});





setHistory(list);




}



catch(error:any)
{


alert(error.message);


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

📜 SOS History

</Text>









<FlatList

data={history}


keyExtractor={(item,index)=>index.toString()}


renderItem={({item})=>(



<View style={styles.card}>



<Text style={styles.alert}>

🚨 {item.status}

</Text>




<Text>

📍 Latitude:

{item.latitude}

</Text>




<Text>

📍 Longitude:

{item.longitude}

</Text>




<Text>

⏰ Emergency Recorded

</Text>





</View>


)}


/>







</View>


);


}











const styles=StyleSheet.create({






container:{


flex:1,

backgroundColor:"#EEF2FF",

padding:20


},








backButton:{


backgroundColor:"#222",

padding:12,

borderRadius:15,

alignSelf:"center",

marginBottom:20


},







backText:{


color:"white",

fontWeight:"bold"


},








title:{


fontSize:30,

fontWeight:"bold",

textAlign:"center",

marginBottom:20


},








card:{



backgroundColor:"white",

padding:20,

borderRadius:20,

marginBottom:15,

elevation:5



},







alert:{


fontSize:20,

fontWeight:"bold",

color:"red",

marginBottom:10


}





});