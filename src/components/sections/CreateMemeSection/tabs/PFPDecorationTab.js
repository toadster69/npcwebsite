import React, { useRef, useState } from "react";
import * as fabric from "fabric";
import LayerPanel from "./LayerPanel";
import Button from "../../../elements/Button";
import ImageCap from "../../../../assets/images/cap.png";
import ImageBag from "../../../../assets/images/bag.png";
import ImageUmbrella from "../../../../assets/images/umbrella.png";
import ImageChip from "../../../../assets/images/Chip.png";
import CapF from "../../../../assets/images/cap_F.png";
import CapL from "../../../../assets/images/cap_L.png";
import CapR from "../../../../assets/images/cap_R.png";
import Keone from "../../../../assets/images/keone.png";
import capCat from "../../../../assets/images/npc_cap_cat.png";
import banger from "../../../../assets/images/NPC_banger.png";
import daddy from "../../../../assets/images/NPC_daddy.png";
import stone from "../../../../assets/images/NPc_stone.png";
import bean1 from "../../../../assets/images/beanie_1.png";
import bean2 from "../../../../assets/images/beanie_2.png";
import bean3 from "../../../../assets/images/beanie_3.png";
import accessories1 from "../../../../assets/images/acess1.png";
import accessories2 from "../../../../assets/images/acess2.png";

import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";

const PFPDecorationTab = () => {
  const [activeOption, setActiveOption] = useState(1);
  const { editor, onReady } = useFabricJSEditor();
  const fileInputRef = useRef(null);
  const [uploadedImages, setUploadedImages] = useState([]);

  // Danh sách tên cho các tab
  const tabNames = [
    "Caps",
    "Hair",
    "Beard",
    "Top",
    "Bottom",
    "Accessories"
  ];

  // Đối tượng chứa các hình ảnh phân theo tabs
  const tabImages = {
    1: [ImageCap, CapF, CapL, CapR, capCat,bean1, bean2, bean3], // Caps
    2: [Keone ], // Hair
    3: [banger, daddy, stone], // Beard
    4: [ImageBag, ImageUmbrella], // Top
    5: [], // Bottom
    6: [ImageChip,accessories1,accessories2], // Accessories
  };

  const handleImageChange = (e) => {
    if (editor?.canvas && e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = function (f) {
        const data = f.target.result;
        const canvas = editor.canvas;
        fabric.Image.fromURL(data).then(function (img) {
          const canvasWidth = canvas.getWidth();
          const canvasHeight = canvas.getHeight();
          const imgWidth = img.width;
          const imgHeight = img.height;
          const scaleX = canvasWidth / imgWidth;
          const scaleY = canvasHeight / imgHeight;
          const scale = Math.min(scaleX, scaleY);
          img.scale(scale);
          img.set({
            left: (canvasWidth - img.getScaledWidth()) / 2,
            top: (canvasHeight - img.getScaledHeight()) / 2,
            selectable: true,
            hasControls: true,
            hasBorders: true,
            lockMovementX: false,
            lockMovementY: false,
            uploadImage: true,
          });
          canvas.add(img);
          setUploadedImages((prevImages) => {
            const newImages = [...prevImages, img];
            canvas.getObjects().forEach((object) => {
              if (object.uploadImage) {
                canvas.sendToBack(object);
              }
            });
            canvas.renderAll();
            return newImages;
          });
        });
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const onAddImage = (imgSrc) => {
    if (!editor?.canvas) return;

    const canvas = editor.canvas;
    fabric.Image.fromURL(imgSrc).then((img) => {
      const canvasWidth = canvas.getWidth();
      const canvasHeight = canvas.getHeight();
      const imgWidth = img.width;
      const imgHeight = img.height;
      const scaleX = canvasWidth / imgWidth;
      const scaleY = canvasHeight / imgHeight;
      const scale = Math.min(scaleX, scaleY);
      img.scale(scale);
      img.set({
        left: (canvasWidth - img.getScaledWidth()) / 2,
        top: (canvasHeight - img.getScaledHeight()) / 2,
      });
      canvas.add(img);
      canvas.getObjects().forEach((object) => {
        if (object.uploadImage) {
          canvas.sendToBack(object);
        }
      });
      canvas.renderAll();
    });
  };

  const clearCanvas = () => {
    if (!editor?.canvas) return;

    const canvas = editor.canvas;
    canvas.clear();
    setUploadedImages([]);
  };

  const handleDownloadImage = () => {
    if (!editor?.canvas) return;

    const canvas = editor.canvas;
    const dataURL = canvas.toDataURL({ format: "png", quality: 1 });
    const link = document.createElement("a");
    link.href = dataURL;
    link.download = "canvas-image.png";
    link.click();
  };

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="pfp-decoration-container">
      <div className="pfp-decoration-body">
        <div className="options-list-type option-col">
          {tabNames.map((name, index) => (
            <Button
              key={index}
              className={`option-type${activeOption === index + 1 ? " active" : ""}`}
              tag="button"
              size="sm"
              wideMobile
              onClick={() => setActiveOption(index + 1)}
            >
              <span>{name}</span>
            </Button>
          ))}
        </div>
        <div className="options-list image image-col">
          <div className="image-grid-container">
            {tabImages[activeOption].map((src, index) => (
              <div className="image-grid-item" key={index}>
                <img src={src} alt="" onClick={() => onAddImage(src)} />
              </div>
            ))}
          </div>
        </div>
        <div className="upload-image image-col">
          <FabricJSCanvas className="canvas-default" onReady={onReady} />
          <div className="upload-clear-button-group">
            <input
              type="file"
              className="upload-input"
              accept="image/*"
              onChange={handleImageChange}
              title="Upload your image"
              ref={fileInputRef}
              style={{ display: "none" }}
            />
            <Button
              className="pfp-button upload-button"
              onClick={handleUploadClick}
              tag="button"
              size="sm"
            >
              Upload Image
            </Button>
            <Button
              className="pfp-button"
              onClick={clearCanvas}
              tag="button"
              size="sm"
            >
              Clear Canvas
            </Button>
          </div>
        </div>
      </div>
      <div className="download-pfp-button-container">
        <Button
          className="pfp-button"
          onClick={handleDownloadImage}
          tag="button"
          size="sm"
        >
          Download your pfp
        </Button>
      </div>
    </div>
  );
};

export default PFPDecorationTab;
