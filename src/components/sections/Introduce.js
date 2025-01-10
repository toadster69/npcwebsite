import React from "react";
import classNames from "classnames";
import { SectionProps } from "../../utils/SectionProps";
import salmonad from "./../../assets/images/salmonad.gif";

const Introduce = ({
  className,
  topOuterDivider,
  bottomOuterDivider,
  topDivider,
  bottomDivider,
  hasBgColor,
  invertColor,
  ...props
}) => {
  // Xác định các lớp CSS cho phần tử bao quanh
  const outerClasses = classNames(
    "introduce section", // Lớp này áp dụng nền màu và kiểu nền từ CSS
    topOuterDivider && "has-top-divider",
    bottomOuterDivider && "has-bottom-divider",
    hasBgColor && "has-bg-color",
    invertColor && "invert-color",
    className
  );

  const innerClasses = classNames(
    "hero-inner section-inner",
    topDivider && "has-top-divider",
    bottomDivider && "has-bottom-divider"
  );

  return (
    <section {...props} className={outerClasses} style={{ zIndex: 11 }}>
      <div className="introduce-padding-top"></div> {/* Thêm lớp này để tạo khoảng trắng trên cùng */}
      <div className={innerClasses}>
        <div className="introduce-content">
          <div className="introduce-gif">
            <img src={salmonad} alt="salmonad GIF" />
          </div>
          <div className="introduce-text-container">
            <div className="introduce-title">
              <h1>About NPC</h1>
            </div>
            <div className="introduce-text">
              <h1>
               In the world of Monad, NPCs are characters who find sheer joy in the charm of repetition. <br /><br />
               These lovable beings thrive on the simplicity of their routines, embracing a carefree existence devoid of the constant hustle of decision-making. <br /><br />
               They revel in the predictability of their daily lives, finding happiness in repeating the same cheerful greetings and actions.
               For NPCs, life is a delightful loop where every moment is savored without the burden of choice. <br /><br />
               They celebrates the blissful harmony that comes from living in the moment, proving that sometimes, the key to happiness is simply enjoying the rhythm of routine.{" "}
              </h1>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

Introduce.propTypes = { ...SectionProps.types };

export default Introduce;
