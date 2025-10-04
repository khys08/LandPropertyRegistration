import {useState} from "react";
import axios from "axios";

export default function SearchHistory(){

    const[landNumber,setLandNumber] = useState();
    const[propertyRecords,setPropertyRecords] = useState([]);

    function search(){
        axios.get(`http://localhost:8080/api/properties/searchEC?landNumber=${landNumber}`)
            .then((response)=> setPropertyRecords(response.data))
            .catch((error)=> console.error(error))
    }
    return(
        <>
            <h1>EC certificate</h1>

            <input type="text" onChange={(e)=>{
                setLandNumber(e.target.value)
            }}/>
            <button onClick={search}>search</button>

            <ul>
                {propertyRecords.map((property,index)=> <ul>
                    <li><strong>Owner Name:</strong> {property.ownerName}</li>
                    <li><strong>Location:</strong> {property.location}</li>
                    <li><strong>Land Number:</strong> {property.landNumber}</li>
                    <li><strong>Division Number:</strong> {property.divisionNumber}</li>
                    <li><strong>Area:</strong> {property.area}</li>
                </ul>)}
            </ul>
        </>
    )
}