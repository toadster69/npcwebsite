import React, { useState } from "react";

const ImageUpload = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="upload-container">
      <div className="upload-box">
        {selectedImage ? (
          <img src={selectedImage} alt="Uploaded" className="uploaded-image" />
        ) : (
          <>
            <div className="upload-icon"></div>
            <p>Upload your image</p>
          </>
        )}
        <input type="file" className="upload-input" onChange={handleImageChange} />
      </div>
    </div>
  );
};

export default ImageUpload;
