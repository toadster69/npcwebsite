import React from "react";
import classNames from "classnames";
import { SectionProps } from "../utils/SectionProps";

// Import all gifs using require.context
function importAll(r) {
  return r.keys().sort().map(r); // Sort module references alphabetically
}

// This will return an array of module references, not URLs
const gifs = importAll(require.context('../assets/npc-member', false, /\.(gif)$/));
const apiUrl = process.env.ACCESS_KEY;
console.log('API URL:', apiUrl);
const Halloffame = ({
  className,
  topOuterDivider,
  bottomOuterDivider,
  topDivider,
  bottomDivider,
  hasBgColor,
  invertColor,
  ...props
}) => {
  // Create outerClasses based on conditional classes
  const outerClasses = classNames(
    "hall section",
    topOuterDivider && "has-top-divider",
    bottomOuterDivider && "has-bottom-divider",
    hasBgColor && "has-bg-color",
    invertColor && "invert-color",
    className
  );

  // Exclude 'staticContext' from props before passing them to the section element
  const { staticContext, ...filteredProps } = props;

  return (
    <section {...filteredProps} className={outerClasses} style={{ zIndex: 1 }}>
      <div className="hall-padding-top"></div>
      <div className="hall-content">
        <div className="hall-grid">
          {gifs.map((gif, index) => (
            <div key={index} className="gif-container">
              {/* Convert module reference to public URL */}
              <img src={gif.default} alt={`npc-member-${index}`} className="gif-item" />
              {/* <p>{gif.default}</p> Hiển thị URL để kiểm tra */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

Halloffame.propTypes = { ...SectionProps.types };

export default Halloffame;
