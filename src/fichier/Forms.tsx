import React, { useState } from "react";

function Forms() {
  const [nameValue, setNameValue] = useState("");
  const [mailValue, setMailValue] = useState("");
  const [ageValue, setAgeValue] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNameValue(e.target.value);
  };

  const handleMailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMailValue(e.target.value);
  };

  const handleAgeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAgeValue(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!nameValue || !mailValue || !ageValue) {
      setIsError(true);
      setMessage("Tous les champs sont obligatoires");
    } else {
      setIsError(false);
      setMessage(`Inscription réussie pour ${nameValue}`);
    }
  };

  return (
    <div>
      <h1>Formulaire d'inscription</h1>
      <form onSubmit={handleSubmit}>
        {message && (
          <p style={{ color: isError ? "red" : "green" }}>
            {message}
          </p>
        )}

        <label htmlFor="name">Name:</label>
        <input
          id="name"
          type="text"
          value={nameValue}
          onChange={handleNameChange}
        />
        <p>Your name is: {nameValue}</p>

        <label htmlFor="email">Email:</label>
        <input
          id="email"
          type="email"
          value={mailValue}
          onChange={handleMailChange}
        />
        <p>Your email is: {mailValue}</p>

        <label htmlFor="age">Age:</label>
        <input
          id="age"
          type="number"
          value={ageValue}
          onChange={handleAgeChange}
        />
        <p>Your age is: {ageValue} ans</p>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Forms;


