import {useEffect, useState} from "react";
import axios from "axios"

export default function SearchDocument(){

    const[landNumber,setLandNumber] = useState("");

    const[property,setProperty] = useState([]);

    function search(){
            axios.get(`http://localhost:8080/api/properties/search?landNumber=${landNumber}`)
                .then((response)=>setProperty(response.data))
                .catch((error)=>{
                    console.error(error);
                })
    }

    return(
        <>
            <center>
                <h1>Find the property from our secure databse</h1>
            </center>

            <label>Enter your landNumber</label>
            <input type="text" onChange={(e)=>{
                setLandNumber(e.target.value)
            }}/>
            <button onClick={search}>search</button>

            {property ? (
                <ul>
                    <li><strong>Owner Name:</strong> {property.ownerName}</li>
                    <li><strong>Location:</strong> {property.location}</li>
                    <li><strong>Land Number:</strong> {property.landNumber}</li>
                    <li><strong>Division Number:</strong> {property.divisionNumber}</li>
                    <li><strong>Area:</strong> {property.area}</li>
                </ul>
            ) : (
                <p>No property found.</p>
            )}

        </>
    )
}