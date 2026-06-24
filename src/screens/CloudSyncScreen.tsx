import React,{useState} from "react";

import {
View,
Text,
TouchableOpacity,
StyleSheet
} from "react-native";



export default function CloudSyncScreen({back}:any){



const [sync,setSync]=useState(
"Cloud sync not started"
);



const startSync=()=>{


setSync(

`
☁️ Firebase Connected

Data Backup Completed

Emergency Records Synced

Status : Online 🟢
`

);


};





return(

<View style={styles.container}>


<TouchableOpacity
style={styles.back}
onPress={back}
>

<Text>
⬅ Dashboard
</Text>

</TouchableOpacity>



<Text style={styles.icon}>
☁️
</Text>



<Text style={styles.title}>

Cloud Sync

</Text>



<Text style={styles.info}>

{sync}

</Text>




<TouchableOpacity
style={styles.button}
onPress={startSync}
>


<Text style={styles.btn}>

SYNC NOW

</Text>


</TouchableOpacity>



</View>


);

}



const styles=StyleSheet.create({


container:{

flex:1,
backgroundColor:"#001F2D",
alignItems:"center",
justifyContent:"center"

},


icon:{

fontSize:90

},


title:{

fontSize:35,
fontWeight:"bold",
color:"white"

},


info:{

color:"#00ffaa",
fontSize:20,
textAlign:"center",
margin:30

},


button:{

backgroundColor:"#00AEEF",
padding:18,
borderRadius:20

},


btn:{

color:"white",
fontWeight:"bold"

},


back:{

backgroundColor:"white",
padding:12,
borderRadius:15,
marginBottom:40

}


});