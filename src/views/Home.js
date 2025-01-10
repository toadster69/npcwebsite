import React from "react";
// import sections
import Hero from "../components/sections/Hero";
import Introduce from "../components/sections/Introduce";
import ButtonReadNPCLord from "../components/sections/ButtonReadNPCLord";
import CarouselImageListSection from "../components/sections/CarouselImageListSection";
import CreateMemeSection from "../components/sections/CreateMemeSection/CreateMemeSection";
import ThreeContent from "../components/sections/Three-content";
import Interview from "./Interview";
import FooterLoop from "../components/layout/partials/FooterLoop";
const Home = () => {
  return (
    <>
      <Interview />
      <Introduce/>
      <ThreeContent/>
      <Hero className="illustration-section-01" />
      <FooterLoop/>
      {/* <ButtonReadNPCLord /> */}
      {/* <CarouselImageListSection />
      <CreateMemeSection /> */}
    </>
  );
};

export default Home;
