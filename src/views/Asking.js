import React from "react";
import { useHistory } from "react-router-dom";

const Asking = () => {
  const history = useHistory();

  const handleYesClick = () => {
    history.push('/home');
  };

  const handleNoClick = () => {
    history.push('/redbluepill');
  };

  return (
    <div className="asking-container">
      <div className="asking-text">Are you an NPC?</div>
      <div className="button-container">
        <button className="asking-button yes-button" onClick={handleYesClick}>Yes</button>
        <button className="asking-button no-button" onClick={handleNoClick}>No</button>
      </div>
    </div>
  );
};

export default Asking;
