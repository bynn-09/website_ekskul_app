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
import { Card } from "../utils";
export const About = () => {
  const features = [
    {
      title: "Learn by Building",
      desc: "Belajar dari dasar dart dan dilanjut dengan projek membuat app yang sering digunakan.",
      gradients:
        "bg-gradient-to-br from-purple-600/20 to-pink-600/20 p-8 rounded-xl backdrop-blur-sm",
      border: "border border-purple-500/20 text-yellow-400",
      Icons: Zap,
      iconsStyles: "w-12 h-12 text-yellow-400 mb-4"
    },
    {
      title: "Amazing Community",
      desc: "Kami berusaha untuk membentuk komunitas yang terbuka untuk semua orang yang tertarik dengan Mobile App Development.",
      gradients:
        "bg-gradient-to-br from-blue-600/20 to-purple-600/20 p-8 rounded-xl backdrop-blur-sm",
      border: "border border-blue-500/20 text-blue-400",
      Icons: Users,
      iconsStyles: "w-12 h-12 text-blue-400 mb-4"
    },
    {
      title: "Real Impact",
      desc: "Membangun dan mengembangkan skill bekerjasama dengan tim, berkomunikasi, dan problem solving untuk mengembangkan aplikasi mobile.",
      gradients:
        "bg-gradient-to-br from-green-600/30 to-blue-600/20 p-8 rounded-xl backdrop-blur-sm",
      border: "border border-green-500/20 text-green-400",
      Icons: Target,
      iconsStyles: "w-12 h-12 text-green-400 mb-4"
    },
  ];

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
          {features.map((feature, index) => {
            return (
              <Card
                key={index}
                {...feature}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
