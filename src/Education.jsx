import React from "react";

const Education = () => {
  const education = [
    {
      year: "2018",
      title: "High School",
      institution: "Jawahar Navodaya Vidyalaya",
      description: "Completed high school with strong foundation in science",
      percentage: "82.6%",
    },
    {
      year: "2020",
      title: "Intermediate",
      institution: "Jawahar Navodaya Vidyalaya",
      description:
        "Specialized in science stream with excellent academic performance.",
      percentage: "85%",
    },
    {
      year: "2024",
      title: "Bachelor’s Degree in Information Technology",
      institution: "Himalayan Institute of Technology, Deharadn",
      description: "Completing Bsc.IT in with focus on web development.",
      sgpa: "8.07",
    },
  ];

  return (
    <section id="education" className="py-16 bg-white px-6 md:px-20">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
        My <span className="text-sky-600">Education</span>
      </h2>
      <div>
        <div>
          {education.map((edu, index) => (
            <div
              key={index}
              className={`mb-10 flex flex-col md:flex-row items-start ${
                index % 2 === 0 ? "md:justify-start" : "md:justify-end"
              }`}
            >
              <div
                className={`relative bg-sky-50 shadow-md rounded-xl p-6 w-full md:w-[45%] ${
                  index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                }`}
              >
                <div className="absolute -left-8 md:-left-5 top-6 w-6 h-6 rounded-full bg-sky-500 border-4 border-white shadow-md md:hidden"></div>

                <h3 className="text-xl font-semibold text-gray-800">
                  {edu.title}
                </h3>
                <span className="text-sm text-sky-600 font-medium">
                  {edu.institution}
                </span>
                <p className="text-gray-600 mt-2 text-sm">{edu.description}</p>

                {edu.percentage && (
                  <p className="text-sm text-gray-700 mt-2">
                    <span className="font-semibold">Percentage:</span>{" "}
                    {edu.percentage}
                  </p>
                )}
                {edu.sgpa && (
                  <p className="text-sm text-gray-700 mt-2">
                    <span className="font-semibold">SGPA:</span> {edu.sgpa}
                  </p>
                )}

                <p className="text-xs text-gray-400 mt-2">
                  Completed in :{edu.year}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
