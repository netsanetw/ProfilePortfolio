import React from "react";
import { faCode, faMobileAlt, faBolt } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Skills = () => {
  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Skills
        </h2>
        <p className="text-lg text-gray-400 max-w-3xl mx-auto mb-16">
          Specialized in front-end development with a focus on React ecosystem
        </p>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Card 1 */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 hover:bg-slate-800/80 hover:border-cyan-500/50 transition-all duration-300 group">
            <div className="w-16 h-16 bg-cyan-500/10 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-cyan-500/20 transition">
              <FontAwesomeIcon icon={faCode} className="text-cyan-400 text-3xl" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-3">
              React Development
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Building modern, responsive web applications with React and TypeScript
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 hover:bg-slate-800/80 hover:border-cyan-500/50 transition-all duration-300 group">
            <div className="w-16 h-16 bg-cyan-500/10 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-cyan-500/20 transition">
              <FontAwesomeIcon icon={faMobileAlt} className="text-cyan-400 text-3xl" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-3">
              Responsive Design
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Ensuring seamless experience across all devices and screen sizes
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 hover:bg-slate-800/80 hover:border-cyan-500/50 transition-all duration-300 group">
            <div className="w-16 h-16 bg-cyan-500/10 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-cyan-500/20 transition">
              <FontAwesomeIcon icon={faBolt} className="text-cyan-400 text-3xl" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-3">
              Performance
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Optimizing applications for speed and efficiency
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;