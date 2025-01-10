import React from "react";
import classNames from "classnames";
import { SectionProps } from "../utils/SectionProps";
import leftImage from "../assets/images/Salmonad-fw.gif";
import rightImage from "../assets/images/Salmonchoked.gif";
import howtoImage from "../assets/images/20240706_100444.gif";
import { useHistory } from "react-router-dom";

const Howto = ({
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
    "howto section",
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
  const history = useHistory();

  const handleHome = () => {
    history.push('/home');
  };

  return (
    <section {...props} className={outerClasses} style={{ zIndex: 1 }}>
    <img src={leftImage} alt="Left" className="howto-image howto-image-left" />
    <img src={rightImage} alt="Right" className="howto-image howto-image-right" />
    <img src={howtoImage} alt="Right" className="howto-image howto-maskImage" />
      <div className="howto-padding-top"></div>
      <div className={innerClasses}>
        <div className="howto-content">
          <div className="howto-text-container">
            <div>
              <h1 className="howto-title">How To Be An NPC?</h1>
            </div>
            <div className="howto-paragraph">
              <h2 className="howto-paragraph-title">You are already an NPC</h2>
              <p>
                You are already an NPC; you just don't realize it yet.
              </p>
            </div>
            <div>
              <h1 className="howto-title">How To Get An NPC Number?</h1>
            </div>
            <div className="howto-paragraph">
              <h2 className="howto-paragraph-title">Join Event On Monad Discord:</h2>
              <p>
               Attend NPC Draws (Every Monday): Join our weekly NPC Draws where we will create your NPC profile picture and ID card.
              </p>
            </div>
            <div className="howto-paragraph">
              <h2 className="howto-paragraph-title">Win NPC Events</h2>
              <p>
               Win NPC Events: Participate in NPC events for a chance to be awarded your unique NPC number.
              </p>
            </div>
            <div className="howto-paragraph">
              <h2 className="howto-paragraph-title">Twitter</h2>
              <p>
              Draw NPC Art and Tag Us (NPC_xyz): Share your NPC artwork on Twitter and tag us. Exceptional art will be recognized, and you will become an NPC. Join us and discover your NPC identity!
              </p>
            </div>
            <div className="howto-button-container">
              <button className="howto-button" onClick={handleHome}>GO BACK</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

Howto.propTypes = { ...SectionProps.types };

export default Howto;
