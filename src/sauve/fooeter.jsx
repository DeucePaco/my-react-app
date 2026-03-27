import React from "react";

function fooeter(){
    return (
        <footer>
            <p>&copy; {new Date().getFullYear} Website Name</p>
        </footer>
    )
}

export default fooeter;
/*
function Alert() {

    const imageUrl = "./src/assets/MOI.jpg";

    const handleClick = (e) => e.target.style.display = "none";
    
    return (
        <div>
            <h1>Alert</h1>
            <img onClick={handleClick} src={imageUrl} alt="" />
        </div>
    );
}*/