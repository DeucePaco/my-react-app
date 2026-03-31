import React, {useContext} from "react";
import { UserContext } from "./CompoosantA";
import ComposantD from "./CompoosantD";


function ComposantC(){

    const user = useContext(UserContext)
    return(
        <div className="box">
            <h1>CompoosantC</h1>
            <h2>{`Already exist ${user}`}</h2>
            <ComposantD/>
        </div>
    )

}

export default ComposantC;