import React from "react";
import Kaif from "../assets/kaif.png";

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col-reverse md:flex-row items-center justify-center bg-gradient-to-r from-sky-50 to-sky-100 px-6 md:px-20">
      <div className="text-center md:text-left md:mr-10">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800">
          Hi,I'm <span className="text-sky-600">Kaif</span>
        </h1>
        <p className="mt-4 text-lg md:text-2xl text-gray-600">
          I am a{" "}
          <span className="font-semibold text-sky-500">Frontend Developer</span>
        </p>
        <p className="mt-3 text-gray-500 max-w-md mx-auto md:mx-0">
          Passionate about building beautiful, responsive, and user-friendly web
          applications.
        </p>
      </div>
      <div className="w-64 h-64 md:h-[28rem] mb-6 md:w-96 md:mb-0 mt-5 ">
        <img
          className="w-full h-full object-contain rounded"
          src={Kaif}
          alt="Profile"
        />
      </div>
    </section>
  );
};

export default Hero;
