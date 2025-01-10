import React, { useState, useEffect, useRef } from 'react';
import Fly from './fly'; // Giả sử bạn đã có component Fly
import Splat from './splat'; // Giả sử bạn đã có component Splat
import Raquet from './raquet'; // Giả sử bạn đã có component Raquet
import Poop from './poop'; // Giả sử bạn đã có component Poop

const Game = ({ gamePaused, restartGame }) => {
  const [flies, setFlies] = useState([]);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isGameOn, setIsGameOn] = useState(true);
  const [frames, setFrames] = useState(0);
  const [splatArray, setSplatArray] = useState([]);
  const [fliesSpawnRate, setFliesSpawnRate] = useState(120);
  const [fliesSpeedX, setFliesSpeedX] = useState(3);
  const [fliesSpeedY, setFliesSpeedY] = useState(2);

  const gameBoxRef = useRef(null);
  const raquetRef = useRef(null);
  const poopRef = useRef(null);

  const backgroundMusicRef = useRef(null);
  const smackSoundRef = useRef(null);
  const ouchSoundsRef = useRef([]);
  const uhOhSoundRef = useRef(null);

  useEffect(() => {
    const loadHiScore = () => {
      const storedHighScore = localStorage.getItem('highScore');
      if (storedHighScore) {
        setHighScore(parseInt(storedHighScore, 10));
      }
    };
    loadHiScore();
  }, []);

  useEffect(() => {
    if (!isGameOn || gamePaused) return;
    
    const gameLoop = () => {
      setFrames(prevFrames => {
        const newFrames = prevFrames + 1;
        difficulyController(newFrames);
        fliesSpawn(newFrames);
        handleCollisions();
        animateFlies();
        moveFlies();
        return newFrames;
      });
      requestAnimationFrame(gameLoop);
    };

    gameLoop();
    return () => {
      // Cleanup nếu cần thiết
    };
  }, [isGameOn, gamePaused, flies, splatArray]);

  const difficulyController = (frames) => {
    switch (frames) {
      case 300:
        setFliesSpeedX(4);
        setFliesSpeedY(3);
        setFliesSpawnRate(60);
        break;
      case 600:
        setFliesSpeedX(6);
        setFliesSpeedY(3);
        setFliesSpawnRate(120);
        break;
      case 840:
        setFliesSpeedX(2);
        setFliesSpeedY(2);
        setFliesSpawnRate(15);
        break;
      case 1200:
        setFliesSpeedX(4);
        setFliesSpeedY(3);
        setFliesSpawnRate(60);
        break;
      case 1500:
        setFliesSpeedX(6);
        setFliesSpeedY(3);
        setFliesSpawnRate(60);
        break;
      case 1800:
        setFliesSpeedX(3);
        setFliesSpeedY(3);
        setFliesSpawnRate(20);
        break;
      case 2100:
        setFliesSpeedX(10);
        setFliesSpeedY(6);
        setFliesSpawnRate(120);
        break;
      case 2400:
        setFliesSpeedX(15);
        setFliesSpeedY(7);
        setFliesSpawnRate(90);
        break;
      case 2700:
        setFliesSpeedX(4);
        setFliesSpeedY(4);
        setFliesSpawnRate(20);
        break;
      case 3000:
        setFliesSpeedX(6);
        setFliesSpeedY(3);
        setFliesSpawnRate(60);
        break;
      default:
        if (frames > 3000 && frames % 300 === 0) {
          const randomDificulty = Math.floor(Math.random() * 4);

          if (randomDificulty === 0) {
            setFliesSpeedX(prev => prev + 1);
          } else if (randomDificulty === 1) {
            setFliesSpeedY(prev => prev + 1);
          } else if (randomDificulty === 2) {
            setFliesSpawnRate(prev => Math.max(prev - 10, 10));
          }
        }
        break;
    }
  };

  const fliesSpawn = (frames) => {
    if (frames % fliesSpawnRate === 0) {
      const randomWallUpRightDownLeft = Math.floor(Math.random() * 4);
      const randomWidth = Math.floor(Math.random() * gameBoxRef.current.offsetWidth);
      const randomHeight = Math.floor(Math.random() * gameBoxRef.current.offsetHeight);

      const newFly = {
        id: Math.random(), // Unique identifier for each fly
        x: randomWidth,
        y: randomHeight,
        speedX: fliesSpeedX,
        speedY: fliesSpeedY,
        wall: randomWallUpRightDownLeft
      };

      setFlies(prevFlies => [...prevFlies, newFly]);
    }
  };

  const handleCollisions = () => {
    const raquet = raquetRef.current;
    const poop = poopRef.current;

    // Collision with raquet
    setFlies(prevFlies => {
      return prevFlies.filter(fly => {
        const isCollision = raquet.x < fly.x + fly.width &&
                            raquet.x + raquet.width > fly.x &&
                            raquet.y < fly.y + fly.height &&
                            raquet.y + raquet.height > fly.y;

        if (isCollision) {
          setScore(prevScore => prevScore + 1);
          setSplatArray(prevSplatArray => [...prevSplatArray, { x: fly.x, y: fly.y }]);
          // Play smack sound
          if (smackSoundRef.current) smackSoundRef.current.play();
          return false; // Remove fly from array
        }
        return true; // Keep fly in array
      });
    });

    // Collision with poop
    setFlies(prevFlies => {
      const isGameOver = prevFlies.some(fly => {
        return poop.x < fly.x + fly.width &&
               poop.x + poop.width > fly.x &&
               poop.y < fly.y + fly.height &&
               poop.y + poop.height > fly.y;
      });

      if (isGameOver) {
        gameOver();
      }

      return prevFlies;
    });
  };

  const animateFlies = () => {
    // Animation logic for flies
  };

  const moveFlies = () => {
    setFlies(prevFlies => {
      return prevFlies.map(fly => {
        return {
          ...fly,
          x: fly.x + fly.speedX,
          y: fly.y + fly.speedY
        };
      });
    });
  };

  const gameOver = () => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('highScore', score);
    }
    setIsGameOn(false);
    if (backgroundMusicRef.current) backgroundMusicRef.current.pause();
    // Show game over screen (if needed)
  };

  return (
    <div id="gameBox" ref={gameBoxRef}>
      <div id="gameScore">
        <h2 id="hiScore">Hi-Score: {highScore}</h2>
        <h2 id="score">Score: {score}</h2>
      </div>
      {flies.map((fly) => (
        <Fly key={fly.id} {...fly} />
      ))}
      {splatArray.map((splat, index) => (
        <Splat key={index} x={splat.x} y={splat.y} />
      ))}
      <Raquet ref={raquetRef} />
      <Poop ref={poopRef} />
      <audio ref={backgroundMusicRef} src="./sounds/background-music.mp3" loop />
      <audio ref={smackSoundRef} src="./sounds/smack-sound.mp3" />
      <audio ref={uhOhSoundRef} src="./sounds/uh-oh.mp3" />
      {ouchSoundsRef.current.map((sound, index) => (
        <audio key={index} ref={(el) => ouchSoundsRef.current[index] = el} src={`./sounds/ouch${index + 1}.mp3`} />
      ))}
    </div>
  );
};

export default Game;
