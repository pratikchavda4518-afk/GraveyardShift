import React, { useEffect, useState } from "react";
import "./SecurityPanel.css";


function SecurityPanel(){


const [time,setTime] = useState(new Date());



useEffect(()=>{


const timer=setInterval(()=>{

setTime(new Date());

},1000);



return()=>clearInterval(timer);


},[]);



return(

<div className="security-panel">



<div className="clock-box">


<h2>

🕒 {time.toLocaleTimeString()}

</h2>


<p>

{time.toDateString()}

</p>


</div>




<div className="logs">


<h2>

📡 Security Logs

</h2>



<p>
🟢 Gate Camera Connected
</p>


<p>
🟢 Visitor Scan Completed
</p>


<p>
🟡 Motion Detected - Zone A
</p>


<p>
🟢 System Backup Complete
</p>



</div>



</div>


);


}


export default SecurityPanel;