import "../styles/Section3.css";
import edit from "../hooks/Section3";
import ticket from "../src/assets/ticket.png";
import ticket1 from "../src/assets/ticket1.png";
import live from "../src/assets/live.png";
import live1 from "../src/assets/live1.png";
import b2b from "../src/assets/b2b.png";
import premium from "../src/assets/premium.png";
import b2b1 from "../src/assets/b2b1.png";
import premium1 from "../src/assets/premium1.png";

const Section3 = () => {
  const { blocksRef, missionRef } = edit(0.2);
  return (
    <section className="features-section">
      <div className="lmission">
        <h2 className="mission-statement" ref={missionRef}>
          “Our mission is to educate, entertain and connect people through green and inclusive events.”
        </h2>
        <hr />
      </div>
      <div className="container">
        {[
          {
            img: live,
            bg: live1,
            title: "Every.live",
            text: "A Self-Serve Freemium events marketplace for Hybrid & Virtual Events",
          },
          {
            img: ticket,
            bg: ticket1,
            title: "Ticketing solutions",
            text: "Complete ticketing solution with payment, check-in management, badging generation",
          },
          {
            img: b2b,
            bg: b2b1,
            title: "B2B matchmaking",
            text: "B2B matchmaking solution that enables easy interactions and leads generation",
          },
          {
            img: premium,
            bg: premium1,
            title: "Premium events",
            text: "Premium events with seamless user experience for hybrid & in-person audiences",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="block"
            ref={(el) => (blocksRef.current[index] = el)}
          >
            <div
              className="top"
              style={{ backgroundImage: `url(${item.bg})` }}
            >
              <img src={item.img} alt={item.title} className="feature-icon" />
            </div>
            <div className="bottom">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Section3;
