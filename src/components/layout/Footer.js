import React from "react";
import PropTypes from "prop-types";
import classNames from "classnames";
import ImageComponent from "../elements/Image";
import PrivacyImage from "../../assets/images/Privacy & Cookies.png";

const Footer = ({ className, topOuterDivider, topDivider, ...props }) => {
  const classes = classNames(
    "site-footer center-content-mobile",
    topOuterDivider && "has-top-divider",
    className
  );

  return (
    <footer {...props} className={classes}>
      <div className="container-lg" style={{ maxHeight: "60px" }}>
        <div
          className={classNames(
            "site-footer-inner",
            topDivider && "has-top-divider"
          )}
          style={{ paddingTop: "0px" }}
        >
          <div className="footer-bottom space-between text-xxs invert-order-desktop footer-custom">
            <div className="footer-member" style={{zIndex:16}}>
              Copyright © 2024&nbsp; 
              <a href="https://x.com/NPC_xyz" target="_blank" rel="noopener noreferrer" className="footer-member-name">
                NPC
              </a>&nbsp;| Designed By: 
              <a href="https://x.com/zhangliu_eth" target="_blank" rel="noopener noreferrer" className="footer-member-name">
                Linad
              </a>&nbsp;| Developed By: 
              <a href="https://x.com/darkthgink" target="_blank" rel="noopener noreferrer" className="footer-member-name">
                darkthgink
              </a>
            </div>
            <div className="footer-right-image">
              <ImageComponent src={PrivacyImage} />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

Footer.propTypes = {
  topOuterDivider: PropTypes.bool,
  topDivider: PropTypes.bool,
};
export default Footer;
