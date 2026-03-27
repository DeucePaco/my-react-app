import React, {useState} from "react";


function ArrayObject() {

    const [cars, setCars] = useState([]);
    const [carYear, setCarYear] = useState(new Date().getFullYear());
    const [carMake, setCarMake] = useState("");
    const [carModel, setCarModel] = useState("");

    function handleAddCar(){
        const newCar = {year: carYear, make: carMake, model: carModel}

        setCars(prevCars => [...prevCars, newCar]);
        setCarMake("");
        setCarModel("");
    }

    function handleRemoveCar(index){
        setCars(cars.filter((element, i) => i !==index));
    }
    function handleYearChange(event){
        setCarYear(event.target.value);
    }
    function handleCarMake(event){
        setCarMake(event.target.value);
    }
    function handleCarModel(event){
        setCarModel(event.target.value);
    }


    return (
        <div>
            <h1>List of Cars</h1>

            <ul>
                {cars.map((car, index) => 
                    <li key={index} onClick={ () => handleRemoveCar(index)}>
                        {car.year} {car.make} {car.model}

                    </li>)}
            
            </ul>
            <label htmlFor=""> Year: 
                <input type="number" value={carYear} onChange={handleYearChange} />
            </label> <br />
            

            <label htmlFor="">Make: 
                <input type="text" value={carMake} onChange={handleCarMake} placeholder="Car Make"/>
            </label> 
            <br />

            <label htmlFor="">Model: 
                <input type="text" value={carModel} onChange={handleCarModel} placeholder="Car Model"/>
            </label>
            
            <button style={{background: "black", 
                            color: "white",     
                            margin: "1px"}}     
                            onClick={handleAddCar}> Add Car
            </button>
           
            
        </div>

        
    )

}

export default ArrayObject;