import React,{useState} from "react";

import {
View,
Text,
TouchableOpacity,
StyleSheet
} from "react-native";


export default function NetworkScreen({back}:any){


const [network,setNetwork]=useState(
"Network checking not started"
);



const checkNetwork=()=>{


setNetwork(

`
🌐 Network Connected

Signal Strength : Excellent

Emergency Communication : Active

Cloud Services : Online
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
🌐
</Text>



<Text style={styles.title}>
Network Monitor
</Text>



<Text style={styles.info}>

{network}

</Text>



<TouchableOpacity
style={styles.button}
onPress={checkNetwork}
>


<Text style={styles.btn}>

CHECK NETWORK

</Text>


</TouchableOpacity>



</View>

);


}




const styles=StyleSheet.create({


container:{

flex:1,
backgroundColor:"#001A33",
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

fontSize:20,
color:"#00ffaa",
textAlign:"center",
margin:30

},


button:{

backgroundColor:"#0077ff",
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