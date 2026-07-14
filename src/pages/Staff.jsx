import React, { useEffect, useState } from "react";
import "./Staff.css";


function Staff(){

    const [staff,setStaff] = useState([]);

    const [form,setForm] = useState({
        name:"",
        role:"",
        phone:"",
        salary:"",
        status:"Active"
    });


    const [editId,setEditId] = useState(null);



    useEffect(()=>{

        loadStaff();

    },[]);



    async function loadStaff(){

        try{

            const res = await fetch(
                "http://127.0.0.1:5000/staff"
            );

            const data = await res.json();

            setStaff(data);

        }
        catch(error){

            console.log(error);

        }

    }





    async function saveStaff(){


        if(editId){

            await fetch(
                `http://127.0.0.1:5000/staff/${editId}`,
                {
                    method:"PUT",

                    headers:{
                        "Content-Type":"application/json"
                    },

                    body:JSON.stringify(form)
                }
            );


        }
        else{


            await fetch(
                "http://127.0.0.1:5000/staff",
                {

                    method:"POST",

                    headers:{
                        "Content-Type":"application/json"
                    },

                    body:JSON.stringify(form)

                }
            );


        }


        resetForm();

        loadStaff();

    }





    async function deleteStaff(id){


        if(!window.confirm("Delete this staff member?"))
            return;


        await fetch(

            `http://127.0.0.1:5000/staff/${id}`,

            {
                method:"DELETE"
            }

        );


        loadStaff();


    }






    function editStaff(member){


        setForm({

            name:member.name,

            role:member.role,

            phone:member.phone,

            salary:member.salary,

            status:member.status

        });


        setEditId(member.id);


    }






    function resetForm(){

        setForm({

            name:"",
            role:"",
            phone:"",
            salary:"",
            status:"Active"

        });


        setEditId(null);

    }







return(

<div className="staff-page">


<h1>
👨‍💼 Staff Management
</h1>



<div className="staff-form">


<input
placeholder="Staff Name"
value={form.name}

onChange={(e)=>
setForm({
...form,
name:e.target.value
})
}

/>



<input
placeholder="Role"
value={form.role}

onChange={(e)=>
setForm({
...form,
role:e.target.value
})
}

/>



<input
placeholder="Phone"
value={form.phone}

onChange={(e)=>
setForm({
...form,
phone:e.target.value
})
}

/>



<input
placeholder="Salary"
value={form.salary}

onChange={(e)=>
setForm({
...form,
salary:e.target.value
})
}

/>




<select

value={form.status}

onChange={(e)=>
setForm({
...form,
status:e.target.value
})
}

>


<option>
Active
</option>


<option>
Inactive
</option>


</select>





<button onClick={saveStaff}>

{
editId
?
"Update Staff"
:
"Add Staff"
}

</button>



{
editId &&

<button onClick={resetForm}>
Cancel
</button>

}



</div>







<div className="staff-table">


<table>


<thead>

<tr>

<th>ID</th>
<th>Name</th>
<th>Role</th>
<th>Phone</th>
<th>Salary</th>
<th>Status</th>
<th>Action</th>

</tr>

</thead>



<tbody>


{

staff.map((member)=>(


<tr key={member.id}>


<td>
S-{member.id}
</td>


<td>
{member.name}
</td>


<td>
{member.role}
</td>


<td>
{member.phone}
</td>


<td>
₹ {member.salary}
</td>


<td>
{member.status}
</td>



<td>


<button

className="edit-btn"

onClick={()=>editStaff(member)}

>
Edit
</button>



<button

className="delete-btn"

onClick={()=>deleteStaff(member.id)}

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


export default Staff;