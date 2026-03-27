import React from "react";
import Ternary from "./Ternary";

function Logical({ name = "", hasNotification = true }) {
    return (
        <div>
            <h1>
                Welcome back {name || "Guest"} , we are glad to have you here
            </h1>
            <Ternary />
            <div>
                <h1>
                    Notification : {hasNotification && <h6>You have a new notification</h6>}
                </h1>

            </div>
        </div>
    )
}





export default Logical;