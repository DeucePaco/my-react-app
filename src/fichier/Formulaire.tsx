import React, { useState } from "react";

function Formulaire() {

    const [email, setEmail] = useState("");
    const [quantity, setQuantity] = useState(0);
    const [comment, setComment] = useState("");
    const [shipping, setShipping] = useState("");
    const [payment, setPayment] = useState("");

    function handleEmail(e){setEmail(e.target.value)}
    function handleQuantity(e){setQuantity(e.target.value)}
    function handleComment(e){setComment(e.target.value)}
    function handleShipping(e){setShipping(e.target.value)}
    function handlePayments(e){setPayment(e.target.value)}



    return (

        <div>
            <label htmlFor="email"> Email: </label>
            <input 
            type="text" 
            value={email}
            onChange={handleEmail}
            placeholder="example@domain.com"/>
            <p>your email is: {email} </p>

            <input 
            type="number" 
            value={quantity}
            onChange={handleQuantity}
            />
            <p>Your numbers: {quantity} </p>

            <textarea
            value={comment}
            onChange={handleComment}
            placeholder="leave a comment"
            />
            <p>Your comment: {comment} </p>


            <select value={payment} onChange={handlePayments}>
                <option value="">Select an Option</option>
                <option value="visa">Visa</option>
                <option value="masterCard">MasterCard</option>
                <option value="paypal">Paypal</option>
                <option value="djamo">Djamo</option>
            </select>
            <p>Your choice is: {payment} </p>
            <br />

            <label>
                <input type="radio" value="Pick Up"
                    checked={shipping === 'Pick Up'} 
                    onChange={handleShipping}/>Pick Up
            </label>
            <br />

            <label>
                <input type="radio" value="Delivery"
                    checked={shipping === 'Delivery'} 
                    onChange={handleShipping}/>Delivery
            </label>

            <p>
                Shipping: {shipping}
            </p>
        </div>
    );



}

export default Formulaire;