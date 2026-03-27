import React, { useState } from "react";

function Alert() {
  // état du compteur (valeur actuelle et fonction de mise à jour)
  const [count, setCount] = useState(0);

  // utilise la "functional update" pour faire +3 de façon sûre
  const increment = () => {
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
  };

  // même principe que increment, mais pour -3
  const decrement = () => {
    setCount(prev => prev - 1);
    setCount(prev => prev - 1);
    setCount(prev => prev - 1);
  };

  // remet le compteur directement à 0
  const reset = () => {
    setCount(prev => prev = 0);
  };

  return (
    <div className="counter-container">
      {/* affiche la valeur actuelle du compteur */}
      <h2 className="display">Count : {count}</h2>

      {/* chaque bouton appelle une fonction de mise à jour */}
      <button className="counter-button" onClick={increment}>
        Increment (+3)
      </button>
      <button className="counter-button" onClick={decrement}>
        Decrement (-3)
      </button>
      <button className="counter-button" onClick={reset}>
        Reset
      </button>
    </div>
  );
}

export default Alert;
