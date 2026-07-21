import React, {useEffect, useState} from "react";
import "./Dashboard.css";

import Sidebar from "../components/Sidebar";
import CemeteryMap from "../components/CemeteryMap";
import CCTVPanel from "../components/CCTVPanel";
import SecurityPanel from "../components/SecurityPanel";
import ActivityTimeline from "../components/ActivityTimeline";


function Dashboard(){
    const [stats,setStats] = useState({

total_graves:0,

occupied_graves:0,

available_graves:0,

visitors:0,

staff:0

});



useEffect(()=>{

loadStats();

},[]);



async function loadStats(){

const response = await fetch(

("https://graveyardshift.onrender.com/dashboard")

);


const data = await response.json();


setStats(data);


}

  return (

    <div className="dashboard-layout">


      <Sidebar />



      <div className="dashboard-main">


        <div className="top-bar">

          <div>

            <h1>
              Graveyard Control Center
            </h1>

            <p>
              Cemetery Security Monitoring System
            </p>

          </div>


          <div className="live-status">

            🟢 LIVE SYSTEM

          </div>


        </div>





        <div className="cards">


          <div className="card">
<div className="cards">


<div className="card">

<h2>
{stats.total_graves}
</h2>

<p>
Total Graves
</p>

</div>



<div className="card">

<h2>
{stats.occupied_graves}
</h2>

<p>
Occupied Graves
</p>

</div>



<div className="card">

<h2>
{stats.available_graves}
</h2>

<p>
Available Graves
</p>

</div>



<div className="card">

<h2>
{stats.staff}
</h2>

<p>
Staff Members
</p>

</div>


</div>

          </div>



        </div>






        <div className="camera-panel">


          <h2>
            🎥 CCTV Monitoring
          </h2>


          <div className="camera-box">


            🔴 REC


            <br/>

            CAM-01 MAIN GATE


            <br/>

            STATUS : ONLINE 🟢


          </div>


        </div>

        <CCTVPanel />

        <ActivityTimeline />

        <SecurityPanel />

<CemeteryMap />

      </div>


    </div>

  );

}


export default Dashboard;