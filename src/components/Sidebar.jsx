import React from "react";
import { FaUsers } from "react-icons/fa";
import "./Sidebar.css"; 
import {Link} from "react-router-dom";

function Sidebar(){

  return (

    <div className="sidebar">


      <div className="side-logo">

        🪦

        <h2>
          GraveyardShift
        </h2>

      </div>



      <ul>


        <li className="active">
          🖥 Dashboard
        </li>


       <Link to="/graves">

        <li>
            ⚰ Graves
        </li>

        </Link>

        <Link to="/burials">
            <li>
                ⚰️ Burials
                </li>

        </Link>


        <Link to="/visitors">
        <li>
             👥Visitors
        </li>
        </Link>

        <Link to="/staff">
        <li>
             👨‍💼 Staff
         </li>
        </Link>

      <Link to="/payments">
      <li>
             💰 Payments
      </li>
      </Link>


       <Link to="/reports">
       <li>
              📊 Reports
        </li>
      </Link>


      <Link to="/cameras">
      <li>
          📹 Cameras
      </li>
      </Link>

      </ul>



      <div className="security-box">

        🟢 SYSTEM ONLINE

      </div>


    </div>

  );

}


export default Sidebar;