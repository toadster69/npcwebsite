import React from "react";
import PropTypes from "prop-types";
import { TwitterTweetEmbed } from "react-twitter-embed";
const CardSpotlight = ({
  className,
  children,
  name,
  value,
  disabled,
  tweetId,
  ...props
}) => {
  return (
    <div className="card">
      {tweetId && (
        <div className="twitter-thread-container">
          <TwitterTweetEmbed tweetId={tweetId} />
        </div>
      )}
    </div>
  );
};

CardSpotlight.propTypes = {
  children: PropTypes.node,
  name: PropTypes.string,
  value: PropTypes.string,
  disabled: PropTypes.bool,
  tweetId: PropTypes.string,
};

export default CardSpotlight;
