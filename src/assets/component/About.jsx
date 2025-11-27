import React from "react";
import { faMusic, faHeart } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const About = () => {
  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Beyond code, I find inspiration in music, creativity, and faith.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Hobbies Section */}
          <div>
            <h3 className="text-3xl font-bold mb-6 text-center lg:text-left">
              Hobbies
            </h3>

            <div className="space-y-6">
              {/* Music Card */}
              <div className="bg-slate-800/40 backdrop-blur-md border border-slate-700 rounded-2xl p-6 hover:bg-slate-800/60 hover:border-cyan-500/40 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cyan-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <FontAwesomeIcon icon={faMusic} className="text-cyan-400 text-xl" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-2">Music</h4>
                    <p className="text-gray-300 leading-relaxed text-sm">
                      A source of creativity and relaxation. Music is my creative outlet and a constant source of inspiration. It helps me think differently, relax after intense coding sessions, and brings balance to my life.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Gratitude Section */}
          <div className="flex flex-col justify-center">
            <div className="text-center lg:text-left mb-8">
              <div className="w-20 h-20 bg-cyan-500/10 rounded-full flex items-center justify-center mx-auto lg:mx-0 mb-6">
                <FontAwesomeIcon icon={faHeart} className="text-cyan-400 text-4xl" />
              </div>
              <h3 className="text-4xl font-bold mb-4">Gratitude</h3>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Above all, I am deeply grateful to God for the talents, opportunities, and blessings that have shaped my journey. Every achievement is a testament to His grace and guidance.
            </p>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-20 text-gray-500 text-sm">
          © 2025 Portfolio. Built with React & TypeScript
          <br />
          Open to opportunities and collaborations
        </div>
      </div>
    </section>
  );
};

export default About;