import "../styles/Section4.css";
import logo from "../src/assets/evey-live-logo.png";
import { Container, Box } from "@mui/material";
import fleche from "../src/assets/fleche-courbe.png";

const Section4 = () => {
  return (
    <Box className="section4">
      <Container className="section4-container">
        {/* Left Content */}
        <Box className="left-content">
          <img src={logo} alt="Evey Live Logo" className="logo" />
          <h1>Find Events to Learn, Celebrate & Connect with like-minded People</h1>
          <p>
          An all-in-one solution for small and medium events, empowering anyone to effortlessly create their own events through a user-friendly self-service platform.
          </p>
          
        </Box>
        

        {/* Right Content */}
        <Box className="right-content">
         
          <ul className="features-list">
            <li>✅ Unlimited parallel sessions and breakout rooms for seamless group interactions</li>
            <li>✅ Live video and audio streaming for integrating pre-registered videos and live mixing</li>
            <li>✅ Accessibility features including multiple access points and backstage areas for speaker preparation</li>
            <li>✅ Live audio translations for multilingual audiences to enhance inclusivity</li>
            <li>✅ Real-time reporting capabilities for tracking event metrics and managing participants</li>
            <li>✅ Data-driven decision-making for future event planning and improvements</li>
          </ul>
          <Box className="ezouz">
          <img src={fleche} alt="Fleche" className="fleche"/>
        
          <button className="demo-button">Request Demo</button>
          </Box>
        </Box>
      </Container>

      {/* Video iframe below the content boxes */}
      <Box className="video-container">
        <iframe
          className="youtube-video"
          src="https://www.youtube.com/embed/RO_9vahtTTs?feature=shared"
          title="Evey.live Demo"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
        <div>
          <p></p>
        </div>
      </Box>
    </Box>
  );
};

export default Section4;
