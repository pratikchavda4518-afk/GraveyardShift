import React, { useEffect, useState } from "react";
import "./ActivityTimeline.css";


function ActivityTimeline(){

    const [activity,setActivity] = useState([]);


    useEffect(()=>{

        loadActivity();

    },[]);



    async function loadActivity(){

        try{

            const res = await fetch(
                "http://127.0.0.1:5000/activity"
            );


            const data = await res.json();


            setActivity(data);


        }
        catch(error){

            console.log(error);

        }

    }



    return(

        <div className="activity-box">


            <h2>
                ⚰️ Recent Burial Activity
            </h2>



            <div className="timeline">


            {
                activity.map((item,index)=>(


                    <div
                        className="activity-card"
                        key={index}
                    >


                        <h3>
                            {item.title}
                        </h3>


                        <p>
                            {item.description}
                        </p>


                        <span>
                            Type: {item.type}
                        </span>


                    </div>


                ))
            }



            </div>



        </div>


    );

}


export default ActivityTimeline;