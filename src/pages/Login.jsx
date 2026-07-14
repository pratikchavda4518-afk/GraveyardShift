import React, { useState } from "react";
import "./Login.css";

import RainEffect from "../components/RainEffect";
import CCTVOverlay from "../components/CCTVOverlay";
import { useNavigate } from "react-router-dom";

import bg from "../assets/background/graveyard.jpg";


function Login() {


  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");
  const navigate = useNavigate();

  const [loading,setLoading] = useState(false);



  const handleLogin = (e)=>{

    e.preventDefault();


    if(username === "admin" && password === "king93"){


      setLoading(true);


      setTimeout(()=>{


    
    navigate("/dashboard");

        // Dashboard navigation will come here later


      },3000);



    }else{


      alert("INVALID LOGIN");


    }


  };



  return (

    <div

      className="login"

      style={{

        backgroundImage:`url(${bg})`

      }}

    >



      {/* Dark overlay */}

      <div className="overlay"></div>



      {/* Rain */}

      <RainEffect />



      {/* CCTV */}

      <CCTVOverlay />



      {/* Fog */}

      <div className="fog fog1"></div>

      <div className="fog fog2"></div>




      {/* Lightning */}

      <div className="lightning"></div>





      {/* Login Card */}


      <div className="login-card">



        <div className="logo">

          ⚰️

        </div>




        <h1>

          Graveyard

          <span> Management</span>


        </h1>




        <p className="subtitle">

          Cemetery Security System

        </p>





        <form onSubmit={handleLogin}>


          <input

            className="input-box"

            type="text"

            placeholder="Security Username"

            value={username}

            onChange={(e)=>setUsername(e.target.value)}

          />




          <input

            className="input-box"

            type="password"

            placeholder="Security Password"

            value={password}

            onChange={(e)=>setPassword(e.target.value)}

          />





          <button

            className="login-btn"

            type="submit"

          >

            ENTER SYSTEM


          </button>



        </form>




        <div className="status">


          ● SECURITY SYSTEM ONLINE


        </div>



      </div>






      {/* Transition Screen */}


      {loading && (


        <div className="login-transition">



          <div className="scan-line"></div>



          <div className="loading-text">



            <h2>

              AUTHENTICATING...

            </h2>



            <p>

              SECURITY CHECK IN PROGRESS

            </p>



            <div className="loader"></div>




          </div>



        </div>



      )}





    </div>


  );


}


export default Login;