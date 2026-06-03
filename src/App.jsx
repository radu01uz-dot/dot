import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [coins, setCoins] = useState(0);
  const [plusOnes, setPlusOnes] = useState([]);
  const [btn, setBtn] = useState(false);


  let increment = 4;
  if (coins < 10) {
    increment = 1;
  } else if (coins < 20) {
    increment = 2;
  }

  let hamsterImg = "1.png";
  if (coins >= 10 && coins < 20) {
    hamsterImg = "1.svg";
  } else if (coins >= 20) {
    hamsterImg = "3.png";
  }
  
  const tapHamster = () => {
    setCoins((prevCoins) => prevCoins + increment);

    const id = Date.now();
    setPlusOnes((prev) => [...prev, { id, text: `+${increment}` }]);

    setTimeout(() => {
      setPlusOnes((prev) => prev.filter((item) => item.id !== id));
    }, 1000);
  };

  return (
    <div className="container">
      <h1>
        <img src="2.svg" alt="coin" /> {coins}
      </h1>

      <div className="hamster-wrapper">
        {plusOnes.map((item) => (
          <span key={item.id} className="plus-one">
            {item.text}
          </span>
        ))}

        <img
          onClick={tapHamster}
          src={hamsterImg}
          alt="hamster"
          width="200"
          style={{ cursor: "pointer", userSelect: "none" }}
        />
      </div>
      <button onClick={() => setBtn(true)}>open</button>
      {btn && (
        <div className="boxModal">
          <div className="modal">
            <h1 onClick={() => setBtn(false)} className="h1">x</h1>
            <h1>hello</h1>
          </div>
        </div>
      )}
    </div>
    
  );
}