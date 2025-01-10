import React, { useState } from 'react';
import Game from './game';

const Main = () => {
  const [isGameStarted, setIsGameStarted] = useState(false);
  const [gamePaused, setGamePaused] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const startGame = () => {
    setIsGameStarted(true);
    document.documentElement.requestFullscreen();
    setFullscreen(true);
  };

  const restartGame = () => {
    setIsGameStarted(false);
    setFullscreen(false);
  };

  const togglePause = () => {
    setGamePaused(prev => !prev);
  };

  React.useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'm' || event.key === 'M') {
        // Handle mute
        // Here you could manage volume or mute/unmute functionality if needed
      } else if (event.key === 'p' || event.key === 'P') {
        togglePause();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div>
      {!isGameStarted ? (
        <div id="splashScreen">
          <button id="startButton" onClick={startGame}>Start</button>
        </div>
      ) : (
        <Game
          gamePaused={gamePaused}
          restartGame={restartGame}
          fullscreen={fullscreen}
        />
      )}
      {isGameStarted && !fullscreen && (
        <button id="restartButton" onClick={restartGame}>Restart</button>
      )}
    </div>
  );
};

export default Main;
