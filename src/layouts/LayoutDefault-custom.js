import React from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import BackgroundImage from "../assets/images/BG.png";
import FooterLoop from "../components/layout/partials/FooterLoop";
import FooterSocial from "../components/layout/partials/FooterSocial";

const LayoutDefaultCustom = ({ children }) => (
  <>
    <Header navPosition="right" />
    <main
      className="site-content"
      style={{ backgroundImage: `url(${BackgroundImage})` }}
    >
      {children}
    </main>
  </>
);

export default LayoutDefaultCustom;
