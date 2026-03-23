import { useEffect, useRef } from "react";

const Section3 = (threshold = 0.2) => {
  const blocksRef = useRef([]);
  const missionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate");
          } else {
            entry.target.classList.remove("animate");
          }
        });
      },
      { threshold }
    );

    blocksRef.current.forEach((block) => {
      if (block) observer.observe(block);
    });

    if (missionRef.current) {
      observer.observe(missionRef.current);
    }

    return () => {
      blocksRef.current.forEach((block) => {
        if (block) observer.unobserve(block);
      });
      if (missionRef.current) {
        observer.unobserve(missionRef.current);
      }
    };
  }, [threshold]);

  return { blocksRef, missionRef };
};

export default Section3;
