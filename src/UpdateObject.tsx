import React, {useState} from "react";

function UpdateObject(){

    const [car, setCar] = useState({year: 2025, make: "Xiaomi", model: " SU7 Max "});
    function handleYearsChange(e){
        setCar(car => ({...car, year: e.target.value}))
    }
    function handleMakeChange(e){
        setCar(car => ({...car, make: e.target.value}))
    }
    function handleModelChange(e){
        setCar(car => ({...car, model: e.target.value}))
    }


    return(
        <div>
            <p>
                Your car details are: 
                    {car.year}  
                        {car.make} 
                            {car.model}
            </p>


            <input type="number" value={car.year} onChange={handleYearsChange}/>
            <input type="text" value={car.make} onChange={handleMakeChange}/>
            <input type="model" value={car.model} onChange={handleModelChange}/>
        </div>
    );
}

export default UpdateObject;