import React from "react";


function FruitsList({ fruits = ["Apple", "Orange", "Kiwi", "Mango"]}) {

    fruits.sort((a,b) => a.localeCompare(b))

    return (
        <div>
            <h2>Fruitliste</h2>
            <ol>
                {fruits.map((fruits, index) =>
                    <li key={index}>{fruits}</li>)}
            </ol>
        </div>
    );
}

export default FruitsList;