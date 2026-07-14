import React, { useState } from "react";
import "./CemeteryMap.css";


function CemeteryMap(){


  const [selected,setSelected] = useState(null);

  const [search,setSearch] = useState("");



  const graves = [

    {
      id:1,
      name:"John Anderson",
      age:72,
      date:"12 March 2025",
      status:"Occupied",
      location:"Block A"
    },

    {
      id:2,
      name:"",
      age:"",
      date:"",
      status:"Available",
      location:"Block A"
    },


    {
      id:3,
      name:"Robert Smith",
      age:65,
      date:"05 January 2024",
      status:"Occupied",
      location:"Block B"
    },


    {
      id:4,
      name:"",
      age:"",
      date:"",
      status:"Available",
      location:"Block B"
    },


    {
      id:5,
      name:"Michael Brown",
      age:80,
      date:"20 July 2023",
      status:"Occupied",
      location:"Block C"
    },


    {
      id:6,
      name:"",
      age:"",
      date:"",
      status:"Available",
      location:"Block C"
    }

  ];



  const filteredGraves = graves.filter((grave)=>


    grave.name
    .toLowerCase()
    .includes(search.toLowerCase())


    ||

    grave.id
    .toString()
    .includes(search)


  );




  return (

    <div className="cemetery-container">



      <h2>
        🗺 Cemetery Live Map
      </h2>




      <input

        className="grave-search"

        placeholder="Search Grave ID or Name..."

        value={search}

        onChange={(e)=>setSearch(e.target.value)}

      />






      <div className="grave-grid">


        {

          filteredGraves.map((grave)=>(


            <div

              key={grave.id}

              className={`grave ${
                grave.status === "Occupied"
                ?
                "occupied"
                :
                "available"
              }`}


              onClick={()=>setSelected(grave)}

            >


              ⚰️


              <span>

                G-{grave.id}

              </span>



            </div>


          ))


        }


      </div>





      {

        selected &&


        <div className="grave-popup">


          <button

          className="close-btn"

          onClick={()=>setSelected(null)}

          >

          ✕

          </button>



          <h3>

            ⚰ Grave Details

          </h3>



          <p>
            Grave ID:
            G-{selected.id}
          </p>


          <p>
            Location:
            {selected.location}
          </p>


          <p>
            Status:
            {selected.status}
          </p>



          {

            selected.status === "Occupied" &&

            <>

            <hr/>


            <h4>
              🕯 Deceased Information
            </h4>


            <p>
              Name:
              {selected.name}
            </p>


            <p>
              Age:
              {selected.age}
            </p>


            <p>
              Burial Date:
              {selected.date}
            </p>


            </>


          }



        </div>


      }



    </div>

  );

}


export default CemeteryMap;