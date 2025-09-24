import React from "react";
import "../App.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} Issaaf Kattan React Land Page Template.
        Design by <a href="">TemplateWire</a>
      </p>
    </footer>
  );
}
