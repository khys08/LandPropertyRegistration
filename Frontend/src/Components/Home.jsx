import Card from "./Card.jsx";
function Home(){
    return(
        <>
            <h1>Welcome to alpha government property manangement system</h1>

            <br/>

            <Card name="PropertyDetails"
                  description="Find your property with the landNumber"
                  link = "/search"
            />
            <Card name="PropertyHistory" description="Check the lands history"
            link = "/searchEC"
            />
            <Card name="AddProperty" description="Add new property"
                  link = "/add"/>

        </>
    )
}

export default Home;