import React from "react";
import Ecommerce from "./assets/ecommerce.png";
import Expenses from "./assets/expenses.png";
import Memory from "./assets/memory.png";

const Projects = () => {
  const projects = [
    {
      title: "E-commerce Website",
      image: Ecommerce,
      demo: "https://shoppingsiteby.netlify.app/",
      code: "https://github.com/kaif-2407/Shopping-e-commerce-",
    },
    {
      title: "Expense Tracker",
      image: Expenses,
      demo: "https://fastidious-daffodil-64c3f8.netlify.app/",
      code: "https://github.com/kaif-2407/expense-tracker",
    },
    {
      title: "memorygame",
      image: Memory,
      demo: "https://memorygamesflipperscardsw.netlify.app/",
      code: "https://github.com/kaif-2407/memory-Game",
    },
  ];

  return (
    <section id="projects" className="py-16 bg-sky-50 px-6 md:px-20">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
        My <span className="text-sky-600">Projects</span>
      </h2>

      {/* Projects Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-contain"
            />
            <div className="p-5 flex flex-col items-center">
              <h3 className="text-lg font-semibold text-gray-800">
                {project.title}
              </h3>
              <div className="mt-4 flex space-x-4">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition"
                >
                  Demo
                </a>
                <a
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-900 transition"
                >
                  Source Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
