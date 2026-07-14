import React, { useEffect, useState } from "react";
import "./Cameras.css";

import camera1 from "../assets/background/camera1.jpg";
import camera2 from "../assets/background/camera2.jpg";
import camera3 from "../assets/background/camera3.jpg";
import camera4 from "../assets/background/camera4.jpg";
import camera5 from "../assets/background/camera5.jpg";
import camera6 from "../assets/background/camera6.jpg";
import camera7 from "../assets/background/camera7.jpg";
import camera8 from "../assets/background/camera8.jpg";
import camera9 from "../assets/background/camera9.jpg";
import camera10 from "../assets/background/camera10.jpg";
import camera11 from "../assets/background/camera11.jpg";
import camera12 from "../assets/background/camera12.jpg";

function Cameras() {

   const [time, setTime] = useState(new Date());
const [current, setCurrent] = useState(0);

// null = dashboard view
// number = selected camera
const [selectedCamera, setSelectedCamera] = useState(null);
    const cameras = [

        {
            id:1,
            img:camera1,
            name:"Main Entrance Gate",
            location:"North Gate"
        },

        {
            id:2,
            img:camera2,
            name:"Parking Area",
            location:"Visitor Parking"
        },

        {
            id:3,
            img:camera3,
            name:"Main Road",
            location:"Block A"
        },

        {
            id:4,
            img:camera4,
            name:"Back Gate",
            location:"South Gate"
        },

        {
            id:5,
            img:camera5,
            name:"Burial Section",
            location:"Block B"
        },

        {
            id:6,
            img:camera6,
            name:"Prayer Hall",
            location:"Center"
        },

        {
            id:7,
            img:camera7,
            name:"Visitor Entrance",
            location:"East Side"
        },

        {
            id:8,
            img:camera8,
            name:"Old Graveyard",
            location:"Walkway"
        },

        {
            id:9,
            img:camera9,
            name:"Maintenance Area",
            location:"West Side"
        },

        {
            id:10,
            img:camera10,
            name:"Perimeter Fence",
            location:"Service Road"
        },

        {
            id:11,
            img:camera11,
            name:"Memorial Garden",
            location:"North Wall"
        },

        {
            id:12,
            img:camera12,
            name:"Center View",
            location:"Section C"
        }

    ];

    useEffect(() => {

        const clock = setInterval(() => {

            setTime(new Date());

        },1000);

        return () => clearInterval(clock);

    },[]);

    useEffect(() => {

        const auto = setInterval(() => {

            setCurrent(prev =>

                (prev + 1) % cameras.length

            );

        },8000);

        return () => clearInterval(auto);

    },[]);

    const nextCamera = () => {

        setCurrent(

            (current + 1) % cameras.length

        );

    };

    const previousCamera = () => {

        setCurrent(

            (current - 1 + cameras.length) % cameras.length

        );

    };

    const fullscreen = () => {

        const element = document.querySelector(".camera-page");

        if(element.requestFullscreen){

            element.requestFullscreen();

        }

    };

   const cam =
    selectedCamera === null
        ? cameras[current]
        : cameras[selectedCamera];
    return (

<div className="camera-page">

    <button
        className="fullscreen-btn"
        onClick={fullscreen}
    >
        ⛶ FULL SCREEN
    </button>

    <div className="top-info">

        <div className="live">
            🔴 LIVE FEED
        </div>

        <div className="status">
            SYSTEM ONLINE
        </div>

    </div>

    <div className="camera-title">

        <h1>
            📹 Graveyard CCTV Monitoring
        </h1>

        <p>
            Viewing Camera <b>{cam.id}</b> — {cam.name}
        </p>

    </div>

    <div className="camera-grid">

        {

            cameras.map((camera,index)=>(

                <div
                    key={camera.id}
                    className={
                        index===current
                        ?
                        "camera-card active"
                        :
                        "camera-card"
                    }
                    onClick={() => {

    setCurrent(index);

    setSelectedCamera(index);

}}
                >

                    <div className="camera-header">

                        <span>
                            📹 CAM {String(camera.id).padStart(2,"0")}
                        </span>

                        <span className="live">
                            🔴 LIVE
                        </span>

                    </div>

                    <img
                        src={camera.img}
                        alt={camera.name}
                        className="camera-image"
                    />

                    <div className="camera-footer">

                        <span>
                            📍 {camera.location}
                        </span>

                        <span>
                            {time.toLocaleTimeString()}
                        </span>

                    </div>

                </div>

            ))

        }

    </div>

    <div className="camera-details">

        <div>

            <h2>{cam.name}</h2>

            <p>
                Location : {cam.location}
            </p>

        </div>

        <div>

            <h3>
                {time.toLocaleDateString()}
            </h3>

            <h2>
                {time.toLocaleTimeString()}
            </h2>

        </div>

    </div>

    <button
        className="control prev"
        onClick={previousCamera}
    >
        ◀
    </button>

    <button
        className="control next"
        onClick={nextCamera}
    >
        ▶
    </button>

    <div className="rec">

        <span></span>

        REC

    </div>

    <div className="scan-line"></div>

    <div className="grid-lines"></div></div>

);

}

export default Cameras;
    