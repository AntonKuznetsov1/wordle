import React from 'react';
import {useState} from "react"
import "./styles.css";

const App = () => {

  useEffect(() => {
    fetch("https://random-word-api.herokuapp.com/word?length=5")
      .then((response) => response.json())
      .then((data) => {
        setWord(data[0]);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (
    <div>
        
      <h1>Random 5-letter word: {word}</h1>
    </div>
  );


}

export default App;