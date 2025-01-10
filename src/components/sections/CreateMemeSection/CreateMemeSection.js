import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import classNames from "classnames";
import { SectionProps } from "../../../utils/SectionProps";
import PFPDecorationTab from "./tabs/PFPDecorationTab";
import AddAnimateBGTab from "./tabs/AddAnimateBGTab";
import NPCIdCard from "./tabs/NPCIdCard";
import { useHistory } from "react-router-dom";
import FooterLoop from "../../../components/layout/partials/FooterLoop";
import FooterSocial from "../../../components/layout/partials/FooterSocial";
import Footer from "../../../components/layout/Footer";

const CreateMemeSection = ({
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

  if (isMobileOrTablet) {
    return (
      <section {...props} className={outerClasses}>
      <div className="only-desktop-message">
          This feature is only available on desktop version
        </div>
        <div className="howto-button-container">
          <button className="meme-maker-button" onClick={handleHome}>GO BACK</button>
        </div>
      </section>
    );
  }

  return (
    <section {...props} className={outerClasses}>
      <div className="container">
        <div className="tabs">
          <ul className="tab-list">
            <li
              className={activeTab === 1 ? "active" : ""}
              onClick={() => setActiveTab(1)}
            >
              PFP decoration
            </li>
            <li
              className={activeTab === 2 ? "active" : ""}
              onClick={() => setActiveTab(2)}
            >
              Add animate BG
            </li>
            <li
              className={activeTab === 3 ? "active" : ""}
              onClick={() => setActiveTab(3)}
            >
              NPC ID card
            </li>
          </ul>
          <div className="tab-content create-meme-tab">
            {activeTab === 1 && <PFPDecorationTab />}
            {activeTab === 2 && <AddAnimateBGTab />}
            {activeTab === 3 && <NPCIdCard />}
          </div>
            {/* <FooterLoop />
            <FooterSocial />
            <Footer /> */}
        </div>
        
      </div>
    </section>
  );
};

CreateMemeSection.propTypes = {
  children: PropTypes.node,
  ...SectionProps.types,
};

export default CreateMemeSection;
