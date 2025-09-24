import React from "react";

const testimonials = [
  {
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed dapibus leo nec ornare diam sedasd commodo nibh ante facilisis bibendum dolor feugiat at.",
    name: "John Doe",
    avatar: "/01.jpg.jpeg",
  },
  {
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed dapibus leo nec ornare diam sedasd commodo nibh ante facilisis bibendum dolor feugiat at.",
    name: "Johnathan Doe",
    avatar: "/02.jpg.jpeg",
  },
  {
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed dapibus leo nec ornare diam sedasd commodo nibh ante facilisis bibendum dolor feugiat at.",
    name: "John Doe",
    avatar: "/03.jpg.jpeg",
  },
  {
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed dapibus leo nec ornare diam sedasd commodo nibh ante facilisis bibendum dolor feugiat at.",
    name: "Jane Doe",
    avatar: "/04.jpg.jpeg",
  },
  {
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed dapibus leo nec ornare diam sedasd commodo nibh ante facilisis bibendum dolor feugiat at.",
    name: "Alice Smith",
    avatar: "/05.jpg.jpeg",
  },
  {
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed dapibus leo nec ornare diam sedasd commodo nibh ante facilisis bibendum dolor feugiat at.",
    name: "Bob Johnson",
    avatar: "/06.jpg.jpeg",
  },
];

const Testimonials = () => (
  <section id="testimonials" className="testimonials">
    <div className="container">
      <h2 className="section-title">WHAT OUR CLIENTS SAY</h2>
      <div className="underline"></div>
      <div className="testimonials-grid">
        {testimonials.map((testimonial, index) => (
          <div className="testimonial-card" key={index}>
            <img
              src={testimonial.avatar}
              alt={testimonial.name}
              className="author-avatar"
            />
            <div className="testimonial-content">
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">- {testimonial.name}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
