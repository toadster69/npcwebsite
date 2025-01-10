import React from "react";
import { useHistory } from "react-router-dom";
import matrix from "../assets/images/Pills.png";

const Redbluepill = () => {
  const history = useHistory();

  const handleButtonClick = () => {
    history.push('/home');
  };

  return (
    <div className="redbluepill-container">
      <div className="redbluepill-title">

        "You already are an NPC."<br /> There is no free will but we give you a choice again.<br /> "Are you an NPC?"
      </div>
      <div className="image-container">
        <img 
          src={matrix} 
          alt="Redbluepill" 
          className="redbluepill-image" 
        />
        <div className="redbluepill-button-container">
          <button className="redbluepill-button blue-yes-button" onClick={handleButtonClick}>Yes</button>
          <button className="redbluepill-button red-yes-button" onClick={handleButtonClick}>Yes</button>
        </div>
      </div>
    </div>
  );
};

export default Redbluepill;
