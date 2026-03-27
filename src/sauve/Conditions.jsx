import React from "react";

function Conditions({name = "Guest", isLoggedIn = false}) {

    if (!isLoggedIn) {
        return <h1 className="log" >Welcome {name} to our website</h1>
    }
    else {
        return <h1 className="log" >Please log in to continue</h1>
    }
}



export default Conditions;
