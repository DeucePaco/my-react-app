import React from "react";
import StudentCard from "./StudentCard";

function Studentlist() {

    const students = [
        { id: 1, name: "John", age: 20, major: "Computer Science", graduated: false },
        { id: 2, name: "Alice", age: 24, major: "Design", graduated: true },
        { id: 3, name: "Yves", age: 21, major: "Chief Of Enterprise", graduated: true }
      ];

    students.sort((a, b) => b.name.localeCompare(a))

    return (
        <div>
            <h2>StudentsCard</h2>
            <ul>
            {students.map((student) => (
                    <StudentCard 
                        key={student.id} 
                        name={student.name}  
                        age={student.age}  
                        major={student.major}  
                        graduated={student.graduated} 
                />
            ))}

            <h3>Un autre</h3>
            {students.map((student) =>
                <li key={student.id}>
                    Nom: {student.name}   
                    Age: {student.age}     
                    Major: {student.major} 
                    Status: {student.graduated ? "Graduated" : "Still studying"}
                </li>)}
                
            </ul>
           
        </div>
    );

}



export default Studentlist;