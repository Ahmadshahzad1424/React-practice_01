import React from "react";
import { FaComments, FaBullhorn, FaUsers, FaMagic } from "react-icons/fa";

export default function Features() {
  const items = [
    {
      icon: <FaComments />,
      title: "Lorem ipsum",
      text: "Lorem ipsum dolor sit amet placerat facilisis felis mi in tempus eleifend pellentesque natoque etiam.",
    },
    {
      icon: <FaBullhorn />,
      title: "Lorem ipsum",
      text: "Lorem ipsum dolor sit amet placerat facilisis felis mi in tempus eleifend pellentesque natoque etiam.",
    },
    {
      icon: <FaUsers />,
      title: "Lorem ipsum",
      text: "Lorem ipsum dolor sit amet placerat facilisis felis mi in tempus eleifend pellentesque natoque etiam.",
    },
    {
      icon: <FaMagic />,
      title: "Lorem ipsum",
      text: "Lorem ipsum dolor sit amet placerat facilisis felis mi in tempus eleifend pellentesque natoque etiam.",
    },
  ];

  return (
    <section id="features" className="features">
      <h2 className="features-title">FEATURES</h2>
      <div className="underline"></div>
      <div className="features-grid">
        {items.map((item, i) => (
          <div className="feature" key={i}>
            <div className="feature-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}