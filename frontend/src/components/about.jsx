import { Menu, X, Code, Smartphone, Users, Calendar, Github, Instagram, Mail, ChevronRight, Star, Zap, Target, Lightbulb } from 'lucide-react';
export const About = () => {
    return (
        <section id="about" className="py-20 bg-slate-800/20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Why DevClub?</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We're not just another coding club. We build real apps, solve real problems, and have real fun while doing it.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-1 gap-8">
            <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 p-8 rounded-xl backdrop-blur-sm border border-purple-500/20 hover:transform hover:scale-105 transition-all duration-300">
              <Zap className="w-12 h-12 text-yellow-400 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Learn by Building</h3>
              <p className="text-gray-300">Belajar dari dasar dart dan dilanjut dengan projek membuat app yang sering digunakan.</p>
            </div>

            <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 p-8 rounded-xl backdrop-blur-sm border border-blue-500/20 hover:transform hover:scale-105 transition-all duration-300">
              <Users className="w-12 h-12 text-blue-400 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Amazing Community</h3>
              <p className="text-gray-300">Kami berusaha untuk membentuk komunitas yang terbuka untuk semua orang yang tertarik dengan Mobile App Development.</p>
            </div>

            <div className="bg-gradient-to-br from-green-600/30 to-blue-600/20 p-8 rounded-xl backdrop-blur-sm border border-green-500/20 hover:transform hover:scale-105 transition-all duration-300">
              <Target className="w-12 h-12 text-green-400 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Real Impact</h3>
              <p className="text-gray-300">Membangun dan mengembangkan skill bekerjasama dengan tim, berkomunikasi, dan problem solving untuk mengembangkan aplikasi mobile.</p>
            </div>
          </div>
        </div>
      </section>
    );
};