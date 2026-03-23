import "../styles/Section2.css";
import backgroundVideo1 from "../src/assets/Evey.live Create & monetize in-person & virtual Events (online-video-cutter.com).mp4";
import image1 from "../src/assets/eb299a2d-9583-4883-a197-90cef5b2b94b.png";
import zarafaimg from "../src/assets/zarafasvg.svg";
import arrow from "../src/assets/arrow.png";
import edit from "../hooks/Section2";


const Section2 = () => {

    const {
        isInView,
        isHovered,
        handleMouseEnter,
        handleMouseLeave,
      } = edit(0.5, ".background-video1", ".content");
    

    return (
        <div className="app1">
          <video className="background-video1" autoPlay muted>
            <source src={backgroundVideo1} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className={`content ${isInView ? "animate" : ""}`}>
  <div className="content-body">
    <div>
      <h1>Integrated Hybrid & Virtual Event Platforms</h1>
      <p>
        Embark on a journey of discovery with our integrated hybrid and
        virtual event platform! Experience seamless connectivity and
        immersive professional development opportunities tailored to your
        needs. Elevate your experiences, connect with like-minded
        individuals, and unlock endless possibilities. Join us and step
        into the future of events today!
      </p>
      <p>
      <div className="button-container">
              <button className="btn btn-primary" onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}>Get Started</button>
              <button className="btn btn-secondary" onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}>Request Demo</button>
                    
      </div>
      <div className="arrow"><img src={arrow} alt="" /></div>
      </p>
    </div>
    <div className="hr-container">
      <div className="img1">
      <img src={image1} alt="hr" /></div>
      <div className={`img2 ${isHovered ? "animate" : ""}`} >
      <img src={zarafaimg} alt="hr" /></div>
      
    </div>
    
  </div>
</div>
        </div>
    );
};


export default Section2;