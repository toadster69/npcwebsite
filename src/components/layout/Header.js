import React, { useState, useRef, useEffect } from "react";
import PropTypes from "prop-types";
import classNames from "classnames";
import { Link, useLocation } from "react-router-dom";
import twitterIcon from "../../assets/images/twitter.svg";
import discordIcon from "../../assets/images/discord.svg";
import telegramIcon from "../../assets/images/telegram.svg";
import npcIcon from "../../assets/images/Group_194.png";

const Header = ({
  className,
  navPosition,
  hideNav,
  hideSignin,
  bottomOuterDivider,
  bottomDivider,
  ...props
}) => {
  const [isActive, setIsActive] = useState(false);
  const [tabActive, setTabActive] = useState(0);

  const nav = useRef(null);
  const hamburger = useRef(null);
  const location = useLocation();

  useEffect(() => {
    // Đồng bộ tabActive với URL
    switch (location.pathname) {
      case "/home":
        setTabActive(0);
        break;
      case "/howto":
        setTabActive(1);
        break;
      case "/npc-lore":
        setTabActive(2);
        break;
      case "/games":
        setTabActive(3);
        break;
      case "/npc-maker":
        setTabActive(4);
        break;
      case "/npc-bot":
        setTabActive(5);
        break;
      case "/halloffame":
        setTabActive(6);
        break;
      default:
        setTabActive(0);
    }
  }, [location]);

  useEffect(() => {
    const openMenu = () => {
      document.body.classList.add("off-nav-is-active");
      nav.current.style.maxHeight = nav.current.scrollHeight + "px";
      setIsActive(true);
    };

    const closeMenu = () => {
      document.body.classList.remove("off-nav-is-active");
      nav.current && (nav.current.style.maxHeight = null);
      setIsActive(false);
    };

    const keyPress = (e) => {
      isActive && e.keyCode === 27 && closeMenu();
    };

    const clickOutside = (e) => {
      if (!nav.current) return;
      if (
        !isActive ||
        nav.current.contains(e.target) ||
        e.target === hamburger.current
      )
        return;
      closeMenu();
    };

    isActive && openMenu();
    document.addEventListener("keydown", keyPress);
    document.addEventListener("click", clickOutside);

    return () => {
      document.removeEventListener("keydown", keyPress);
      document.removeEventListener("click", clickOutside);
      closeMenu();
    };
  }, [isActive]);

  const handleLinkClick = (index) => {
    setTabActive(index);
    setIsActive(false);
  };

  const classes = classNames(
    "site-header",
    bottomOuterDivider && "has-bottom-divider",
    className
  );

  return (
    <header {...props} className={classes} style={{ zIndex: 13 }}>
      <div className="container-lg">
        <div
          className={classNames(
            "site-header-inner",
            bottomDivider && "has-bottom-divider"
          )}
        >
          <div style={{ display: "flex" }}>
            <Link to="/home">
              <img src={npcIcon} alt="NPC World" className="header-logo" />
            </Link>
          </div>
          {!hideNav && (
            <>
              <button
                ref={hamburger}
                className="header-nav-toggle"
                onClick={() => setIsActive(!isActive)}
              >
                <span className="screen-reader">Menu</span>
                <span className="hamburger">
                  <span className="hamburger-inner"></span>
                </span>
              </button>
              <nav
                ref={nav}
                className={classNames("header-nav", isActive && "is-active")}
              >
                <div className="header-nav-inner">
                  <ul
                    className={classNames(
                      "list-reset text-xs",
                      navPosition && `header-nav-${navPosition}`
                    )}
                  >
                    <li>
                      <Link
                        className={classNames(tabActive === 0 && "is-active")}
                        onClick={() => handleLinkClick(0)}
                        to="/home"
                      >
                        Home
                      </Link>
                    </li>
                    <li>
                      <Link
                        className={classNames(tabActive === 1 && "is-active")}
                        onClick={() => handleLinkClick(1)}
                        to="/howto"
                      >
                        Become NPC
                      </Link>
                    </li>
                    <li>
                      <Link
                        className={classNames(tabActive === 2 && "is-active")}
                        onClick={() => handleLinkClick(2)}
                        to="/npc-lore"
                      >
                        NPC Lore
                      </Link>
                    </li>
                    <li>
                      <Link
                        className={classNames(tabActive === 3 && "is-active")}
                        onClick={() => handleLinkClick(3)}
                        to="/games"
                      >
                        Games
                      </Link>
                    </li>
                    <li>
                      <Link
                        className={classNames(tabActive === 4 && "is-active")}
                        onClick={() => handleLinkClick(4)}
                        to="/npc-maker"
                      >
                        NPC Maker
                      </Link>
                    </li>
                    <li>
                    <a
                        className={classNames(tabActive === 5 && "is-active")}
                        onClick={() => handleLinkClick(5)}
                        href="https://t.me/Monad_npc_bot" target="_blank" rel="noopener noreferrer"
                      >
                        NPC Bot
                      </a>
                    </li>
                    <li>
                    <Link
                        className={classNames(tabActive === 6 && "is-active")}
                        onClick={() => handleLinkClick(6)}
                        to="/halloffame"
                      >
                        Hall of fame
                        </Link>
                    </li>
                  </ul>
                </div>
              </nav>
            </>
          )}
          <div className="site-header-icon">
            <div className="header-icon">
              <a href="https://twitter.com/">
                <img src={twitterIcon} alt="Twitter" width="32" height="32" />
              </a>
            </div>
            <div className="header-icon">
              <a href="https://discord.gg/GsTHbVwX">
                <img src={discordIcon} alt="Discord" width="32" height="32" />
              </a>
            </div>
            {/* <div className="header-icon">
              <a href="https://web.telegram.org/">
                <img src={telegramIcon} alt="Telegram" width="32" height="32" />
              </a>
            </div> */}
          </div>
        </div>
      </div>
    </header>
  );
};

Header.propTypes = {
  className: PropTypes.string,
  navPosition: PropTypes.string,
  hideNav: PropTypes.bool,
  hideSignin: PropTypes.bool,
  bottomOuterDivider: PropTypes.bool,
  bottomDivider: PropTypes.bool,
};

export default Header;
