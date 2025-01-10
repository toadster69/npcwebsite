import React, { useEffect, useRef, useState } from 'react';
import RaquetIM from "../../assets/images/Raquet_1.png";

const Raquet = ({ gameObj }) => {
  const [x, setX] = useState(10);
  const [y, setY] = useState(10);
  const [hitAnimationFrame, setHitAnimationFrame] = useState(1);
  const [doHitAnimation, setDoHitAnimation] = useState(false);

  const raquetRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (event) => {
      if (raquetRef.current) {
        setX(event.clientX - raquetRef.current.clientWidth / 2);
        setY(event.clientY - raquetRef.current.clientHeight / 2);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (raquetRef.current) {
      raquetRef.current.style.width = '46px';
      raquetRef.current.style.height = '100px';
      raquetRef.current.style.position = 'absolute';
      raquetRef.current.style.top = `${y}px`;
      raquetRef.current.style.left = `${x}px`;
      raquetRef.current.style.zIndex = '99';
      raquetRef.current.setAttribute('draggable', 'false');
    }
  }, [x, y]);

  useEffect(() => {
    if (!gameObj || typeof gameObj.frames !== 'number') {
      console.warn("gameObj or gameObj.frames is not defined");
      return;
    }

    if (doHitAnimation) {
      const interval = setInterval(() => {
        if (gameObj.frames % 5 === 0) {
          setHitAnimationFrame(prevFrame => {
            const nextFrame = prevFrame === 3 ? 1 : prevFrame + 1;
            if (raquetRef.current) {
              console.log(`Updating src to ../../assets/images/Raquet_${nextFrame}.png`);
              raquetRef.current.src = `../../assets/images/Raquet_${nextFrame}.png`;
            }
            if (nextFrame === 1) {
              setDoHitAnimation(false);
            }
            return nextFrame;
          });
        }
      }, 1000 / 30);

      return () => clearInterval(interval);
    }
  }, [doHitAnimation, gameObj?.frames]);

  const raquetSplat = () => {
    if (gameObj && typeof gameObj.raquetTofliesCollision === 'function') {
      gameObj.raquetTofliesCollision();
      setDoHitAnimation(true);
    }
  };

  return (
    <img
      ref={raquetRef}
      src={RaquetIM}
      alt="Raquet"
      onClick={raquetSplat}
    />
  );
};

export default Raquet;
