import React from "react";

const FooterBottom = () => {
  return (
    <div className="footer-bottom">

      <p>© Blink Commerce Private Limited, 2016-2026</p>

      <div className="download-section">
        <p>Download App</p>
        <div className="store-buttons">
          <img src="/appstore.png" alt="App Store" />
          <img src="/playstore.png" alt="Play Store" />
        </div>
      </div>

      <div className="social-icons">
        <span>FB</span>
        <span>X</span>
        <span>IG</span>
        <span>LinkedIn</span>
      </div>

    </div>
  );
};

export default FooterBottom;