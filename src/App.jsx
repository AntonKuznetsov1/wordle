import React, { useState, useEffect } from "react";
import "./styles.css";

const App = () => {
  const [word, setWord] = useState("");
  const [letters, setLetters] = useState([]);
  const [guess, setGuess] = useState("");
  const [lettersGuess, setLettersGuess] = useState([]);
  const [input, setInput] = useState("");
  const [tries, setTries] = useState(0);


  useEffect(() => {
    fetch("https://random-word-api.herokuapp.com/word?length=5")
      .then((response) => response.json())
      .then((data) => {
        setWord(data[0]);
      })
      .catch((error) => {
        console.error(error);
      });
    console.log(word);
  }, []);

  useEffect(() => {
    setLetters(word.split("", 5));
    console.log("letters: " + word.split("",5))
  },[word])

  useEffect(() => {
    console.log("Guess updated:", guess);
  }, [guess]);

  useEffect(() => {
    console.log("LettersGuess updated:", lettersGuess);
  }, [lettersGuess]);

  const handleSubmit = (e) => {
    if(tries < 6){
      e.preventDefault();
      const guessWord = input.toLowerCase();
      const guessLetters = guessWord.split("");


      setGuess(guessWord);
      setLettersGuess(guessLetters);

      for (let i = 0; i < 5; i++){

        let row = tries;
        let column = i;
        let cellId = row * 5 + column;
        let cell = document.getElementById(cellId);

        cell.textContent = guessLetters[i];

        if (guessLetters[i] === letters[i]){
          cell.style.backgroundColor = "#0a6413ff"

        } else if (letters.includes(guessLetters[i] )){
          cell.style.backgroundColor = "#e59500"
        } else {
          cell.style.backgroundColor = "#da1e37"
        }

      }

      if (guessWord === word){
        alert("Correct the word is " + word);
        setTries(5);
      }

      setTries(((prev) => prev+1));
      setInput("");

      if (tries === 5){
        alert("That was last try, your word was " + word);
      }
    } else {
      alert("Reached tries limit, your word was " + word);
    }
  }

  const handleChange = (e) => {
    setInput(e.target.value.toLowerCase());
  }

  return (
    <>
    <div className="container">
    <h1 className="title">Wordle</h1>
    <p className="description">Guess the word in 6 tries!</p>
    <div className="field">
      <div className="field opponent">
        {Array.from({ length: 30 }, (_, i) => {
          return (
            <div
              key={i}
              id={i}
              className="cell"
            >
            </div>
          );
      })}</div>
    </div>

    <div id="message"></div>
    </div>
    <form onSubmit={handleSubmit}>
      <input type="text" id="guessInput" maxLength="5" placeholder="Enter your guess"
        value={input}
        onChange={handleChange}
      />
    </form>
    </>
  );
};


export default App;