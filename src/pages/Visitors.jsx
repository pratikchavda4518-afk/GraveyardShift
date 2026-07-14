import React, { useEffect, useState } from "react";
import "./Visitors.css";


function Visitors(){

    const [visitors,setVisitors] = useState([]);


    const [form,setForm] = useState({

        name:"",
        phone:"",
        purpose:"",
        visit_date:""

    });



    const loadVisitors = async()=>{

        const res = await fetch(
            "http://127.0.0.1:5000/visitors"
        );

        const data = await res.json();

        setVisitors(data);

    };



    useEffect(()=>{

        loadVisitors();

    },[]);





    const addVisitor = async()=>{


        await fetch(

            "http://127.0.0.1:5000/visitors",

            {

                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify(form)

            }

        );


        setForm({

            name:"",
            phone:"",
            purpose:"",
            visit_date:""

        });


        loadVisitors();


    };





    const deleteVisitor = async(id)=>{


        await fetch(

            `http://127.0.0.1:5000/visitors/${id}`,

            {
                method:"DELETE"
            }

        );


        loadVisitors();

    };





return(

<div className="visitors-container">


<div className="visitor-header">

<h1>
👥 Visitor Management
</h1>

<p>
Track cemetery visitors and visit records
</p>

</div>





<div className="visitor-card">


<input

placeholder="Visitor Name"

value={form.name}

onChange={
e=>setForm({
...form,
name:e.target.value
})
}

/>



<input

placeholder="Phone Number"

value={form.phone}

onChange={
e=>setForm({
...form,
phone:e.target.value
})
}

/>




<input

placeholder="Purpose"

value={form.purpose}

onChange={
e=>setForm({
...form,
purpose:e.target.value
})
}

/>




<input

type="date"

value={form.visit_date}

onChange={
e=>setForm({
...form,
visit_date:e.target.value
})
}

/>




<button onClick={addVisitor}>

+ Add Visitor

</button>



</div>







<div className="visitor-table">


<table>


<thead>

<tr>

<th>Name</th>
<th>Phone</th>
<th>Purpose</th>
<th>Date</th>
<th>Action</th>

</tr>

</thead>



<tbody>


{

visitors.map((v)=>(


<tr key={v.id}>


<td>{v.name}</td>

<td>{v.phone}</td>

<td>{v.purpose}</td>

<td>{v.visit_date}</td>


<td>

<button

className="delete-btn"

onClick={()=>deleteVisitor(v.id)}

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


export default Visitors;