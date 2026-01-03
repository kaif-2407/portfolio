import React from "react";
import Kaif from "../assets/kaif.png";

const About = () => {
  return (
    <section
      id="about"
      className="py-16 bg-white px-6 md:px-20 flex flex-col md:flex-row items-center"
    >
      <div className="w-40 h-40 md:w-60 md:h-60 mb-6 md:mb-0">
        <img
          className="w-full h-full object-contain rounded-full shadow-lg border-2 border-sky-300"
          src={Kaif}
          alt=""
        />
      </div>
      <div className="md:ml-10 text-center md:text-left">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          About <span className="text-sky-600">Me</span>
        </h2>
        <p className="text-gray-600 max-w-2xl leading-relaxed">
          I'm a...
          <span className="font-semibold text-sky-500">
            Frontend Developer with a passion for creating responsive, modern,
            and user-friendly web applications. Skilled in technologies like...
          </span>
          <span className="font-medium">
            React, JavaScript, Tailwind CSS, Bootstrap{" "}
          </span>
          and always eager to learn new tools and frameworks. <br />I love
          transforming ideas into beautiful digital experiences.
        </p>
      </div>
    </section>
  );
};

export default About;
