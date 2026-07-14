import React, { useEffect, useState } from "react";
import "./CCTVOverlay.css";

function CCTVOverlay(){

  const [time,setTime] = useState(new Date());


  useEffect(()=>{

    const timer = setInterval(()=>{

      setTime(new Date());

    },1000);


    return ()=>clearInterval(timer);

  },[]);



  return (

    <div className="cctv-overlay">


      <div className="camera-info">

        <div className="rec">
          <span></span> REC
        </div>


        <div>
          CAM-01 MAIN GATE
        </div>


        <div>
          {time.toLocaleDateString()}
        </div>


        <div>
          {time.toLocaleTimeString()}
        </div>


      </div>



      <div className="security-status">

        ● SECURITY SYSTEM ONLINE

      </div>



    </div>

  );

}


export default CCTVOverlay;