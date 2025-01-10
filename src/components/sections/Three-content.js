import React from "react";
import classNames from "classnames";
import { SectionProps } from "../../utils/SectionProps";
import media from './../../assets/images/media-npc.png';
import lord from './../../assets/images/npc_lore.png';
import game from './../../assets/images/NPC-game.png';
import { useHistory } from "react-router-dom";

const ThreeContent = ({
  className,
  hasBgColor,
  invertColor,
  ...props
}) => {
  const outerClasses = classNames(
    "three-content section",
    hasBgColor && "has-bg-color",
    invertColor && "invert-color",
    className
  );

  const innerClasses = classNames(
    "three-content-inner section-inner"
  );
  const history = useHistory();
  const handleNpcClick = () => {
    history.push('/npc-lore');
  };

  return (
    <section {...props} className={outerClasses }>
      <div className={innerClasses}style={{ zIndex: 12 }}>
        <div className="three-content-box media-box" style={{ backgroundColor: "#9B67CC" }}>
          <img src={media} alt="Media" />
          <button className="three-button media-button">NPC Media</button>
        </div>
        <div className="three-content-box" style={{ backgroundColor: "#CDB6FE" }}>
          <img src={lord} alt="Lord" />
          <button onClick={handleNpcClick} className="three-button lord-button">NPC Lore</button>
        </div>
        <div className="three-content-box game-box" style={{ backgroundColor: "#A5C0F7" }}>
          <img src={game} alt="Game" />
          <button className="three-button game-button">NPC Game</button>
        </div>
      </div>
    </section>
  );
};

ThreeContent.propTypes = { ...SectionProps.types };

export default ThreeContent;
