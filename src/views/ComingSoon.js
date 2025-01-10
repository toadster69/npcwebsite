import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import classNames from "classnames";
import { SectionProps } from "../utils/SectionProps";
import { useHistory } from "react-router-dom";

const ComingSoon = ({
  className,
  children,
  topOuterDivider,
  bottomOuterDivider,
  topDivider,
  bottomDivider,
  hasBgColor,
  invertColor,
  ...props
}) => {
  const outerClasses = classNames(
    "section",
    topOuterDivider && "has-top-divider",
    bottomOuterDivider && "has-bottom-divider",
    hasBgColor && "has-bg-color",
    invertColor && "invert-color",
    className
  );
  const history = useHistory();

  const handleHome = () => {
    history.push('/home');
  };

  const innerClasses = classNames(
    "section-inner",
    topDivider && "has-top-divider",
    bottomDivider && "has-bottom-divider"
  );

  const [isMobileOrTablet, setIsMobileOrTablet] = useState(false);
  const [activeTab, setActiveTab] = useState(1); // Chuyển hook này ra ngoài điều kiện

  useEffect(() => {
    const handleResize = () => {
      const screenWidth = window.innerWidth;
      setIsMobileOrTablet(screenWidth <= 1024); // Kích thước nhỏ hơn hoặc bằng 1024px (bao gồm cả iPad)
    };

    handleResize(); // Kiểm tra kích thước màn hình khi component mount
    window.addEventListener("resize", handleResize); // Cập nhật khi kích thước màn hình thay đổi

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section {...props} className={outerClasses}>
    <div className="comming-soon-message">
        Coming soon ...
      </div>
      <div className="coming-soon-button-container">
        <button className="coming-soon-button" onClick={handleHome}>GO BACK</button>
      </div>
    </section>
  );
};

ComingSoon.propTypes = {
  children: PropTypes.node,
  ...SectionProps.types,
};

export default ComingSoon;
