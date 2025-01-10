import React, { useState, useEffect } from "react";

const LayerPanel = ({ canvas }) => {
  const [layers, setLayers] = useState([]);

  useEffect(() => {
    if (!canvas) return;

    const updateLayers = () => {
      const objects = canvas.getObjects().map((obj, index) => ({
        id: index,
        name: obj.type,
        visible: obj.visible,
      }));
      setLayers(objects.reverse());
    };

    // Đăng ký sự kiện cho canvas
    canvas.on("object:added", updateLayers);
    canvas.on("object:removed", updateLayers);
    canvas.on("object:modified", updateLayers);
    canvas.on("object:moved", updateLayers);

    // Cập nhật layers khi component được mount
    updateLayers();

    // Hủy bỏ đăng ký sự kiện khi component bị unmount
    return () => {
      canvas.off("object:added", updateLayers);
      canvas.off("object:removed", updateLayers);
      canvas.off("object:modified", updateLayers);
      canvas.off("object:moved", updateLayers);
    };
  }, [canvas]);

  const bringToFront = (layer) => {
    const obj = canvas.item(layer.id);
    canvas.bringToFront(obj);
    canvas.renderAll();
    setLayers((prevLayers) => {
      const newLayers = prevLayers.map((l, i) =>
        i === layer.id ? { ...l, id: 0 } : { ...l, id: l.id + 1 }
      );
      return newLayers.sort((a, b) => b.id - a.id);
    });
  };

  const sendToBack = (layer) => {
    const obj = canvas.item(layer.id);
    canvas.sendToBack(obj);
    canvas.renderAll();
    setLayers((prevLayers) => {
      const newLayers = prevLayers.map((l, i) =>
        i === layer.id ? { ...l, id: layers.length - 1 } : { ...l, id: l.id - 1 }
      );
      return newLayers.sort((a, b) => b.id - a.id);
    });
  };

  const deleteLayer = (layer) => {
    const obj = canvas.item(layer.id);
    canvas.remove(obj);
    canvas.renderAll();
    setLayers((prevLayers) => prevLayers.filter((_, index) => index !== layer.id));
  };

  return (
    <div className="layer-panel">
      <h3>Layers</h3>
      <ul>
        {layers.map((layer, index) => (
          <li key={index}>
            <span>{layer.name}</span>
            <button onClick={() => bringToFront(layer)}>Up</button>
            <button onClick={() => sendToBack(layer)}>Down</button>
            <button onClick={() => deleteLayer(layer)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LayerPanel;
