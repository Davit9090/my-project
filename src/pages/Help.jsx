import React from "react";
import "./helpPage.css";

const HelpPage = () => {
  return (
    <div className="help-container">
      <h1>Get Help</h1>
      <p>
        If you have any issues or questions, you can contact us using the
        options below:
      </p>

      <div className="help-methods">
        <div className="help-item">
          <h2>Email</h2>
          <p>support@example.com</p>
        </div>
        <div className="help-item">
          <h2>Phone</h2>
          <p>+374 00 123456</p>
        </div>
        <div className="help-item">
          <h2>FAQ</h2>
          <p>Here you can find answers to frequently asked questions.</p>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;
