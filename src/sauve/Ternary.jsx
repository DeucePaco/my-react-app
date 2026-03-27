import React from "react";

function Ternary({name = "Paco", isLoggedIn = false}) {
    return (
        <div>
            {isLoggedIn ? 
            <h1>Welcome {name}</h1> : 
            <h1>Please log in to continue</h1>}
        </div>
    )
}






export default Ternary;
