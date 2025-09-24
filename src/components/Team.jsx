export default function Team() {
  return (
    <section id="team" className="section team">
      <h2 className="section-title">MEET THE TEAM</h2>
      <div className="underline"></div>
      <p className="section-title-p">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit duis sed dapibus
        leonec.
      </p>

      <div className="grid-4">
        <div className="team-card">
          <img
            src="/images/01.jpg.jpeg"
            alt="John Doe"
            className="team-photo"
          />
          <h3>John Doe</h3>
          <p>Director</p>
        </div>

        <div className="team-card">
          <img
            src="/images/02.jpg.jpeg"
            alt="Mike Doe"
            className="team-photo"
          />
          <h3>Mike Doe</h3>
          <p>Senior Designer</p>
        </div>

        <div className="team-card">
          <img
            src="/images/03.jpg.jpeg"
            alt="Jane Doe"
            className="team-photo"
          />
          <h3>Jane Doe</h3>
          <p>Senior Designer</p>
        </div>

        <div className="team-card">
          <img
            src="/images/04.jpg.jpeg"
            alt="Karen Doe"
            className="team-photo"
          />
          <h3>Karen Doe</h3>
          <p>Project Manager</p>
        </div>
      </div>
    </section>
  );
}
