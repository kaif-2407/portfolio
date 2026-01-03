import React from "react";
import {
  SiGithub,
  SiGit,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiBootstrap,
} from "react-icons/si";

const Skills = () => {
  const skills = [
    { name: "GitHub", icon: <SiGithub className="text-5xl text-gray-800" /> },
    { name: "Git", icon: <SiGit className="text-5xl text-red-500" /> },
    {
      name: "JavaScript",
      icon: <SiJavascript className="text-5xl text-yellow-500" />,
    },
    { name: "React", icon: <SiReact className="text-5xl text-sky-500" /> },
    {
      name: "Tailwind",
      icon: <SiTailwindcss className="text-5xl text-cyan-500" />,
    },
    {
      name: "Bootstrap",
      icon: <SiBootstrap className="text-5xl text-purple-600" />,
    },
  ];

  return (
    <section id="skills" className="py-16 bg-sky-50 px-6 md:px-20">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
        My <span className="text-sky-600">Skills</span>
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 max-w-5xl mx-auto ">
        {skills.map((skill, index) => (
          <div className="flex flex-col items-center bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition">
            {skill.icon}
            <p className="mt-3 font-medium text-gray-700">{skill.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
