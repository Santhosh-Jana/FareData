import React, { useState } from "react";
import "./ReservationForm.css";
import topbar from '../images/menu.png'

export default function ReservationForm() {


  const [formData, setFormData] = useState({
    reservationNo: "",
    name: "",
    contact: "",
    channels: {
      all: false,
      sms: false,
      whatsapp: false,
    },
    image: null,
    video: null,
    comments: "",
  });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        image: URL.createObjectURL(file),
      }));
    }
  };


  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        video: URL.createObjectURL(file),
      }));
    }
  };


  const handleChannelChange = (type) => {
    setFormData((prev) => ({
      ...prev,
      channels: {
        ...prev.channels,
        [type]: !prev.channels[type],
      },
    }));
  };


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    alert("Reservation submitted successfully!");
  };

  const handelclick =(e) =>{
    e.preventDefault();
    setFormData({
    reservationNo: "",
    name: "",
    contact: "",
    channels: {
      all: false,
      sms: false,
      whatsapp: false,
    },
    image: null,
    video: null,
    comments: "",
  })
  }

  return (

    <>
      <div className="topbars">
        <img src={topbar} alt="menu" />
      </div>
      <div className="titlebox">
        <h4 className="title">RESERVATION</h4>
      </div>
      <div className="reservation-page">

        

        <form className="reservation-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Reservation No.</label>
            <input
              type="text"
              name="reservationNo"
              placeholder="Enter Reservation Number"
              value={formData.reservationNo}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <label>Contact Number</label>
            <input
              type="text"
              name="contact"
              placeholder="+91"
              value={formData.contact}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <label>Communication Channel</label>
            <div className="toggle-group">
              <label className="switch">
                <input
                  type="checkbox"
                  checked={formData.channels.all}
                  onChange={() => handleChannelChange("all")}
                />
                <span className="slider"></span>
              </label>
              <span className="span">All</span>

              <label className="switch">
                <input
                  type="checkbox"
                  checked={formData.channels.sms}
                  onChange={() => handleChannelChange("sms")}
                />
                <span className="slider"></span>
              </label>
              <span className="span">SMS</span>

              <label className="switch">
                <input
                  type="checkbox"
                  checked={formData.channels.whatsapp}
                  onChange={() => handleChannelChange("whatsapp")}
                />
                <span className="slider"></span>
              </label>
              <span className="span">WhatsApp</span>
            </div>
          </div>

          <div className="form-row">
            <label>Upload/Capture Image</label>
            <div className="btn-group">
              <button
                type="button"
                onClick={() => document.getElementById("fileInput").click()}
              >
                Upload Picture
              </button>
              <input
                type="file"
                accept="image/*"
                id="fileInput"
                style={{ display: "none" }}
                onChange={handleFileChange}
              />
              {formData.image && (
                <img src={formData.image} alt="Preview" className="preview" />
              )}
            </div>
          </div>

          <div className="form-row">
            <label>Upload/Capture Video</label>
            <div className="btn-group">
              <button
                type="button"
                onClick={() => document.getElementById("videoInput").click()}
              >
                Upload Video
              </button>
              <input
                type="file"
                accept="video/*"
                id="videoInput"
                style={{ display: "none" }}
                onChange={handleVideoChange}
              />
              {formData.video && (
                <video src={formData.video} controls className="preview" />
              )}
            </div>
          </div>

          <div className="form-row">
            <label>Capture Location</label>
            <div className="btn-group">
              <button type="button">Starting Point</button>
              <button type="button">Ending Point</button>
            </div>
          </div>

          <div className="latlng">
            <p>Source Latitude : Source Longitude :</p>
            <p>Destination Latitude : Destination Longitude :</p>
          </div>

          <div className="form-row">
            <label>Comments</label>
            <textarea
              name="comments"
              placeholder="Enter Comments"
              value={formData.comments}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="sumbtn">
            <button type="submit" onClick={handelclick} >Submit</button>
          </div>
        </form>
      </div>
    </>
  );
}
