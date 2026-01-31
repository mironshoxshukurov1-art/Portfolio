import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import { config } from "../config";

gsap.registerPlugin(ScrollTrigger);

const Work = () => {
  useEffect(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      if (box.length === 0) return;
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    // Clean up
    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {[
            {
              id: 1,
              title: "Portfolio Website",
              category: "Frontend",
              technologies: "React,  TailwindCSS, Framer Motion",
              image: "/images/project-1.webp",
            },
            {
              id: 2,
              title: "E-commerce Store",
              category: "Frontend",
              technologies: "React,  TailwindCSS, REST API",
              image: "/images/project-2.webp",
            },
            {
              id: 3,
              title: "Landing Page",
              category: "Frontend",
              technologies: "React, CSS, Responsive Design",
              image: "/images/project-3.webp",
            },
            {
              id: 4,
              title: "Dashboard UI",
              category: "Frontend",
              technologies: "React, JavaScript, TailwindCSS",
              image: "/images/project-4.webp",
            },
            {
              id: 5,
              title: "Interactive Blog",
              category: "Frontend",
              technologies: "Next.js, React,  TailwindCSS",
              image: "/images/project-5.webp",
            },
          ].map((project, index) => (
            <div className="work-box" key={project.id}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>
                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.technologies}</p>
              </div>
              <WorkImage image={project.image} alt={project.title} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
