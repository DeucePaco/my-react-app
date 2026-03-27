import React, { useState} from "react";

function Dashboards({ userName = "Paco", isLoggedIN = true, hasNotification = true }) {
    
    const [totalStudents] = useState(5);

    
    if (isLoggedIN) {
        return (
            
            <div>
                <h1>Welcome back, {userName || "Guest"} ! </h1>
                <p>Total students: {totalStudents} </p>
                {hasNotification && (
                    <p>You have new notifications.</p>
                )}
            </div>
        );
    } else {
        return (
            <div>
                <p>Total students: {totalStudents} </p>
                <h1>Please log in to see your courses</h1>
            </div>
            
        );
    }
     
    /*   
    return (
        <div>
            {!isLoggedIN ? (
                <div>
                    <h1>
                    W back, {userName || "Guest"} !
                </h1> 
                
            
                </div>
            )
                :
                <h1>
                    Please log in to see your courses
                </h1>
            };

                {hasNotification && (
                    <p>You have new notifications.</p>
                )}
        </div>
        
    );
    */
    
}

export default Dashboards;