import React from 'react';
import { skills } from '../mock';

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-slate-50 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Skills & Technologies
          </h2>
          <div className="w-20 h-1 bg-slate-900 mx-auto mb-6" />
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern web applications
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skillGroup) => (
            <div
              key={skillGroup.id}
              className="bg-white rounded-xl p-8 hover:shadow-xl transition-all border border-slate-100 hover:border-slate-200 group"
            >
              <h3 className="text-xl font-semibold text-slate-900 mb-6 group-hover:text-slate-700 transition-colors">
                {skillGroup.category}
              </h3>
              <div className="space-y-3">
                {skillGroup.items.map((skill, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 group/item"
                  >
                    <div className="w-2 h-2 bg-slate-900 rounded-full group-hover/item:scale-150 transition-transform" />
                    <span className="text-slate-700 group-hover/item:text-slate-900 transition-colors">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Tech Stack Badges */}
        <div className="mt-16 text-center">
          <p className="text-sm text-slate-500 mb-4">Also experienced with</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Figma', 'Postman', 'VS Code', 'Chrome DevTools', 'npm/yarn', 'Vercel'].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-white border border-slate-200 rounded-full text-sm text-slate-600 hover:border-slate-900 hover:text-slate-900 transition-all"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
