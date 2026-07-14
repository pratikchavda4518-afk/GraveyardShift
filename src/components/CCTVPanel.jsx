import React from "react";
import "./CCTVPanel.css";


function CCTVPanel(){


const cameras=[

{
id:1,
name:"MAIN GATE",
status:"ONLINE"
},

{
id:2,
name:"CHAPEL AREA",
status:"ONLINE"
},

{
id:3,
name:"NORTH CEMETERY",
status:"ONLINE"
},

{
id:4,
name:"MAIN PATH",
status:"OFFLINE"
}

];



return(

<div className="cctv-container">


<h2>
🎥 Live Security Cameras
</h2>



<div className="camera-grid">


{
cameras.map((cam)=>(


<div className="camera-card" key={cam.id}>


<div className="camera-header">


<span>

🔴 REC

</span>


<span>

CAM-0{cam.id}

</span>


</div>



<div className="camera-screen">


<div className="scan-line"></div>


<p>

{cam.name}

</p>


<p className={
cam.status==="ONLINE"
?
"online"
:
"offline"
}>

● {cam.status}

</p>


</div>



</div>


))

}



</div>


</div>


);


}


export default CCTVPanel;