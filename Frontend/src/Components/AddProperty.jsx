import {useState} from "react";
import axios from "axios";

export default function AddProperty(){

    const[ownersName,setOwnersName] = useState("");
    const[location,setLocation] = useState("");
    const[landNumber,setLandNumber] = useState("");
    const[divisionNumber,setDivisionNumber] = useState("");
    const[area,setArea] = useState();

    function Add(e){
        e.preventDefault(); // stop page reload

        const property = {
            ownerName: ownersName,
            location: location,
            landNumber: landNumber,
            divisionNumber: divisionNumber,
            area: area,
        };
        axios.post("http://localhost:8080/api/properties/add",property)
            .then((response)=>console.log("property Added",response.data))
            .catch((error)=>console.error(error));


    }
    return(
        <>
            <h1>Add your property</h1>
            <form>
                <fieldset>
                    <legend>Property Details</legend>
                    <label>Enter owners name:</label>
                    <input type="text" onChange={(e)=>setOwnersName(e.target.value)}/>
                    <br/><label>Enter location:</label>
                    <input type="text" onChange={(e)=>setLocation(e.target.value)}/>
                    <br/><label>Enter landNumber:</label>
                    <input type="text" onChange={(e)=>setLandNumber(e.target.value)}/>
                    <br/><label>Enter division number:</label>
                    <input type="text" onChange={(e)=>setDivisionNumber(e.target.value)}/>
                    <br/><label>Enter area:</label>
                    <input type="text" onChange={(e)=>setArea(e.target.value)}/>
<br/>
                    <button onClick={Add}>Add</button>
                </fieldset>
            </form>
        </>
    )
}