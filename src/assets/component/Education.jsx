import React from "react";
import { faGraduationCap } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Education = () => {
  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Section Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Education
        </h2>
        <p className="text-lg text-gray-400 mb-16">
          Academic background and qualifications
        </p>

        {/* Education Card */}
        <div className="bg-slate-800/40 backdrop-blur-md border border-slate-700 rounded-2xl p-8 hover:bg-slate-800/60 hover:border-cyan-500/40 transition-all duration-300 shadow-2xl">
          <div className="flex items-start gap-6">
            {/* Icon */}
            <div className="w-14 h-14 bg-cyan-500/20 rounded-full flex items-center justify-center flex-shrink-0">
              <FontAwesomeIcon icon={faGraduationCap} className="text-cyan-400 text-2xl" />
            </div>

            {/* Content */}
            <div className="text-left">
              <h3 className="text-2xl font-bold text-white mb-1">
                Software Engineering
              </h3>
              <p className="text-cyan-400 font-medium mb-4">
                Addis Ababa University
              </p>
              <p className="text-gray-300 leading-relaxed">
                Comprehensive education in software development, algorithms, data structures, and modern web technologies. 
                Focus on practical application and industry-ready skills.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;