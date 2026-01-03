import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="py-16 b-white px-6 md:px-20">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-1-">
        Contact <span className="text-sky-600">Me</span>
      </h2>
      <div className="max-w-2xl mx-auto bg-sky-50 shadow-lg rounded-2xl p-8">
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400"
              type="text"
              placeholder="Enter your name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400"
              type="email"
              placeholder="Enter your emaail"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Massege
            </label>
            <textarea
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400"
              rows="5"
              placeholder="Enter your massege"
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-sky-500 text-white font-medium rounded-lg hover:bg-sky-600 transition"
          >
            Send Massege
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
