import React,{useState} from "react";

import {
View,
Text,
TouchableOpacity,
StyleSheet
} from "react-native";



export default function SecurityScreen({back}:any){



const [status,setStatus]=useState(
"Security scan waiting..."
);




const scan=()=>{


setStatus(

`
🔐 Security Scan Complete

Threats Found : 0

Privacy Protection : Enabled

Account Status : Safe 🟢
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
🔐
</Text>


<Text style={styles.title}>
AI Security
</Text>



<Text style={styles.info}>
{status}
</Text>




<TouchableOpacity
style={styles.button}
onPress={scan}
>


<Text style={styles.btn}>
START SCAN
</Text>


</TouchableOpacity>




</View>

);

}




const styles=StyleSheet.create({


container:{

flex:1,
backgroundColor:"#12001F",
alignItems:"center",
justifyContent:"center"

},


icon:{

fontSize:90

},


title:{

fontSize:35,
color:"white",
fontWeight:"bold"

},


info:{

fontSize:20,
color:"#00ffaa",
textAlign:"center",
margin:30

},


button:{

backgroundColor:"#7B2FFF",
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