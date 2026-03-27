import React, {useState} from "react";

function ColorPicker(){

    const [color, setColor] = useState("#000000");

    function handleColor(e){setColor(e.target.value)}

    return(

        <div>
            <h1>Color Picker </h1>
            <p style={{ background: color}}>Color code {color}</p>

            <div>
                <label>Select a Color</label>
                <input 
                    type="color"   
                    value={color} 
                    onChange={handleColor} 
            />
            </div>
            

        </div>

    );
}

export default ColorPicker;