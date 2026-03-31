import React, { useContext } from "react";
import { UserContext } from "./CompoosantA";



function ComposantD(){

    const user = useContext(UserContext);

    return(
        <div className="box">
            <h1>ComposantD</h1>
            <h2>{`Goodbye ${user}`}</h2>
            
        </div>
    )
}

export default ComposantD;