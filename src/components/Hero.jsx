import React from 'react';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from './ui/button';
import { personalInfo } from '../mock';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-white px-6 pt-20">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block">
                <span className="text-sm font-semibold text-slate-600 bg-slate-100 px-4 py-2 rounded-full">
                  {personalInfo.experience} of Experience
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight">
                {personalInfo.name}
              </h1>
              <h2 className="text-2xl md:text-3xl text-slate-600 font-light">
                {personalInfo.title}
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                {personalInfo.tagline}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => scrollToSection('projects')}
                className="bg-slate-900 text-white hover:bg-slate-800 transition-all group"
                size="lg"
              >
                View My Work
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </Button>
              <Button
                onClick={() => scrollToSection('contact')}
                variant="outline"
                size="lg"
                className="border-slate-300 text-slate-900 hover:bg-slate-50"
              >
                Get In Touch
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-100 rounded-full text-slate-700 hover:bg-slate-200 hover:text-slate-900 transition-all hover:scale-110"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-100 rounded-full text-slate-700 hover:bg-slate-200 hover:text-slate-900 transition-all hover:scale-110"
              >
                <Github size={20} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-3 bg-slate-100 rounded-full text-slate-700 hover:bg-slate-200 hover:text-slate-900 transition-all hover:scale-110"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Right Content - Abstract Design */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-full h-[500px]">
              {/* Animated geometric shapes */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="w-72 h-72 border-2 border-slate-300 rounded-full animate-spin-slow" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 border-2 border-slate-400 rounded-full animate-spin-reverse" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-slate-900 rounded-full" />
                
                {/* Floating tech badges */}
                <div className="absolute -top-8 left-0 bg-white shadow-lg rounded-lg px-4 py-2 text-sm font-semibold text-slate-900 animate-float">
                  React.js
                </div>
                <div className="absolute top-0 -right-8 bg-white shadow-lg rounded-lg px-4 py-2 text-sm font-semibold text-slate-900 animate-float-delayed">
                  TypeScript
                </div>
                <div className="absolute -bottom-8 right-0 bg-white shadow-lg rounded-lg px-4 py-2 text-sm font-semibold text-slate-900 animate-float">
                  Tailwind
                </div>
                <div className="absolute bottom-0 -left-8 bg-white shadow-lg rounded-lg px-4 py-2 text-sm font-semibold text-slate-900 animate-float-delayed">
                  Next.js
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
