import React, { useEffect, useState } from "react";
import "./Burials.css";


function Burials(){

    const [burials,setBurials] = useState([]);

    const [form,setForm] = useState({

        deceased_name:"",
        age:"",
        gender:"",
        grave_location:"",
        burial_date:"",
        cause:"",
        status:"Completed"

    });



    const loadBurials = async()=>{

        const res = await fetch(
            "http://127.0.0.1:5000/burials"
        );

        const data = await res.json();

        setBurials(data);

    };



    useEffect(()=>{

        loadBurials();

    },[]);




    const addBurial = async()=>{


        await fetch(
            "http://127.0.0.1:5000/burials",
            {

                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify(form)

            }
        );


        setForm({

            deceased_name:"",
            age:"",
            gender:"",
            grave_location:"",
            burial_date:"",
            cause:"",
            status:"Completed"

        });


        loadBurials();

    };




    const deleteBurial = async(id)=>{


        await fetch(

            `http://127.0.0.1:5000/burials/${id}`,

            {
                method:"DELETE"
            }

        );


        loadBurials();

    };



return(

<div className="burials-container">


    <div className="burial-header">

        <h1>
            ⚰️ Burial Management
        </h1>

        <p>
            Manage deceased records and burial information
        </p>

    </div>




    <div className="burial-card">


        <input
        placeholder="Deceased Name"
        value={form.deceased_name}
        onChange={
            e=>setForm({
                ...form,
                deceased_name:e.target.value
            })
        }
        />


        <input
        placeholder="Age"
        value={form.age}
        onChange={
            e=>setForm({
                ...form,
                age:e.target.value
            })
        }
        />


        <select
        value={form.gender}
        onChange={
            e=>setForm({
                ...form,
                gender:e.target.value
            })
        }
        >

            <option>
                Gender
            </option>

            <option>
                Male
            </option>

            <option>
                Female
            </option>


        </select>



        <input
        placeholder="Grave Location"
        value={form.grave_location}
        onChange={
            e=>setForm({
                ...form,
                grave_location:e.target.value
            })
        }
        />



        <input
        type="date"
        value={form.burial_date}
        onChange={
            e=>setForm({
                ...form,
                burial_date:e.target.value
            })
        }
        />



        <input
        placeholder="Cause of Death"
        value={form.cause}
        onChange={
            e=>setForm({
                ...form,
                cause:e.target.value
            })
        }
        />



        <button onClick={addBurial}>
            + Add Burial
        </button>



    </div>





    <div className="table-card">


    <table>


    <thead>

    <tr>

        <th>Name</th>
        <th>Age</th>
        <th>Gender</th>
        <th>Location</th>
        <th>Date</th>
        <th>Cause</th>
        <th>Action</th>

    </tr>

    </thead>



    <tbody>


    {

    burials.map((item)=>(

    <tr key={item.id}>


        <td>{item.deceased_name}</td>

        <td>{item.age}</td>

        <td>{item.gender}</td>

        <td>{item.grave_location}</td>

        <td>{item.burial_date}</td>

        <td>{item.cause}</td>


        <td>

        <button
        className="delete-btn"
        onClick={()=>deleteBurial(item.id)}
        >

        Delete

        </button>


        </td>


    </tr>


    ))

    }



    </tbody>


    </table>


    </div>



</div>


);


}


export default Burials;