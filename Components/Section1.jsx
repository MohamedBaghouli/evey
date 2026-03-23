import "../styles/Section1.css";
import backgroundVideo from "../src/assets/Evey Our Journey in 1 minute.mp4";
import Section2 from "./Section2";
import Section3 from "./Section3";
import Section4 from "./Section4";
import Section5 from "./Section5";
import Section6 from "./Section6";



const Section1 = () => {
  return (
    
      <div className="scroll-container">
        <div className="scroll-section">
          <div className="app">
            <video className="background-video" autoPlay loop muted>
              <source src={backgroundVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>

        <div className="scroll-section">
          <Section2 />
        </div>

        <div className="scroll-section">
          <Section3 />
        </div>
        <div className="scroll-section">
        <Section4 />
        </div>
        <div className="scroll-section">
        <Section5 />
        </div>
        <div className="scroll-section">
        <Section6/>
        </div>
      </div>
 
  );
};

export default Section1;
