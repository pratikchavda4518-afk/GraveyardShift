import React, { useEffect, useState } from "react";
import "./Payments.css";


function Payments(){


const [payments,setPayments] = useState([]);

const [editId,setEditId] = useState(null);



const [form,setForm] = useState({

    name:"",
    amount:"",
    payment_date:"",
    status:"Paid"

});




useEffect(()=>{

    loadPayments();

},[]);





async function loadPayments(){


    const res = await fetch(
        "http://127.0.0.1:5000/payments"
    );


    const data = await res.json();


    setPayments(data);


}





async function savePayment(){


    if(editId){


        await fetch(

            `http://127.0.0.1:5000/payments/${editId}`,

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

            "http://127.0.0.1:5000/payments",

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

    loadPayments();


}






function editPayment(payment){


    setForm({

        name:payment.name,

        amount:payment.amount,

        payment_date:payment.payment_date,

        status:payment.status

    });


    setEditId(payment.id);


}






async function deletePayment(id){


    if(!window.confirm("Delete this payment?"))
        return;



    await fetch(

        `http://127.0.0.1:5000/payments/${id}`,

        {

            method:"DELETE"

        }

    );


    loadPayments();


}






function resetForm(){


    setForm({

        name:"",
        amount:"",
        payment_date:"",
        status:"Paid"

    });


    setEditId(null);


}







return(


<div className="payment-page">


<h1>
💰 Payment Management
</h1>




<div className="payment-form">



<input

placeholder="Customer Name"

value={form.name}

onChange={(e)=>

setForm({

...form,

name:e.target.value

})

}

/>




<input

placeholder="Amount"

value={form.amount}

onChange={(e)=>

setForm({

...form,

amount:e.target.value

})

}

/>




<input

type="date"

value={form.payment_date}

onChange={(e)=>

setForm({

...form,

payment_date:e.target.value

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
Paid
</option>


<option>
Pending
</option>


</select>




<button onClick={savePayment}>

{

editId
?
"Update Payment"
:
"Add Payment"

}

</button>




{
editId &&

<button onClick={resetForm}>
Cancel
</button>

}



</div>








<table>


<thead>

<tr>

<th>ID</th>

<th>Name</th>

<th>Amount</th>

<th>Date</th>

<th>Status</th>

<th>Action</th>


</tr>

</thead>




<tbody>


{

payments.map((p)=>(


<tr key={p.id}>


<td>
P-{p.id}
</td>


<td>
{p.name}
</td>


<td>
₹ {p.amount}
</td>


<td>
{p.payment_date}
</td>


<td>
{p.status}
</td>


<td>


<button

className="edit-btn"

onClick={()=>editPayment(p)}

>

Edit

</button>




<button

className="delete-btn"

onClick={()=>deletePayment(p.id)}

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


);


}


export default Payments;