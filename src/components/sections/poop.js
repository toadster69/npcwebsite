import React, { useState, useEffect, useRef } from 'react';
import poop1 from "../../assets/images/Poop_1.png";
import poop2 from "../../assets/images/Poop_2.png";

const Poop = () => {
  const [y, setY] = useState(window.innerHeight - 40);
  const [animationFrame, setAnimationFrame] = useState(1);
  const poopRef = useRef(null);
  const poopSpeed = 5;
  const poopAnimationFps = 5;

  useEffect(() => {
    let lastTime = 0;
    const frameInterval = 1000 / poopAnimationFps;

    const updatePosition = () => {
      setY(prevY => {
        const newY = prevY + poopSpeed;
        return newY > window.innerHeight ? -40 : newY;
      });
    };

    const animatePoop = (timestamp) => {
      if (timestamp - lastTime >= frameInterval) {
        setAnimationFrame(prevFrame => (prevFrame === 1 ? 2 : 1));
        lastTime = timestamp;
      }
    };

    const animationFrameId = requestAnimationFrame(function animate(timestamp) {
      animatePoop(timestamp);
      if (poopRef.current) {
        poopRef.current.src = animationFrame === 1 ? poop1 : poop2;
      }
      requestAnimationFrame(animate);
    });

    const positionInterval = setInterval(updatePosition, 1000 / 60);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearInterval(positionInterval);
    };
  }, [animationFrame]);

  return (
    <img
      ref={poopRef}
      src={poop1}
      alt="Poop"
      style={{
        position: 'absolute',
        width: '40px',
        height: '40px',
        top: `${y}px`,
        left: `${window.innerWidth / 2 - 20}px`,
        pointerEvents: 'none'
      }}
    />
  );
};

export default Poop;
