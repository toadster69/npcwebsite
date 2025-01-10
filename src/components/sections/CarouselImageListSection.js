import React from "react";
import PropTypes from "prop-types";
import classNames from "classnames";
import { SectionProps } from "../../utils/SectionProps";
import Carousel from "react-multi-carousel";
import CardSpotlight from "../elements/CardSpotlight";
import Button from "../elements/Button";

import twitterIcon from "./../../assets/images/twitter-24.png";

const tweetIds = [
  "1811690544604807176",
  "1811152224468320733",
  "1810666185945674045",
  "1810407688502923464",
  "1808571930397598013",
  "1808372529448300585",
  "1807364294884860082",
];

const CarouselImageListSection = ({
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
    "section carousel-section",
    topOuterDivider && "has-top-divider",
    bottomOuterDivider && "has-bottom-divider",
    hasBgColor && "has-bg-color",
    invertColor && "invert-color",
    className
  );

  const innerClasses = classNames(
    "section-inner",
    topDivider && "has-top-divider",
    bottomDivider && "has-bottom-divider"
  );

  return (
    <section {...props} className={outerClasses}>
      <h3 className="header-carousel"> Weekly spotlight</h3>
      <div className={innerClasses}>
        <Carousel
          additionalTransfrom={0}
          arrows
          autoPlay
          autoPlaySpeed={2000}
          centerMode={false}
          className=""
          containerClass="container-with-dots"
          dotListClass=""
          draggable
          focusOnSelect={true}
          infinite
          itemClass=""
          keyBoardControl
          minimumTouchDrag={80}
          pauseOnHover
          renderArrowsWhenDisabled={false}
          renderButtonGroupOutside={false}
          renderDotsOutside={false}
          responsive={{
            desktop: {
              breakpoint: {
                max: 3000,
                min: 1700,
              },
              items: 5,
              partialVisibilityGutter: 40,
            },
            mobile: {
              breakpoint: {
                max: 1080,
                min: 0,
              },
              items: 2,
              partialVisibilityGutter: 30,
            },
            tablet: {
              breakpoint: {
                max: 1300,
                min: 1080,
              },
              items: 3,
              partialVisibilityGutter: 30,
            },
            laptop: {
              breakpoint: {
                max: 1700,
                min: 1300,
              },
              items: 4,
              partialVisibilityGutter: 30,
            },
          }}
          rewind={false}
          rewindWithAnimation={false}
          rtl={false}
          shouldResetAutoplay
          showDots={false}
          sliderClass=""
          slidesToSlide={2}
          swipeable
          // customLeftArrow={<></>}
          // customRightArrow={<></>}
        >
          {tweetIds.map((id) => (
            <CardSpotlight key={id} tweetId={id} />
          ))}
        </Carousel>

        {/* <div className="footer-button">
          <Button className="button-follow-npc" tag="button" wideMobile>
            <img src={twitterIcon} />
            <span>Follow NPC</span>
          </Button>
        </div> */}
      </div>
    </section>
  );
};

CarouselImageListSection.propTypes = {
  children: PropTypes.node,
  ...SectionProps.types,
};

export default CarouselImageListSection;
