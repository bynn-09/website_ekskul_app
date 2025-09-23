import { useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X, Code, Smartphone, Users, Calendar, Github, Instagram, Mail, ChevronRight, Star, Zap, Target, Lightbulb } from 'lucide-react';
import '../starfield.css';
export const Hero = () => {
  const navigate = useNavigate();

  const handleScroll = (e, id) => {
    e.preventDefault();
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  }
  return (
  <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/30 to-blue-600/20 animate-none"></div>
        <div className="container mx-auto px-6 text-center z-10">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-">
              Build The Future
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300">
              Join the coolest app development club and turn your ideas into reality
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4 rounded-lg font-semibold text-white hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 flex items-center justify-center cursor-pointer" onClick={() => navigate('/register')}>
                Join Our Club <ChevronRight className="ml-2 w-5 h-5" />
              </button>
              <a className="border border-purple-400 px-8 py-4 rounded-lg font-semibold text-purple-400 hover:bg-purple-400 hover:text-white transition-all duration-300 cursor-pointer"href="#" onClick={(e) => handleScroll(e, 'projects')}>
                View Projects
              </a>
            </div>
          </div>
        </div>
      </section>
  );
};
