import React, { useEffect, useRef, useState } from "react";
import * as fabric from "fabric";
import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";
import Button from "../../../elements/Button";
import Input from "../../../elements/Input";
import Select from "../../../elements/Select";
import ImageComponent from "../../../elements/Image";

import BGImage from "../../../../assets/images/NPC_card.png";
import RolerCommunityTeamImage from "../../../../assets/images/role-community-team.png";
import RoleLocalnadsImage from "../../../../assets/images/role-localnads.svg";
import RoleMon1Image from "../../../../assets/images/role-mon1.svg";
import RoleMon2Image from "../../../../assets/images/role-mon2.svg";
import RoleMonartistImage from "../../../../assets/images/role-monartist.svg";
import RoleNadsImage from "../../../../assets/images/role-nads.svg";
import RoleQuantImage from "../../../../assets/images/role-quant.svg";
import RoleWhat from "../../../../assets/images/role-what.svg"
import RoleRunningHotImage from "../../../../assets/images/role-runninghot.svg";
import RoleOGImage from "../../../../assets/images/role-OG.svg";
import AfghanistanFlagImage from "../../../../assets/images/Afghanistan.png";
import AlbaniaFlagImage from "../../../../assets/images/Albania.png";
import AlgeriaFlagImage from "../../../../assets/images/Algeria.png";
import ArgentinaFlagImage from "../../../../assets/images/Argentina.png";
import AustraliaFlagImage from "../../../../assets/images/Australia.png";
import BrazilFlagImage from "../../../../assets/images/Brazil.png";
import BruneiFlagImage from "../../../../assets/images/Brunei.png";
import CanadaFlagImage from "../../../../assets/images/Canada.png";
import ChinaFlagImage from "../../../../assets/images/China.png";
import ColombiaFlagImage from "../../../../assets/images/Colombia.png";
import IndiaFlagImage from "../../../../assets/images/india.png";
import IndonesiaFlagImage from "../../../../assets/images/indonesia.png";
import IranFlagImage from "../../../../assets/images/Iran.png";
import IraqFlagImage from "../../../../assets/images/Iraq.png";
import IrelandFlagImage from "../../../../assets/images/Ireland.png";
import IsraelFlagImage from "../../../../assets/images/Israel.png";
import ItalyFlagImage from "../../../../assets/images/Italy.png";
import JapanFlagImage from "../../../../assets/images/Japan.png";
import KoreaFlagImage from "../../../../assets/images/korea.png";
import MalaysiaFlagImage from "../../../../assets/images/Malaysia.png";
import MexicoFlagImage from "../../../../assets/images/Mexico.png";
import MonacoFlagImage from "../../../../assets/images/Monaco.png";
import NewZealandFlagImage from "../../../../assets/images/New-Zealand.png";
import NigeriaFlagImage from "../../../../assets/images/nigeria.png";
import PhilippinesFlagImage from "../../../../assets/images/Philippines.png";
import RomaniaFlagImage from "../../../../assets/images/Romania.png";
import RussiaFlagImage from "../../../../assets/images/Russia.png";
import SingaporeFlagImage from "../../../../assets/images/Singapore.png";
import SouthAfricaFlagImage from "../../../../assets/images/south-africa.png";
import SpainFlagImage from "../../../../assets/images/Spain.png";
import TurkeyFlagImage from "../../../../assets/images/Turkey.png";
import USFlagImage from "../../../../assets/images/U.S.png";
import UgandaFlagImage from "../../../../assets/images/Uganda.png";
import UKFlagImage from "../../../../assets/images/UK.png";
import UkraineFlagImage from "../../../../assets/images/Ukraine.png";
import VietnamFlagImage from "../../../../assets/images/Vietnam.png";
import ImageUploadDefault from "../../../../assets/images/image.png";
import _ from "lodash";
import { withRouter } from "react-router-dom/cjs/react-router-dom.min";
import { px } from "framer-motion";

