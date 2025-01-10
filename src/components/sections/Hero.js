import React from "react";
import classNames from "classnames";
import { SectionProps } from "../../utils/SectionProps";
import NPCVideo from './../../assets/images/videopfp.mp4'; // Đường dẫn video nội bộ

const Hero = ({
  className,
  topOuterDivider,
  bottomOuterDivider,
  topDivider,
  bottomDivider,
  hasBgColor,
  invertColor,
  ...props
}) => {
  const outerClasses = classNames(
    "hero section center-content",
    topOuterDivider && "has-top-divider",
    bottomOuterDivider && "has-bottom-divider",
    hasBgColor && "has-bg-color",
    invertColor && "invert-color",
    className
  );

  const innerClasses = classNames(
    "hero-inner section-inner",
    topDivider && "has-top-divider",
    bottomDivider && "has-bottom-divider"
  );

  return (
    <section {...props} className={outerClasses} style={{ zIndex: 11 }}>
      <div className={innerClasses}>
        <div className="hero-figure">
          <video
            src={NPCVideo}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
          />
        </div>
      </div>
    </section>
  );
};

Hero.propTypes = {...SectionProps.types};

export default Hero;
