// import React from 'react'
import "./Footer.css";
// import footer_logo from "../../assets/footer_logo.svg";
import user_icon from "../../assets/user_icon.svg";
const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-top">
        <div className="foot-left">
          <p> MD AMIR IRFAN</p>
          <p>I am a developer from india , with 2 years of experience</p>
        </div>
        <div className="foot-right">
          <div className="email-input">
            <img src={user_icon} alt="" />
            <input type="email " placeholder="Enter your email" />
          </div>
          <div className="footer-subscirbe">Subscribe</div>
        </div>
      </div>
      <hr />
      <div className="footer-bottom">
        <p className="footer-bottom-left">
          @ 2024 Amir Irfan. All rights reserved
        </p>
        <div className="footer-bottom-right">
          <p>Terms of services</p>
          <p>Privacy Policy</p>
          <p>Connect with me</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
