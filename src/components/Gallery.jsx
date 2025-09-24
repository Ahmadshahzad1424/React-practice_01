import React from "react";

const galleryImages = [
  "/01-large.jpg.jpeg",
  "/02-large.jpg.jpeg",
  "/03-large.jpg.jpeg",
  "/04-large.jpg.jpeg",
  "/05-large.jpg.jpeg",
  "/06-large.jpg.jpeg",
  "/07-large.jpg.jpeg",
  "/08-large.jpg.jpeg",
  "/09-large.jpg.jpeg",
];

const Gallery = () => (
  <section className="gallery-section" id="gallery">
    <div className="container">
      <h2 className="gallery-title">GALLERY</h2>
      <div className="underline"></div>
      <p className="gallery-subtitle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit duis sed dapibus
        leonec.
      </p>
      <div className="gallery-grid">
        {galleryImages.map((img, idx) => (
          <div key={idx} className="gallery-item">
            <img src={img} alt={`Gallery ${idx + 1}`} />
            <div className="overlay">
              <span className="project-title">Project Title</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Gallery;
