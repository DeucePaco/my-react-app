import React, {useState, useEffect, useRef} from "react";


function UseRefComponent(){

    const [number, setNumber] = useState("Paco");
    const ref = useRef(0);
    const inputRef = useRef(null);

    useEffect(() =>{
        console.log("Component re-rendered");
        console.log(ref)
    });

    function incrementState(){
        setNumber(n => n + 1)
    }

    function incrementRefOnly(){
        inputRef.current.focus();
        inputRef.current.style.backgroundColor = "red"
        ref.current++;
        console.log("ref.current =", ref.current);
    }

    return(
        <div>
            <button onClick={incrementState}>
                Increment State (re-render)
            </button>
            <button onClick={incrementRefOnly}>
                Increment Ref (no re-render)
            </button> <br />
            <input ref={inputRef} /> 
            {/*type="button" value={number} placeholder="Afficher ici..."*/} 
            <h1>State count: {number}</h1>
            <h1>Ref count (updates after a re-render): {ref.current}</h1>
        </div>
    );
}

export default UseRefComponent;