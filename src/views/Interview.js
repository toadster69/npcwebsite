import React, { useEffect, useState, useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import MountainImage from "../assets/images/Backgound_Interview.png";
import SunImage from "../assets/images/logo_salmonad.gif";
import LedgeImage from "../assets/images/1.png";
import GrassImage from "../assets/images/top-layer-2.svg";
import Background from "../assets/images/2.png";
import BackgroundMobile from "../assets/images/background-mobile.png"
import { useHistory } from "react-router-dom";
const Interview = () => {
  const history = useHistory();
  const handleBecome = () => {
    history.push('/howto');
  };
  const controlsSun = useAnimation();
  const controlsForest = useAnimation();
  const controlsMountain = useAnimation();
  const controlsLedge = useAnimation();
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef(null);
  const [viewportWidth, setViewportWidth] = useState(window.innerWidth);

  const handleScroll = () => {
    setScrollY(window.scrollY);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const maxScroll = 300;
    const sunY = scrollY * 0.2;
    const forestY = -scrollY * 0.1;
    const mountainY = scrollY * 0.1;
    const sunOpacity = 1 - (scrollY / maxScroll);

    controlsSun.start({
      y: sunY,
      opacity: sunOpacity,
      transition: { type: "spring", stiffness: 30, damping: 20 },
    });
    controlsForest.start({
      y: forestY,
      transition: { type: "spring", stiffness: 30, damping: 20 },
    });
    controlsMountain.start({
      y: mountainY,
      transition: { type: "spring", stiffness: 30, damping: 20 },
    });
    controlsLedge.start({
      y: mountainY,
      transition: { type: "spring", stiffness: 30, damping: 20 },
    });
  }, [scrollY, controlsSun, controlsForest, controlsMountain]);
  const sunWidth = viewportWidth * 0.2;
  const [isMobileOrTablet, setIsMobileOrTablet] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const screenWidth = window.innerWidth;
      setIsMobileOrTablet(screenWidth <= 431); // Kích thước nhỏ hơn hoặc bằng 1024px (bao gồm cả iPad)
    };

    handleResize(); // Kiểm tra kích thước màn hình khi component mount
    window.addEventListener("resize", handleResize); // Cập nhật khi kích thước màn hình thay đổi

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  if (isMobileOrTablet) {
    return (
      <section className="section interview-section-mobile" ref={sectionRef}>
        <div
          style={{
            position: "relative",
            height: "30vh",
            width: "100vw",
            overflow: "hidden",
            backgroundImage: `url(${BackgroundMobile})`, // Use the image as the background
            backgroundSize: "cover", // Ensure the image covers the area
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center center",
          }}
        >
          <div className="button-container" tag="button" onClick={handleBecome}  style={{ zIndex: 7 }}>
            <button className="become-mobile-button">BECOME NPC</button>
          </div>
          <div className="interview-padding-bottom"></div>
        </div>
      </section>
    );
  }

  return (
    <section className="section interview-section" ref={sectionRef}>
      <div
        style={{
          position: "relative",
          height: "1100px",
          width: "100%",
          overflow: "hidden",
          backgroundImage: `url(${Background})`, // Use the image as the background
          backgroundSize: "cover", // Ensure the image covers the area
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center center",
        }}
      >
        {/* Mặt trời */}
        <motion.div
        animate={controlsSun}
        initial={{ y: 0, opacity: 1 }}
        style={{
          position: "fixed",
          top: "20%",
          left: "40%",
          transform: "translateX(-50%)",
          zIndex: 5, // Đảm bảo Mặt trời nằm trên cùng
        }}
      >
        <div>
          <img
            src={SunImage}
            alt="Sun"
            style={{
              width: `${sunWidth}px`, // Áp dụng kích thước tính toán
              height: "auto",
              position: 'relative',
              margin: "40px",
            }}
          />
        </div>
        <div className="button-container" tag="button" onClick={handleBecome}  style={{ zIndex: 7 }}>
            <button className="become-mobile-button">BECOME NPC</button>
        </div>
        </motion.div>

        {/* Cảnh rừng */}
        <motion.div
          animate={controlsForest}
          initial={{ y: 0 }}
          style={{
            position: "absolute",
            bottom: "-250px",
            left: "0",
            width: "100%",
            height: "80%",
            backgroundImage: `url(${GrassImage})`,
            zIndex: 6,
          }}
        />

        {/* Cảnh núi */}
        <motion.div
          animate={controlsMountain}
          initial={{ y: 0 }}
          style={{
            position: "absolute",
            bottom: "0",
            left: "0",
            width: "100%",
            height: "100%",
            backgroundImage: `url(${MountainImage})`,
            zIndex: 2,
          }}
        />

        {/* Cảnh mỏm núi */}
        <motion.div
          animate={controlsLedge}
          initial={{ y: 0 }}
          style={{
            position: "absolute",
            bottom: "0",
            right: "0",
            zIndex: 4,
            pointerEvents: "none",
          }}
        >
          <img
            src={LedgeImage}
            alt="Ledge"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "bottom",
            }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Interview;
