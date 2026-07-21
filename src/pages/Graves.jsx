import React, { useEffect, useState } from "react";
import "./Graves.css";

function Graves() {

axios.get("https://graveyardshift.onrender.com/graves")

const [graves,setGraves]=useState([]);

const [loading,setLoading]=useState(true);

const [search,setSearch]=useState("");

const [showForm,setShowForm]=useState(false);

const [editing,setEditing]=useState(false);

const [editId,setEditId]=useState(null);

const [form,setForm]=useState({

name:"",
age:"",
location:"",
status:"Available"

});


useEffect(()=>{

loadGraves();

},[]);



async function loadGraves(){

setLoading(true);

try{

const res=await fetch(API);

const data=await res.json();

setGraves(data);

}
catch(err){

console.log(err);

}

setLoading(false);

}



function clearForm(){

setForm({

name:"",
age:"",
location:"",
status:"Available"

});

setEditing(false);

setEditId(null);

setShowForm(false);

}
async function saveGrave(){

    if(form.name.trim()===""){
        alert("Please enter deceased name");
        return;
    }

    await fetch(API,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(form)
    });

    clearForm();

    loadGraves();
}



async function updateGrave(){

    if(form.name.trim()===""){
        alert("Please enter deceased name");
        return;
    }

    await fetch(`${API}/${editId}`,{
        method:"PUT",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(form)
    });

    clearForm();

    loadGraves();
}



async function deleteGrave(id){

    const ok=window.confirm("Delete this grave permanently?");

    if(!ok) return;

    await fetch(`${API}/${id}`,{
        method:"DELETE"
    });

    loadGraves();
}



function editGrave(grave){

    setForm({

        name:grave.name,
        age:grave.age,
        location:grave.location,
        status:grave.status

    });

    setEditId(grave.id);

    setEditing(true);

    setShowForm(true);

}



const filteredGraves=graves.filter((g)=>

(g.name || "").toLowerCase().includes(search.toLowerCase())

||

(g.location || "").toLowerCase().includes(search.toLowerCase())

);



const totalGraves=graves.length;

const occupiedGraves=graves.filter(

g=>g.status==="Occupied"

).length;

const availableGraves=graves.filter(

g=>g.status==="Available"

).length;
return (

<div className="graves-page">

<div className="graves-top">

<div>

<h1>🪦 Grave Management</h1>

<p>Manage all cemetery grave records</p>

</div>

<button
className="add-btn"
onClick={()=>setShowForm(true)}
>
+ Add Grave
</button>

</div>



<div className="stats-grid">

<div className="stat-card">

<h2>{totalGraves}</h2>

<span>Total Graves</span>

</div>



<div className="stat-card occupied-card">

<h2>{occupiedGraves}</h2>

<span>Occupied Graves</span>

</div>



<div className="stat-card available-card">

<h2>{availableGraves}</h2>

<span>Available Graves</span>

</div>

</div>



<div className="search-area">

<input

type="text"

placeholder="🔍 Search by name or location..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>

</div>



{

loading ?

<div className="loading">

Loading Graves...

</div>

:

<table className="grave-table">

<thead>

<tr>

<th>ID</th>

<th>Name</th>

<th>Age</th>

<th>Location</th>

<th>Status</th>

<th>Actions</th>

</tr>

</thead>

<tbody>

{

filteredGraves.map((grave)=>(

<tr key={grave.id}>

<td>G-{grave.id}</td>

<td>{grave.name}</td>

<td>{grave.age}</td>

<td>{grave.location}</td>

<td>

<span
className={
grave.status==="Occupied"
?
"occupied"
:
"available"
}
>

{grave.status}

</span>

</td>

<td>

<button

className="edit-btn"

onClick={()=>editGrave(grave)}

>

Edit

</button>

<button

className="delete-btn"

onClick={()=>deleteGrave(grave.id)}

>

Delete

</button>

</td>

</tr>

))

}

</tbody>

</table>

}
{

showForm &&

<div className="modal-overlay">

<div className="modal-box">

<h2>

{

editing

?

"✏ Edit Grave"

:

"➕ Add New Grave"

}

</h2>



<div className="form-group">

<label>Deceased Name</label>

<input

type="text"

placeholder="Enter deceased name"

value={form.name}

onChange={(e)=>

setForm({

...form,

name:e.target.value

})

}

/>

</div>



<div className="form-group">

<label>Age</label>

<input

type="number"

placeholder="Enter age"

value={form.age}

onChange={(e)=>

setForm({

...form,

age:e.target.value

})

}

/>

</div>



<div className="form-group">

<label>Grave Location</label>

<input

type="text"

placeholder="Example: Block A - Grave 12"

value={form.location}

onChange={(e)=>

setForm({

...form,

location:e.target.value

})

}

/>

</div>



<div className="form-group">

<label>Status</label>

<select

value={form.status}

onChange={(e)=>

setForm({

...form,

status:e.target.value

})

}

>

<option value="Available">

Available

</option>

<option value="Occupied">

Occupied

</option>

</select>

</div>



<div className="button-group">

<button

className="save-btn"

onClick={

editing

?

updateGrave

:

saveGrave

}

>

{

editing

?

"Update Grave"

:

"Save Grave"

}

</button>



<button

className="cancel-btn"

onClick={clearForm}

>

Cancel

</button>

</div>

</div>

</div>
}

</div>

);

}

export default Graves;
