import React, { useEffect, useRef, useState } from 'react';
import splat1 from "../../assets/images/Splat_1.png";
import splat2 from "../../assets/images/Splat_2.png";

const Splat = ({ positionX, positionY, gameObj }) => {
  const [splatActive, setSplatActive] = useState(true);
  const [splatAnimationFrame, setSplatAnimationFrame] = useState(1);
  const splatRef = useRef(null);
  const splatAnimationFps = 3;

  useEffect(() => {
    const splatNode = splatRef.current;
    if (splatNode) {
      splatNode.style.width = '150px';
      splatNode.style.height = '150px';
      splatNode.style.position = 'absolute';
      splatNode.style.top = `${positionY - 60}px`;
      splatNode.style.left = `${positionX - 40}px`;
    }
  }, [positionX, positionY]);

  useEffect(() => {
    if (!gameObj || typeof gameObj.frames !== 'number') return;

    let lastTime = 0;
    const frameInterval = 1000 / splatAnimationFps;

    const animateSplat = (timestamp) => {
      if (timestamp - lastTime >= frameInterval) {
        setSplatAnimationFrame(prevFrame => {
          const nextFrame = prevFrame === 2 ? 1 : prevFrame + 1;
          splatRef.current.src = nextFrame === 1 ? splat1 : splat2;
          if (nextFrame === 1) {
            setSplatActive(false);
          }
          lastTime = timestamp;
          return nextFrame;
        });
      }
      if (splatActive) {
        requestAnimationFrame(animateSplat);
      }
    };

    if (splatActive) {
      requestAnimationFrame(animateSplat);
    }

    return () => cancelAnimationFrame(animateSplat);

  }, [splatActive, gameObj?.frames]);

  return <img ref={splatRef} src={splat1} alt="Splat" />;
};

export default Splat;
