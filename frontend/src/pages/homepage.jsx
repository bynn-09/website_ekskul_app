import React, { useState, useEffect } from "react";
import { Hero, Navbar, About, Footer } from "../components/utils";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Code,
  Smartphone,
  Users,
  Calendar,
  Github,
  Instagram,
  Mail,
  ChevronRight,
  Star,
  Zap,
  Target,
  Lightbulb,
} from "lucide-react";
import "../components/starfield.css";
import { project_pictures } from "./picture.project.js";
const AppDevClubWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const events = [
    {
      date: "2025-09-15",
      title: "Workshop: React Native Basics",
      type: "Workshop",
    },
    {
      date: "2025-09-22",
      title: "Hackathon: Build in 24 Hours",
      type: "Competition",
    },
    {
      date: "2025-10-05",
      title: "Tech Talk: AI in Mobile Apps",
      type: "Seminar",
    },
  ];
  return (
    <div className="starfield relative min-h-screen flex flex-col bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white ">
      {/* Navigation */}
      <Navbar />
      <div className="flex-1">
      {/* Hero Section */}
      <Hero />
      {/* About Section */}
      <About />

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="container mx-auto px-6 ">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our Projects
            </h2>
            <p className="text-xl text-gray-300">
              Check out what we've been building
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 ">
            {project_pictures.map((project) => (
              <div
                key={project.id}
                className="bg-gradient-to-r from-purple-600/10 to-blue-600/10 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300 "
              >
                <img
                  src={project.src}
                  alt={project.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-300">This is a project description.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Events Section */}
      <section id="events" className="py-20 bg-slate-800/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Upcoming Events
            </h2>
            <p className="text-xl text-gray-300">
              Don't miss out on these amazing opportunities
            </p>
          </div>
          <div className="max-w-4xl mx-auto space-y-6">
            {events.map((event, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-purple-600/10 to-blue-600/10 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between hover:transform hover:scale-[1.02] transition-all duration-300"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    <Calendar className="w-5 h-5 text-purple-400" />
                    <span className="text-purple-400 font-medium">
                      {event.date}
                    </span>
                    <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                      {event.type}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold">{event.title}</h3>
                </div>
                <button className="mt-4 md:mt-0 bg-purple-500 hover:bg-purple-600 px-6 py-2 rounded-lg transition-colors">
                  Register
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Us Section */}
      <section id="join" className="py-20">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Join?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Whether you're a complete beginner or an experienced developer,
              there's a place for you in our community.
            </p>

            <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-sm border border-purple-500/20 rounded-xl p-8 mb-8">
              <h3 className="text-2xl font-bold mb-4">What You'll Get:</h3>
              <div className="grid md:grid-cols-2 gap-4 text-left">
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-yellow-400" />
                  <span>Belajar coding setiap minggunya</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-yellow-400" />
                  <span>Mendapat Pengajaran dari senior developer</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-yellow-400" />
                  <span>Pengalaman dari projek real</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-yellow-400" />
                  <span>Memperluas relasi</span>
                </div>
              </div>
            </div>

            <button className="bg-gradient-to-r from-purple-500 to-pink-500 px-12 py-4 rounded-lg font-semibold text-white text-lg hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105">
              Join DevClub Now!
            </button>
          </div>
        </div>
      </section>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default AppDevClubWebsite;
