import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import StartScreen from '../assets/images/Start_Screen.jpg';
import BackScreen from '../assets/images/Game_Background.jpg';
import GameOver from '../assets/images/Game_Over.jpg';
import Poop from '../components/sections/poop';  // Import các component mới của bạn
import Splat from '../components/sections/splat';
import Raquet from '../components/sections/raquet';
// import * from '../components/sections/game';

const SplashScreen = ({ onStart }) => (
  <div id="splashScreen">
    <img
      src={StartScreen}
      alt="Splash Screen Picture"
      onMouseDown={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      draggable="false"
    />
    <div id="buttonAndInstrctions">
      <h1>Move The Mouse And Click To Splat, Protect The Poop From The Flies</h1>
      <button id="startButton" onClick={onStart}>Start Playing!</button>
    </div>
  </div>
);

const GameScreen = ({ onGameOver }) => (
  <div id="gameScreen">
    <div id="gameBox">
      <img
        src={BackScreen}
        alt="Game Background Picture"
        onMouseDown={(e) => e.preventDefault()}
      />
      <div id="gameScore">
        <h2 id="hiScore">Hi-Score: 0</h2>
        <h2 id="score">Score: 0</h2>
      </div>
    </div>
    <Poop />  {/* Sử dụng component Poop */}
    <Splat />  {/* Sử dụng component Splat */}
    <Raquet/>  {/* Sử dụng component Raquet */}
  </div>
);

const GameOverScreen = ({ onRestart }) => (
  <div id="gameOverScreen">
    <img
      src={GameOver}
      alt="Game Over Picture"
      onMouseDown={(e) => e.preventDefault()}
    />
    <div id="buttonAndFrase">
      <h1>Don’t Give Up!!! Save The Poop!!</h1>
      <button id="restartButton" onClick={onRestart}>Play Again!</button>
    </div>
  </div>
);

const DapRuoi = () => {
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const handleStart = () => {
    setGameStarted(true);
    document.documentElement.requestFullscreen();
    console.log('Game started is now:', true);
  };

  const handleRestart = () => {
    setGameStarted(false);
    setGameOver(false);
    console.log('Game Restarted');
  };

  // For simulating game over (for example)
  const simulateGameOver = () => {
    setGameStarted(false);
    setGameOver(true);
    console.log('Game Over');
  };

  return (
    <section className="centerFrame">
      {!gameStarted && !gameOver && <SplashScreen onStart={handleStart} />}
      {gameStarted && !gameOver && <GameScreen onGameOver={simulateGameOver} />}
      {gameOver && <GameOverScreen onRestart={handleRestart} />}
    </section>
  );
};

export default DapRuoi;
