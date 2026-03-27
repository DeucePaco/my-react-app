import React from "react";

function Fruits({
                fruits = ["Apple", "Orange", "Strawberry", 'Kiwi', 'Mango']}) {

    fruits.sort((a,b) => b.localeCompare(a));
    
    return (
        <div>
            <h1>Fruits List</h1>
            <ol>
                {fruits.map((fruit, index) => (
                    <li key={index}>{fruit}</li>
                ))}
            </ol>
        </div>
    );
}






export default Fruits;