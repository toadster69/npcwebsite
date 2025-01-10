import React from "react";
import classNames from "classnames";
import PropTypes from "prop-types";

const Card = ({ className, children }) => {
  const classes = classNames("card", className);

  return <div className={classes}>{children}</div>;
};

Card.propTypes = {
  children: PropTypes.node,
};

export default Card;
