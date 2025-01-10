import React, { useEffect, useRef, useState } from 'react';
import fly1 from "../../assets/images/Fly_1.png";
import fly2 from "../../assets/images/Fly_2.png";

const Fly = ({ 
  wallUpRightDownLeft, 
  positionWidth, 
  positionHeight, 
  movementSpeedX, 
  movementSpeedY, 
  poopX, 
  poopY 
}) => {
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [active, setActive] = useState(true);
  const [animationFrame, setAnimationFrame] = useState(1);
  const nodeRef = useRef(null);

  useEffect(() => {
    // Initialize position
    const initializePosition = () => {
      if (wallUpRightDownLeft === 0) {
        setX(positionWidth);
        setY(10);
      } else if (wallUpRightDownLeft === 1) {
        setX(1200);
        setY(positionHeight);
      } else if (wallUpRightDownLeft === 2) {
        setX(positionWidth);
        setY(680);
      } else if (wallUpRightDownLeft === 3) {
        setX(10);
        setY(positionHeight);
      }
    };

    initializePosition();
  }, [wallUpRightDownLeft, positionWidth, positionHeight]);

  useEffect(() => {
    if (nodeRef.current) {
      nodeRef.current.style.left = `${x}px`;
      nodeRef.current.style.top = `${y}px`;
    }
  }, [x, y]);

  const move = () => {
    const moveAlgoX = () => {
      const flyRandomMovement = Math.floor(Math.random() * movementSpeedX);
      if (poopX + 20 >= x) {
        setX(prevX => prevX + flyRandomMovement);
      } else {
        setX(prevX => prevX - flyRandomMovement);
      }
    };

    const moveAlgoY = () => {
      const flyRandomMovement = Math.floor(Math.random() * movementSpeedY);
      if (poopY + 20 >= y) {
        setY(prevY => prevY + flyRandomMovement);
      } else {
        setY(prevY => prevY - flyRandomMovement);
      }
    };

    const chooseRandomeMovementAlgo = Math.floor(Math.random() * 3);
    if (chooseRandomeMovementAlgo === 0) {
      moveAlgoX();
    } else if (chooseRandomeMovementAlgo === 1) {
      moveAlgoY();
    } else {
      moveAlgoX();
      moveAlgoY();
    }
  };

  const flyFlyAnimation = () => {
    setAnimationFrame(prevFrame => {
      const newFrame = prevFrame === 1 ? 2 : 1;
      nodeRef.current.src = newFrame === 1 ? fly1 : fly2;
      return newFrame;
    });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (active) {
        move();
        flyFlyAnimation();
      }
    }, 100); // Adjust interval as needed

    return () => clearInterval(interval);
  }, [active, x, y, animationFrame, poopX, poopY]);

  return (
    <img
      ref={nodeRef}
      src={fly1}
      style={{ position: 'absolute', width: '81px', height: '25px' }}
      alt="Fly"
    />
  );
};

export default Fly;
