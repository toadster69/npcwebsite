import React from "react";
import classNames from "classnames";
import Card from "../../elements/Card";
import ImageComponent from "../../elements/Image";
import ImageDefault1 from "../../../assets/images/1500x500.jpg";
import ImageDefault2 from "../../../assets/images/Group_219.png";
import twitterIcon from "../../../assets/images/footer_tw.svg";
import discordIcon from "../../../assets/images/footer_dis.svg";
import linktreeIcon from "../../../assets/images/footer_link.svg";
import botIcon from "../../../assets/images/footer_bot.svg";
import telegramIcon from "../../../assets/images/footer_tele.svg";

import SocialCharImage from "../../../assets/images/chad_small.png";

const FooterSocial = ({ className, ...props }) => {
  const classes = classNames("footer-social", className);

  return (
    <div {...props} className={classes}>
      <h1 className="footer-social-h1">JOIN MONAD</h1>
      <h2 className="footer-social-h2">And Rock The Universe</h2>
      <div className="card-footer-group">
        <Card className="card-footer ">
          <ImageComponent
            src={ImageDefault1}
            style={{
                width: "322px",
                height: "200px",
                objectFit: "cover",
                objectPosition: "center",
                }}
          />
          <div className="title">MONAD COMMUNITY</div>
          <div className="body">
            <a href="https://x.com/monad_xyz" target="_blank" rel="noopener noreferrer">
              <ImageComponent key="1" src={twitterIcon} />
            </a>
            <a href="https://discord.com/invite/monad" target="_blank" rel="noopener noreferrer">
              <ImageComponent key="2" src={discordIcon} />
            </a>
            <a href="https://linktr.ee/monad_xyz" target="_blank" rel="noopener noreferrer">
              <ImageComponent key="3" src={linktreeIcon} />
            </a>
          </div>
        </Card>
        <Card className="card-footer card-footer-npc">
          <ImageComponent
            src={ImageDefault2}
            style={{
                width: "322px",
                height: "200px",
                objectFit: "cover",
                objectPosition: "center top",
                transform: "scaleX(-1)",
                }}
          />
          <div className="title">NPC</div>
          <div className="body">
            <a href="https://npc-world.lol" target="_blank" rel="noopener noreferrer">
              <ImageComponent key="5" src={linktreeIcon} />
            </a>
            <a href="https://x.com/NPC_xyz" target="_blank" rel="noopener noreferrer">
              <ImageComponent key="6" src={twitterIcon} />
            </a>
            <a href="https://t.me/Monad_npc_bot" target="_blank" rel="noopener noreferrer">
              <ImageComponent key="7" src={botIcon} />
            </a>
          </div>
        </Card>
      </div>
      <div className="footer-left-image">
        <ImageComponent src={SocialCharImage} />
      </div>
    </div>
  );
};

export default FooterSocial;
