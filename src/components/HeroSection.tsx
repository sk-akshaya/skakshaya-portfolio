import { useTypewriter } from '../hooks/useTypewriter';
import { ArrowRight, Github, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HeroSectionProps {
  isDark: boolean;
}

export const HeroSection = ({ isDark }: HeroSectionProps) => {
  const displayedText = useTypewriter('Python Developer | Data Analyst | AI Enthusiast | Designer', 50);

  return (
    <div className={`min-h-screen flex items-center justify-center pt-20 px-4 ${isDark ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' : 'bg-gradient-to-br from-blue-50 via-white to-purple-50'}`}>
      <div className="max-w-5xl mx-auto text-center space-y-8 animate-fade-in">
        <div className="inline-block">
          <div className={`w-32 h-32 rounded-full mx-auto mb-8 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-1 animate-pulse`}>
            <div className={`w-full h-full rounded-full flex items-center justify-center text-4xl font-bold ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
              SA
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h1 className={`text-5xl sm:text-6xl md:text-7xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            SK Akshaya
          </h1>
          <div className={`text-xl sm:text-2xl md:text-3xl h-12 ${isDark ? 'text-purple-400' : 'text-blue-600'} font-semibold`}>
            {displayedText}
            <span className="animate-blink">|</span>
          </div>
          <p className={`text-lg max-w-2xl mx-auto leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Passionate about building data-driven applications and solving real-world problems using AI and analytics.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105"
          >
            View Projects <ArrowRight size={20} />
          </Link>
          <a
            href="mailto:skakshaya05@gmail.com"
            className={`inline-flex items-center gap-2 px-8 py-4 rounded-lg font-semibold transition-all duration-300 ${isDark ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
          >
            <Mail size={20} /> Get in Touch
          </a>
        </div>

        <div className="flex justify-center gap-6 pt-8">
          <a href="https://github.com/sk-akshaya" target="_blank" rel="noopener noreferrer" className={`p-3 rounded-full transition-all duration-300 hover:scale-110 ${isDark ? 'bg-gray-800 text-white hover:bg-purple-600' : 'bg-gray-200 text-gray-800 hover:bg-blue-500 hover:text-white'}`}>
            <Github size={24} />
          </a>
        </div>

        <div className="pt-12 animate-bounce">
          <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </div>
  );
};
