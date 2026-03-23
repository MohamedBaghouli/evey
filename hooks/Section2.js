import { useState, useEffect } from "react";

const Section2 = (threshold = 0.5, videoSelector = ".background-video1", contentSelector = ".content") => {
  const [isInView, setIsInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

 
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
          } else {
            setIsInView(false);
          }
        });
      },
      { threshold }
    );

    const target = document.querySelector(contentSelector);
    if (target) {
      observer.observe(target); 
    }

    return () => {
      if (target) observer.unobserve(target); 
    };
  }, [threshold, contentSelector]);

  useEffect(() => {
    const videoElement = document.querySelector(videoSelector);
    if (isInView && videoElement) {
      videoElement.currentTime = 0; 
      videoElement.play(); 
    }
  }, [isInView, videoSelector]);

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  return { isInView, isHovered, handleMouseEnter, handleMouseLeave };
};

export default Section2;
