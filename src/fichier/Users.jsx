import React from "react";

import Fruits from "./Fruits";

function Users() {

    const users = [
                {id: 1, firstname: "John", lastname: "Jane", age: 20},
                {id: 2, firstname: "Bob", lastname: "Doe", age: 25},
                {id: 3, firstname: "Alice", lastname: "Smith", age: 30}
            ];


    users.sort((a,b) => a.lastname.localeCompare(b.firstname));
    users.sort((a,b) => a.age - b.age);

    return (
        <div>
            <h1>Users List</h1>
            <ol>
                
                {users.map((user) => (
                    <li key={user.id}>Nom: {user.lastname} Prénom: {user.firstname} Age: {user.age} </li>
                    
                ))}
                <Fruits />
            </ol>
        </div>
    );
}

export default Users;