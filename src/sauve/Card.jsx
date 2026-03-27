import React from "react";
import person from "../assets/MOI.jpg";

function Card() {

    return (
        <div className="card">
            <img className="card-img" src={person} alt="Audi_A8"  ></img>
            <h2 className="card-title">
                PacoLamour
            </h2>
            <p className="card-text">
                Expert CyberSecurity
            </p>
        </div>
    );
}
export default Card;