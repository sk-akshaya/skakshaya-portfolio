import { Code, Database, Brain, Globe, Award, BookOpen } from 'lucide-react';

interface AboutSectionProps {
  isDark: boolean;
}

export const AboutSection = ({ isDark }: AboutSectionProps) => {
  const skills = [
    { name: 'Python', icon: Code, color: 'from-blue-500 to-cyan-500' },
    { name: 'SQL', icon: Database, color: 'from-green-500 to-emerald-500' },
    { name: 'AI/ML', icon: Brain, color: 'from-purple-500 to-pink-500' },
    { name: 'Web Dev', icon: Globe, color: 'from-orange-500 to-red-500' },
    { name: 'Data Analytics', icon: Award, color: 'from-indigo-500 to-blue-500' },
    { name: 'Problem Solving', icon: BookOpen, color: 'from-teal-500 to-green-500' },
  ];

  const timeline = [
    {
      year: '2022-2026',
      title: 'B.Tech AI & Data Science',
      institution: 'Syed Ammal Engineering College',
      details: 'CGPA: 8.53',
    },
  ];

  return (
    <div className={`min-h-screen py-20 px-4 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
      <div className="max-w-6xl mx-auto space-y-20">
        <div className="text-center space-y-4 animate-slide-up">
          <h2 className={`text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            About Me
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className={`rounded-2xl p-8 md:p-12 ${isDark ? 'glass-dark' : 'glass'}`}>
          <p className={`text-lg leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            Detail-oriented Python Developer and Data Analyst with hands-on experience in Python, SQL, data analysis, dashboard creation, and web development. Passionate about building data-driven applications and solving real-world problems using AI and analytics.
          </p>
        </div>

        <div className="space-y-12">
          <div>
            <h3 className={`text-3xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Technical Skills
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <div
                    key={index}
                    className={`group p-6 rounded-xl transition-all duration-300 hover:scale-105 cursor-pointer ${isDark ? 'glass-dark hover:bg-gray-700/50' : 'glass hover:bg-white/20'}`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${skill.color} p-2.5 mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-full h-full text-white" />
                    </div>
                    <h4 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {skill.name}
                    </h4>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className={`text-3xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Education
            </h3>
            <div className="space-y-6">
              {timeline.map((item, index) => (
                <div key={index} className="flex gap-4 animate-slide-left" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="flex flex-col items-center">
                    <div className={`w-4 h-4 rounded-full ${isDark ? 'bg-purple-500' : 'bg-blue-500'}`}></div>
                    <div className={`w-1 h-20 ${isDark ? 'bg-gray-700' : 'bg-gray-300'}`}></div>
                  </div>
                  <div className={`rounded-lg p-6 ${isDark ? 'glass-dark' : 'glass'}`}>
                    <p className="text-sm font-semibold text-purple-500">{item.year}</p>
                    <h4 className={`text-xl font-bold mt-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {item.title}
                    </h4>
                    <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {item.institution}
                    </p>
                    <p className={`text-sm mt-2 ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                      {item.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
