import React, { useEffect, useState } from "react";
import "./Reports.css";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";


ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);



function Reports(){


    const [data,setData] = useState({

        total_graves:0,
        total_burials:0,
        visitors:0,
        staff:0,
        payments:0,
        available_graves:0

    });



    useEffect(()=>{

        loadReports();

    },[]);




    async function loadReports(){

        try{

            const res = await fetch(
                "http://127.0.0.1:5000/dashboard"
            );


            const result = await res.json();


            setData(result);


        }
        catch(error){

            console.log(error);

        }

    }



const chartData = {

    labels:[
        "Graves",
        "Burials",
        "Visitors",
        "Staff",
        "Payments"
    ],


    datasets:[

        {

            label:"Total Records",

            data:[

                data.total_graves,
                data.total_burials,
                data.visitors,
                data.staff,
                data.payments

            ],


            backgroundColor:[

                "#8b5cf6",
                "#ef4444",
                "#22c55e",
                "#3b82f6",
                "#f59e0b"

            ],


            borderColor:[

                "#a78bfa",
                "#f87171",
                "#4ade80",
                "#60a5fa",
                "#fbbf24"

            ],


            borderWidth:2,

            borderRadius:12

        }

    ]

};




    return(


        <div className="reports-page">


            <h1>
                📊 Graveyard Reports
            </h1>




            <div className="report-grid">


                <div className="report-card">

                    <h2>🪦 Graves</h2>

                    <p>
                        {data.total_graves}
                    </p>

                </div>




                <div className="report-card">

                    <h2>⚰️ Burials</h2>

                    <p>
                        {data.total_burials}
                    </p>

                </div>





                <div className="report-card">

                    <h2>👥 Visitors</h2>

                    <p>
                        {data.visitors}
                    </p>

                </div>





                <div className="report-card">

                    <h2>👨‍💼 Staff</h2>

                    <p>
                        {data.staff}
                    </p>

                </div>





                <div className="report-card">

                    <h2>💰 Payments</h2>

                    <p>
                        {data.payments}
                    </p>

                </div>





                <div className="report-card">

                    <h2>✅ Available</h2>

                    <p>
                        {data.available_graves}
                    </p>

                </div>



            </div>





            <div className="chart-box">


                <h2>
                    📈 Overall Statistics
                </h2>



                <Bar data={chartData}/>


            </div>




        </div>


    );


}


export default Reports;