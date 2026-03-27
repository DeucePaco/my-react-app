import React from "react";

function Dashboard(props) {
    return (
        props.isLoggedIn ? <h2>Welcome back</h2> : <h2>Please log in to continue</h2>
    );
}

export default Dashboard;