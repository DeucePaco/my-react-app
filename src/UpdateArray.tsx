/*import React, {useState} from "react";

function UpdateArray(){

    const [fruits, setFruits] = useState(["Banana", "Mango", "Orange"]);
    const [newFruit, setNewFruit] = useState("");

    function handleAddFruits(){
        const newFruit = document.getElementById("fruitInput").value;
        document.getElementById("fruitInput").value = "";
        setFruits(f => [...f, newFruit])
    }

    function handleRemoveFruits(){

    }

    return(
        <div>
            <h1>List of Fruits</h1>
            <ol>
                {fruits.map((fruits, index) => <li key={index}>{fruits} </li>)}
            </ol>
            <input 
                type="text" 
                id="fruitInput" 
                placeholder="Add fruit name"
            />
            <button onClick={handleAddFruits}>Add Fruits</button>
        </div>
    );
}

export default UpdateArray;
*/

import React, { useState } from "react";

function UpdateArray() {
  const [fruits, setFruits] = useState(["Banana", "Mango", "Orange"]);
  const [newFruit, setNewFruit] = useState(""); // état pour l'input

  function handleAddFruits() {
    if (!newFruit.trim()) return; // ne rien ajouter si vide

    // ajoute le nouveau fruit à la fin du tableau
    setFruits(prevFruits => [...prevFruits, newFruit.trim()]);
    setNewFruit(""); // vide l'input
  }

  function handleRemoveFruits(index){

    setFruits(fruits.filter((element, i) => i !==index));
  } 

  return (
    <div>
      <h1>List of Fruits</h1>

      <ol>
        {fruits.map((fruit, index) => (
            <li 
                key={index}
                onClick={() => handleRemoveFruits(index)}>
                    {fruit}
            </li>
        ))}
      </ol>

      <input
        type="text"
        placeholder="Add fruit name"
        value={newFruit}
        onChange={e => setNewFruit(e.target.value)} // met à jour l'état de l'input
      />
      <button onClick={handleAddFruits}>Add Fruit</button>
    </div>
  );
}

export default UpdateArray;