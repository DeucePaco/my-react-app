import React from "react";
import PropTypes from "prop-types";

function StudentCard({name, age, major, graduated}) {

    return (
        <div>
            <h1>
                Nom: {name}    <br />
                Age: {age}     <br />
                Major: {major} <br />
                Status: {graduated ? "Graduated" : "Still studying"} 
            </h1>
        </div>
        
    );

}

StudentCard.propTypes = {
    name: PropTypes.string,
    age: PropTypes.number,
    major: PropTypes.string,
    graduated: PropTypes.bool
};

StudentCard.defaultProps = {
    name: "Anonymous",
    age: 0,
    major: "Unknow",
    graduated: false
};

export default StudentCard;