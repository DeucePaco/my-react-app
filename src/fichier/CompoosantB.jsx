import React from "react";

import ComposantC from "./CompoosantC";
import UseRefComponent from "../UseRefComponent";
function ComposantB(){


    return(
        <div className="box">
            <h1>ComposantB</h1>
            <UseRefComponent />
            <ComposantC/>
        </div>
    )

}

export default ComposantB;