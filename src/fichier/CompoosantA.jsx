import React, {createContext, useState} from "react";
import ComposantB from "./CompoosantB";

export const UserContext = createContext();

function ComposantA(){

    const [user, setUser] = useState("Paco Rabanne");

    return(
        <div className="box">
            <h1>ComposantA</h1>
            <h2>{`Welcomome ${user} `}</h2>
            <UserContext.Provider value={user}>
                <ComposantB />
            </UserContext.Provider>

        </div>
    )

}

export default ComposantA;