const NPCIdCard = () => {
  const { editor, onReady } = useFabricJSEditor();
  const fileInputRef = useRef(null);

  const [roleColor, setRoleColor] = useState("white");
  const [selectCountry, setSelectCountry] = useState(null);

  const countries = [
    { value: "AFG", name: "Afghanistan", img: AfghanistanFlagImage },
    { value: "ALB", name: "Albania", img: AlbaniaFlagImage },
    { value: "DZA", name: "Algeria", img: AlgeriaFlagImage },
    { value: "ARG", name: "Argentina", img: ArgentinaFlagImage },
    { value: "AUS", name: "Australia", img: AustraliaFlagImage },
    { value: "BRA", name: "Brazil", img: BrazilFlagImage },
    { value: "BRN", name: "Brunei", img: BruneiFlagImage },
    { value: "CAN", name: "Canada", img: CanadaFlagImage },
    { value: "COL", name: "Colombia", img: ColombiaFlagImage },
    { value: "CHN", name: "China", img: ChinaFlagImage },
    { value: "IND", name: "India", img: IndiaFlagImage },
    { value: "IDN", name: "Indonesia", img: IndonesiaFlagImage },
    { value: "IRN", name: "Iran", img: IranFlagImage },
    { value: "IRQ", name: "Iraq", img: IraqFlagImage },
    { value: "IRL", name: "Ireland", img: IrelandFlagImage },
    { value: "ISR", name: "Israel", img: IsraelFlagImage },
    { value: "ITA", name: "Italy", img: ItalyFlagImage },
    { value: "JPN", name: "Japan", img: JapanFlagImage },
    { value: "KOR", name: "Korea", img: KoreaFlagImage },
    { value: "MYS", name: "Malaysia", img: MalaysiaFlagImage },
    { value: "MEX", name: "Mexico", img: MexicoFlagImage },
    { value: "MCO", name: "Monaco", img: MonacoFlagImage },
    { value: "NZL", name: "New Zealand", img: NewZealandFlagImage },
    { value: "NGA", name: "Nigeria", img: NigeriaFlagImage },
    { value: "PHL", name: "Philippines", img: PhilippinesFlagImage },
    { value: "ROU", name: "Romania", img: RomaniaFlagImage },
    { value: "RUS", name: "Russia", img: RussiaFlagImage },
    { value: "SGP", name: "Singapore", img: SingaporeFlagImage },
    { value: "ZAF", name: "South Africa", img: SouthAfricaFlagImage },
    { value: "ESP", name: "Spain", img: SpainFlagImage },
    { value: "TUR", name: "Turkey", img: TurkeyFlagImage },
    { value: "USA", name: "United States", img: USFlagImage },
    { value: "UGA", name: "Uganda", img: UgandaFlagImage },
    { value: "GBR", name: "United Kingdom", img: UKFlagImage },
    { value: "UKR", name: "Ukraine", img: UkraineFlagImage },
    { value: "VNM", name: "VietNam", img: VietnamFlagImage },

    // { value: "AME", name: "Mỹ", img: AmericaFlagImage },
  ];

  const canvasRef = useRef(null);

  const roleImages = [
    {
      src: RoleOGImage,
      alt: "role-og",
      color: "#FE92E3",
    },
    {
      src: RolerCommunityTeamImage,
      alt: "role-community-team",
      color: "#AD9AFC",
    },
    {
      src: RoleLocalnadsImage,
      alt: "role-localnads",
      color: "#B66B91",
    },
    {
      src: RoleMon1Image,
      alt: "role-mon1",
      color: "#886DF5",
    },
    {
      src: RoleMon2Image,
      alt: "role-mon2",
      color: "#886DF5",
    },
    {
      src: RoleMonartistImage,
      alt: "role-monartist",
      color: "#9581B1",
    },
    {
      src: RoleNadsImage,
      alt: "role-nads",
      color: "#B23F7D",
    },
    {
      src: RoleQuantImage,
      alt: "role-quant",
      color: "#00FFF2",
    },
    {
      src: RoleWhat,
      alt: "role-1)what",
      color: "#BFF6F2",
    },
    {
      src: RoleRunningHotImage,
      alt: "role-runninghot",
      color: "#FF6723",
    },
  ];

  useEffect(() => {
    if (editor) {
      // Tạo canvas Fabric
      const canvas = editor.canvas;

      // Thiết lập hình nền
      fabric.Image.fromURL(BGImage).then((img) => {
        // Thiết lập kích thước và vị trí cho hình ảnh
        img.set({
          left: 0,
          top: 0,
          selectable: false,
          evented: false,
        });

        img.scaleToWidth(canvas.width);
        img.scaleToHeight(canvas.height);

        // Thêm hình ảnh vào canvas và đưa nó ra phía sau tất cả các đối tượng khác
        canvas.add(img);
        canvas.renderAll();
      });
    }
  }, [editor]);

  useEffect(() => {
    if (editor) {
      const npcText = getObjectById("npc-text");
      console.log("roleColor", roleColor);
      if (npcText) {
        npcText.set({
          fill: roleColor,
        });
      }
    }
  }, [roleColor]);

  //Upload image make avatar
  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const isExist = getObjectById("pfp-avatar-image");
      const canvas = editor.canvas;
      if (isExist) {
        canvas.remove(isExist);
        canvas.discardActiveObject();
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        const imgElement = new Image();
        imgElement.src = e.target.result;
        imgElement.onload = () => {
          const size = Math.min(imgElement.width, imgElement.height); // Kích thước của hình tròn sẽ bằng với cạnh ngắn hơn của ảnh gốc
          const tempCanvas = document.createElement("canvas");
          tempCanvas.width = size;
          tempCanvas.height = size;
          const ctx = tempCanvas.getContext("2d");

          // Vẽ hình tròn
          ctx.beginPath();
          ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2, true);
          ctx.closePath();
          ctx.clip();

          // Vẽ ảnh vào trong hình tròn
          ctx.drawImage(
            imgElement,
            (imgElement.width - size) / 2,
            (imgElement.height - size) / 2,
            size,
            size,
            0,
            0,
            size,
            size
          );

          // Lấy ảnh đã crop dưới dạng data URL
          const croppedDataUrl = tempCanvas.toDataURL();

          // Thêm ảnh đã crop vào canvas của FabricJS
          fabric.Image.fromURL(croppedDataUrl).then((img) => {
            const clipPath = new fabric.Circle({
              radius: 500,
              originX: "center",
              originY: "center",
            });
            img.set({
              id: "pfp-avatar-image",
              left: 185,
              top: 165,
              scaleX: 90 / img.width,
              scaleY: 90 / img.height,
              selectable: false,
              clipPath: clipPath,
            });
            editor.canvas.add(img);
            editor.canvas.renderAll();
          });
        };
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const getObjectById = (id) => {
    const canvas = editor.canvas;
    return canvas.getObjects().find((obj) => obj.id === id);
  };

  //add text
  const addText = (input, id, config) => {
    const canvas = editor.canvas;
    const isExist = getObjectById(id);
    if (isExist) {
      isExist.set({ text: input });
    } else {
      const text = new fabric.Text(input, config);
      canvas.add(text);
    }

    canvas.renderAll();
  };

  //Add Role Image
  const addRoleImage = (data) => {
    const canvas = editor.canvas;
    const isExist = getObjectById("role-image");
  
    if (isExist) {
      canvas.remove(isExist);
      canvas.discardActiveObject();
    }
  
    fabric.Image.fromURL(data).then(function (img) {
      const targetHeight = 20; // Desired height
  
      // Calculate the scaling factor based on height
      const scaleY = targetHeight / img.height;
      const scaleX = scaleY; // Keep the aspect ratio
  
      img.set({
        id: "role-image",
        left: 275,
        top: 310,
        scaleX: scaleX,
        scaleY: scaleY,
        selectable: false,
      });
  
      canvas.add(img);
    });
  };

  //Add Role Image
  const addFlagImage = (data) => {
    const canvas = editor.canvas;
    const isExist = getObjectById("flag-image");
    if (isExist) {
      canvas.remove(isExist);
      canvas.discardActiveObject();
    }
    fabric.Image.fromURL(data).then(function (img) {
      img.set({
        id: "flag-image",
        left: 395,
        top: 290,
        scaleX: 60 / img.width,
        scaleY: 45 / img.height,
        selectable: false,
      });
      canvas.add(img);
    });

    canvas.renderAll();
  };

  const RoleImageComponent = ({ image }) => (
    <ImageComponent
      className="role-image"
      src={image.src}
      alt={image.alt}
      onClick={() => {
        addRoleImage(image.src);
        setRoleColor(image.color);
      }}
    />
  );

  const handleDownloadImage = () => {
    const canvas = editor.canvas;
    const dataURL = canvas.toDataURL({
      format: "png",
      quality: 1,
    });

    const link = document.createElement("a");
    link.href = dataURL;
    link.download = "canvas-image.png";
    link.click();
  };

  return (
    <div className="npc-id-bg-container">
      <div className="npc-id-bg-body">
        <div className="npc-id-bg-col">
          <div className="upload-image-and-choose-tag-row">
            <div>
              <input
                type="file"
                className="upload-input"
                accept="image/*"
                onChange={handleImageChange}
                title="Upload your image"
                ref={fileInputRef}
              />
              <Button
                className="pfp-button upload-button"
                onClick={handleUploadClick}
                tag="button"
                size="sm"
              >
                <ImageComponent
                  className="image-upload-img"
                  src={ImageUploadDefault}
                  alt="image-upload-default"
                />
                <div className="image-upload-text description">
                  Upload Your pfp
                </div>
              </Button>
            </div>
            <div className="choose-color-group">
              <div className="description">
                If you want to change the background color of your profile
                picture, please upload an image with a transparent background.
              </div>
              <div>
                <Button
                  className="color-button first-color"
                  tag="button"
                ></Button>
                <Button
                  className="color-button second-color"
                  tag="button"
                ></Button>
                <Button
                  className="color-button third-color"
                  tag="button"
                ></Button>
                <Button
                  className="color-button fourth-color"
                  tag="button"
                ></Button>
                <Button
                  className="color-button fifth-color"
                  tag="button"
                ></Button>
              </div>
            </div>
          </div>
          <div className="npc-id-bg-component">
            <Input
              className="npc-id-bg-input"
              size="sm"
              placeholder="Discord ID"
              type="text"
              maxlength="30"
              onChange={(e) => {
                addText(e.target.value, "discordname-text", {
                  id: "discordname-text",
                  left: 275,
                  top: 290,
                  fontSize: 16,
                  fill: "white",
                  fontFamily: 'Segoe UI',
                  selectable: false,
                });
              }}
            />
          </div>
          <div className="npc-id-bg-component">
            <Input
              className="npc-id-bg-input"
              size="sm"
              placeholder="Discord username"
              type="text"
              maxlength="30"
              onChange={(e) => {
                addText(e.target.value, "discordusername-text", {
                  id: "discordusername-text",
                  left: 275,
                  fill: "white",
                  top: 270,
                  fontSize: 24,
                  fontFamily: "Segoe UI Bold",
                  selectable: false,
                });
              }}
            />
          </div>
          <div className="npc-id-bg-component npc-id-bg-group">
            <div className="number-input-container">
              <Input
                className="npc-id-bg-input"
                size="sm"
                placeholder="Number"
                type="text"
                maxlength="10"
                onChange={(e) => {
                  addText("#" + e.target.value, "number-text", {
                    id: "number-text",
                    left: 200,
                    top: 293,
                    fontSize: 20,
                    fill: "white",
                    fontWeight: "bold",
                    selectable: false,
                  });
                }}
              />
            </div>
            <div style={{ width: "50%" }}>
              <Select
                className="npc-id-bg-input"
                placeholder="Country"
                id="country"
                size="sm"
                onChange={(e) =>
                  addFlagImage(_.find(countries, { value: e.target.value }).img)
                }
              >
                {countries.map((country) => (
                  <option key={country.value} value={country.value}>
                    {country.name}
                  </option>
                ))}
              </Select>
            </div>
          </div>
          <div className="npc-id-bg-component npc-id-role-group">
            <div className="select-role-group">
              <div className="select-role-text npc-id-font">Select role </div>
              {roleImages.map((role) => (
                <RoleImageComponent key={role.alt} image={role} />
              ))}
            </div>
          </div>
        </div>
        <div className="npc-id-bg-col">
          <FabricJSCanvas
            forwardRef={canvasRef}
            className="canvas-npc-id-bg"
            onReady={onReady}
          />

          <div className="npc-id-download-container">
            <Button
              className="npc-id-button npc-id-font"
              onClick={handleDownloadImage}
              tag="button"
              size="sm"
            >
              Download your pfp
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NPCIdCard;
