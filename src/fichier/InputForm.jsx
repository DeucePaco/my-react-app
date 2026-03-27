import React, { useState } from "react";

function InputForm() {
    const [inputValue, setInputValue] = useState("");

    const handleInputChange = (e) => {
        setInputValue(e.target.value);
    }

    const nameLength = inputValue.length; // longueur du nom

    const hasName = nameLength > 0; // booléen : vrai si au moins 1 caractère

    return (
        <div>
            <h2>Enter your name: 
                <input type="text" value={inputValue} 
                onChange={handleInputChange} 
                placeholder="Enter your name" 
                />
            </h2>
            
            {!hasName ? (
                <p style={{ color: "red" }}>Veuillez entrer votre nom</p>
            ) : (
                <>
                <p>Your name is: {inputValue}</p>
                <p>Length: {nameLength} characters</p>
                </>
            )}
        </div>
    );
}

export default InputForm;