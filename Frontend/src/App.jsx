import {useState} from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Components/Home.jsx";
import SearchDocument from "./Components/SearchDocument.jsx";
import SearchHistory from "./Components/SearchHistory.jsx";
import AddProperty from "./Components/AddProperty.jsx";
function App(){
    return(
        <BrowserRouter>
            {/*<nav>*/}
            {/*    <Link to="/">Home</Link>*/}
            {/*    <Link to="/search">SearchDocument</Link>*/}
            {/*    <Link to="/searchEC">SearchEC</Link>*/}

            {/*</nav>*/}
            <Routes>
                <Route path="/" element = {<Home/>}/>
                <Route path="/add" element = {<AddProperty/>}/>
                <Route path="/search" element = {<SearchDocument/>}/>
                <Route path="/searchEC" element={<SearchHistory/>}/>
            </Routes>
        </BrowserRouter>
    );
}

export default App;