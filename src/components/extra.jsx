Add similar sections for .features, .services, .gallery, etc.

/* Heading */
.features-title {
  font-family: "Raleway", sans-serif;
  font-weight: 700;
  font-size: 32px;
  color: #222;
  margin-bottom: 8px;
}

/* Blue line under the heading */
.underline {
  width: 60px;
  height: 4px;
  background: #4a8bff;
  margin: 0 auto 40px;
  border-radius: 2px;
}

/* 4-column grid on large screens, responsive below */
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 40px;
  max-width: 1100px;
  margin: 0 auto;
}

.feature {
  padding: 10px 20px;
}

/* Circle icon with gradient + shadow */
.feature-icon {
  width: 100px;
  height: 100px;
  margin: 0 auto 20px;
  background: linear-gradient(135deg, #5a8bff, #6f73ff);
  color: #fff;
  font-size: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.1);
}

.feature h3 {
  font-family: "Raleway", sans-serif;
  font-weight: 700;
  font-size: 20px;
  color: #222;
  margin-bottom: 12px;
}

.feature p {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen,
    Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif;
  font-weight: 300;
  font-size: 16px;
  line-height: 26px;
  color: #555;
}

.section {
  padding: 80px 20px;
  text-align: center;
}
.section-title {
  font-size: 2rem;
  margin-bottom: 40px;
}

.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}
.grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
}
.grid-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 15px;
}

.feature-card,
.service-card,
.testimonial-card,
.team-card {
  background: #fff;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.contact-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 40px;
  max-width: 1000px;
  margin: auto;
}

.contact-form input,
.contact-form textarea {
  width: 100%;
  margin-bottom: 15px;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
}