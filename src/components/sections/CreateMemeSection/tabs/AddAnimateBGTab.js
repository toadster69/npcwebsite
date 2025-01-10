import React, { useRef, useState } from "react";
import * as fabric from "fabric";
import { GifReader } from "omggif";
import Button from "../../../elements/Button";
import NPCbackground from "../../../../assets/images/NPC_BG.gif";

import { FabricJSCanvas, useFabricJSEditor } from "fabricjs-react";

const AddAnimateBGTab = () => {
  const [activeOption, setActiveOption] = useState(1);
  const { editor, onReady } = useFabricJSEditor();

  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = function (f) {
        const data = f.target.result;
        addGifToCanvas(data);
      };
      reader.readAsArrayBuffer(e.target.files[0]);
    }
  };

  const addGifToCanvas = (data) => {
    const canvas = editor.canvas;
    const reader = new GifReader(new Uint8Array(data));
    let frameIndex = 0;

    const drawFrame = () => {
      const frameInfo = reader.frameInfo(frameIndex);
      const imageData = new ImageData(frameInfo.width, frameInfo.height);
      reader.decodeAndBlitFrameRGBA(frameIndex, imageData.data);

      const img = new Image();
      img.onload = () => {
        const fabricImg = new fabric.Image(img, {
          left: canvas.getWidth() / 2,
          top: canvas.getHeight() / 2,
          originX: "center",
          originY: "center",
        });
        canvas.clear();
        canvas.add(fabricImg);
        canvas.renderAll();
      };

      const canvasEl = document.createElement("canvas");
      canvasEl.width = frameInfo.width;
      canvasEl.height = frameInfo.height;
      const ctx = canvasEl.getContext("2d");
      ctx.putImageData(imageData, 0, 0);
      img.src = canvasEl.toDataURL();

      frameIndex = (frameIndex + 1) % reader.numFrames();
      fabric.util.requestAnimFrame(drawFrame);
    };

    drawFrame();
  };

  const onAddImage = (img) => {
    fetch(img)
      .then((response) => response.arrayBuffer())
      .then((data) => addGifToCanvas(data));
  };

  const clearCanvas = () => {
    const canvas = editor.canvas;
    const activeObject = canvas.getActiveObject();
    if (activeObject) {
      canvas.remove(activeObject);
      canvas.discardActiveObject();
      canvas.renderAll();
    }
  };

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

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const renderImageOptions = () => {
    const images = [NPCbackground];
    return images.map((imgSrc, index) => (
      <div className="image-grid-item" key={index}>
        <img src={imgSrc} alt="" onClick={() => onAddImage(imgSrc)} />
      </div>
    ));
  };

  return (
    <div className="pfp-decoration-container">
      <div className="pfp-decoration-body">
        <div className="options-list-type option-col">
          <Button
            className={`option-type${activeOption === 1 ? " active" : ""}`}
            tag="button"
            size="sm"
            wideMobile
            onClick={() => setActiveOption(1)}
          >
            <span>Background</span>
          </Button>
        </div>
        <div className="options-list image image-col">
          <div className="image-grid-container">{renderImageOptions()}</div>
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

export default AddAnimateBGTab;
