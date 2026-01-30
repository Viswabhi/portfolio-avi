import React from 'react';
import { Code, Palette, Zap, Users } from 'lucide-react';
import { personalInfo } from '../mock';

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient code following best practices'
    },
    {
      icon: Palette,
      title: 'Pixel Perfect',
      description: 'Transforming designs into flawless, responsive user interfaces'
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Optimizing applications for speed and excellent user experience'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working seamlessly with cross-functional teams to deliver results'
    }
  ];

  return (
    <section id="about" className="py-24 bg-white px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-slate-900 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Bio */}
          <div className="space-y-6">
            <p className="text-lg text-slate-600 leading-relaxed">
              {personalInfo.bio}
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              With a strong foundation in React and its ecosystem, I've contributed to building 
              scalable applications that serve thousands of users. I'm passionate about creating 
              intuitive interfaces and solving complex problems with elegant solutions.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              When I'm not coding, I'm exploring new frontend technologies, contributing to open 
              source projects, and sharing knowledge with the developer community.
            </p>

            <div className="flex flex-wrap gap-6 pt-4">
              <div>
                <div className="text-3xl font-bold text-slate-900">3.5+</div>
                <div className="text-sm text-slate-600">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900">15+</div>
                <div className="text-sm text-slate-600">Projects Completed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900">50+</div>
                <div className="text-sm text-slate-600">Components Built</div>
              </div>
            </div>
          </div>

          {/* Right - Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="p-6 bg-slate-50 rounded-xl hover:bg-slate-100 transition-all hover:shadow-md group"
                >
                  <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
