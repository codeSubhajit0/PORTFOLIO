import React from "react";

// COMPONENTS
import ProjectCard from "./ProjectCard";

// WORK DETAILS
const works = [
  {
    imgSrc: "/projects/RTFD.png",
    title: "Component Lab",
    color: "#A1EEBD",
    tags: ["Component Library", "NextJS", "TailwindCSS", "Typescript"],
    projectLink: "https://github.com/snippet-labs/COMPONENTLAB",
  },
  {
    imgSrc: "/projects/SAYSOCIAL.png",
    title: "Peer Share",
    color: "#7BD3EA",
    tags: ["File Sharing", "JavaScript", "EJS", "NodeJS", "MongoDB"],
    projectLink: "https://github.com/codeSubhajit0/PEER-SHARE",
  },
  {
    imgSrc: "/projects/TUNES.jpeg",
    title: "Disease-Detection",
    color: "#F6F7C4",
    tags: ["Plant Disease", "Flask", "Python", "Pandas", "Numpy"],
    projectLink: "https://github.com/codeSubhajit0/Disease-Detection-",
  },
  {
    imgSrc: "/projects/BACKDOOR.png",
    title: "Calizer",
    color: "#F6D6D6",
    tags: [
      "Calori Tracker",
      "AI Suggestion",
      "Type Script",
      "Expressjs",
      "MongoDB",
    ],
    projectLink: "https://github.com/codeSubhajit0/CALIZER",
  },
];

const Work = () => {
  return (
    <section className="section" id="work">
      <div className="container">
        <h2 className="headline-two mb-8 revealup">
          Development Projects & Team Contributions
        </h2>
        <div className="grid gap-x-4 gap-y-5 grid-cols-[repeat(auto-fill,_minmax(280px,_1fr))]">
          {works.map(({ imgSrc, title,color, tags, projectLink }, key) => (
            <ProjectCard
              key={key}
              imgSrc={imgSrc}
              title={title}
              color={color}
              tags={tags}
              projectLink={projectLink}
              classes="revealup"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
