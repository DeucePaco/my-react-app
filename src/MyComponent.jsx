import React, {useState, useEffect} from "react";
import { use } from "react";


// use(() => {})            run après chaque re-render
// use(() => {},[])         run seulement quand le composant est monté
// use(() => {},[value])    run sur mount + when la valeur changéz, 

function MyComponent(){

    const [width, setWidth] = useState(window.innerWidth);
    const [height, setHeight] = useState(window.innerHeight);

    useEffect(() => {
        window.addEventListener("resize", handleResize);
        console.log("event listener available");

        return () => {
            window.removeEventListener("resize", handleResize);
            console.log("event listener removed")
        }
    })
    useEffect(() => {
        document.title = `size: ${width} x ${height}`
    })

    function handleResize(){
        setWidth(window.innerWidth)
        setHeight(window.innerHeight)
    }
    return(<>

        <p>Windows Width: {width} px</p>    
        <p>Windows Height: {height} px</p>
    </>)

}

export default MyComponent;



/*

    useEffect(() => {
        document.title = `Count: ${count} ${color}`;
    }, [count, color])

    function addCount(){
        setCount(c => c + 1)
    }

    function subCount(){
        setCount(c => c - 1)
    }
    function handleChangeColor(){
        setColor(c => c === "blue" ? "red" : "blue")
    }


    return(<>
        <p style={{color: color}}>Count {count} </p>
        <button onClick={addCount}> Add</button>
        <button onClick={subCount}> Retrait</button>
        <button onClick={handleChangeColor}> Changer color </button>
    </>)
*/