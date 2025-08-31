import "./css/projects.css";
import React, { useState } from "react";
import emailjs from "emailjs-com";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle form submission with EmailJS
  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("Please fill out all fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email)) {
      setStatus("Please enter a valid email address.");
      return;
    }

    // EmailJS send
    emailjs
      .send(
        "service_esydesigns", // Replace with your EmailJS Service ID
        "template_v2r7y5q", //  EmailJS Template ID
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        "zBFp_y9eMbVLuQCM3" //  EmailJS API Key
      )
      .then(
        (response) => {
          console.log("Message sent successfully:", response);
          setStatus("Message sent successfully!");
          alert("Thanks We will get back to you soon!");
          setFormData({ name: "", email: "", message: "" }); // Clear form
        },
        (error) => {
          console.error("Failed to send message:", error);
          setStatus("Failed to send message. Please try again later.");
        }
      );
  };

  // Reset the form
  const handleReset = () => {
    setFormData({ name: "", email: "", message: "" });
    setStatus("");
  };

  return (
    <>
      <div className="contact-container container">
        <div className="form-container">
          <div className="form">
            <span className="heading">Get in touch</span>
            <input
              placeholder="Name"
              type="text"
              name="name"
              className="input"
              value={formData.name}
              onChange={handleChange}
            />
            <input
              placeholder="Email"
              type="email"
              name="email"
              className="input"
              value={formData.email}
              onChange={handleChange}
            />
            <textarea
              placeholder="Say Hello"
              rows="10"
              cols="30"
              name="message"
              className="textarea"
              value={formData.message}
              onChange={handleChange}
            ></textarea>
            <div className="button-container">
              <div className="send-button" onClick={handleSubmit}>
                Send
              </div>
              <div className="reset-button-container">
                <div
                  id="reset-btn"
                  className="reset-button"
                  onClick={handleReset}
                >
                  Reset
                </div>
              </div>
            </div>
            {status && <p className="status-message">{status}</p>}
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactForm;
