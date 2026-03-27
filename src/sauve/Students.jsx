import React from "react";
import PropTypes from "prop-types";

function Students(props){
    return (
        <div className="student"> 
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            <p>Major: {props.major}</p>
            <p>Graduated: {props.graduated ? "Yes" : "No"}</p>

        </div>
    )
}
Students.propTypes = {
    name: PropTypes.string,
    age: PropTypes.number,
    major: PropTypes.string,
    graduated: PropTypes.bool
}

Students.defaultProps = {
    name: "Anonymous",
    age: 0,
    major: "Undeclared",
    graduated: false
}


export default Students;