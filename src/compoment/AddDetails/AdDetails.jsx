import React, { useState } from "react";
import "./AdDetails.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { addDataToCollection } from "../../firebase";

const AdDetails = () => {
  const navigate = useNavigate();


  const [imagePreview, setImagePreview] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [errors, setErrors] = useState({});
  const [adDetails, setAdDetails] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    city: "",
    name: "",
    phone: "",
  });

  // Handle form input changes
  const handleChange = (e) => {
    setAdDetails({ ...adDetails, [e.target.name]: e.target.value });
  };

  // Function to upload image to Cloudinary
  const uploadImageToCloudinary = async (file) => {
    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
    console.log(cloudName)
    console.log(uploadPreset)


    if (!cloudName || !uploadPreset) {
      console.error("Cloudinary environment variables not set.");
      throw new Error("Cloudinary config missing");
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", uploadPreset);

    try {
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error?.message || "Image upload failed");
      }

      return data.secure_url;
    } catch (error) {
      console.error("Image upload error:", error);
      throw new Error("Image upload failed");
    }
  };

  // Handle image selection
  const handleImageChange = async (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File size exceeds 5MB");
        return;
      }

      setUploading(true);
      const reader = new FileReader();
      reader.onload = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);

      try {
        const url = await uploadImageToCloudinary(file);
        setImageUrl(url);
        toast.success("Image uploaded successfully!");
      } catch (error) {
        toast.error("Image upload failed.");
      } finally {
        setUploading(false);
      }
    }
  };

  // Validate input fields
  const validateForm = () => {
    let newErrors = {};
    if (!adDetails.title.trim()) newErrors.title = "Title is required.";
    if (!adDetails.description.trim()) newErrors.description = "Description is required.";
    if (!adDetails.price.trim() || isNaN(adDetails.price)) newErrors.price = "Valid price is required.";
    if (!adDetails.category.trim()) newErrors.category = "Category is required.";
    if (!adDetails.city.trim()) newErrors.city = "City is required.";
    if (!adDetails.name.trim()) newErrors.name = "Name is required.";
    if (!adDetails.phone.trim() || !/^\d{10}$/.test(adDetails.phone))
      newErrors.phone = "Valid 10-digit phone number is required.";
    if (!imageUrl) newErrors.imageUrl = "Please upload an image.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (uploading) {
      setErrors({ ...errors, imageUrl: "Image upload in progress, please wait." });
      return;
    }

    if (validateForm()) {
      try {
        // Combine ad details with the image URL
        const adData = {
          ...adDetails,
          imageUrl,
          createdAt: new Date().toISOString(),
        };
  
        // Save to Firebase
        await addDataToCollection('ads', adData);
  
        // Redirect or show success message
        toast.success('Ad successfully submitted!');
        navigate("/");
      } catch (error) {
        console.error('Error submitting ad:', error);
        toast.error('Failed to submit ad.');
      }
    }
  };

  const handleBack = () => {
    navigate(-1); // Navigate back to the previous page
  };


  return (
    <div className="ad-details-wrapper">
      <button className="back-button-inside-image" onClick={() => navigate(-1)}>
        ← Back
      </button>
      <div className="ad-details-container">
        <form onSubmit={handleSubmit}>
          {/* Ad Title */}
          <div className="ad-form-section">
            <label>Ad Title</label>
            <input
              type="text"
              name="title"
              value={adDetails.title}
              onChange={handleChange}
              placeholder="Enter your ad title"
              className="ad-form-input"
            />
            {errors.title && <p className="error">{errors.title}</p>}
          </div>

          {/* Description */}
          <div className="ad-form-section">
            <label>Description</label>
            <textarea
              name="description"
              value={adDetails.description}
              onChange={handleChange}
              placeholder="Enter description"
              className="ad-form-input"
            />
            {errors.description && <p className="error">{errors.description}</p>}
          </div>

          {/* Price */}
          <div className="ad-form-section">
            <label>Price (₹)</label>
            <input
              type="text"
              name="price"
              value={adDetails.price}
              onChange={handleChange}
              placeholder="Enter price"
              className="ad-form-input"
            />
            {errors.price && <p className="error">{errors.price}</p>}
          </div>

          {/* Category */}
          <div className="ad-form-section">
            <label>Category</label>
            <select name="category" value={adDetails.category} onChange={handleChange} className="ad-form-input">
              <option value="">Select Category</option>
              <option value="Electronics">Electronics</option>
              <option value="Furniture">Furniture</option>
              <option value="Clothing">Clothing</option>
            </select>
            {errors.category && <p className="error">{errors.category}</p>}
          </div>

          {/* City */}
          <div className="ad-form-section">
            <label>City</label>
            <input type="text" name="city" value={adDetails.city} onChange={handleChange} className="ad-form-input" />
            {errors.city && <p className="error">{errors.city}</p>}
          </div>

          {/* Contact Details */}
          <div className="ad-form-section">
            <label>Your Name</label>
            <input type="text" name="name" value={adDetails.name} onChange={handleChange} className="ad-form-input" />
            {errors.name && <p className="error">{errors.name}</p>}
          </div>

          <div className="ad-form-section">
            <label>Phone Number</label>
            <input type="text" name="phone" value={adDetails.phone} onChange={handleChange} className="ad-form-input" />
            {errors.phone && <p className="error">{errors.phone}</p>}
          </div>

          {/* Image Upload */}
          <div className="ad-form-section">
            <label>Upload Image</label>
            <input type="file" accept="image/*" onChange={handleImageChange} />
            {imagePreview && <img src={imagePreview} alt="Preview" className="preview-image" />}
            {errors.imageUrl && <p className="error">{errors.imageUrl}</p>}
          </div>

          <button type="submit" className="submit">Submit Ad</button>
        </form>
      </div>
    </div>
  );
};

export default AdDetails;
