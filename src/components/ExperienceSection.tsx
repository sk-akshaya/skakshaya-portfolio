import { Briefcase, Award } from 'lucide-react';

interface ExperienceSectionProps {
  isDark: boolean;
}

export const ExperienceSection = ({ isDark }: ExperienceSectionProps) => {
  const internships = [
    {
      title: 'Data Analytics Intern',
      company: 'Mavenly Edutech',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Data Science Intern',
      company: 'Akarmax',
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Full Stack Intern',
      company: 'Futurik Technology',
      color: 'from-green-500 to-emerald-500',
    },
  ];

  const certifications = [
    { name: 'Python Programming', issuer: 'Simplilearn' },
    { name: 'SQL', issuer: 'Simplilearn' },
    { name: 'HTML Developer', issuer: 'Infosys' },
    { name: 'AI Fundamentals', issuer: 'LinkedIn Learning' },
  ];

  return (
    <div className={`py-20 px-4 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
      <div className="max-w-6xl mx-auto space-y-20">
        <div>
          <div className="text-center space-y-4 mb-12 animate-slide-up">
            <h2 className={`text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Experience
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {internships.map((internship, index) => (
              <div
                key={index}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`group h-full p-6 rounded-xl transition-all duration-300 hover:scale-105 ${isDark ? 'glass-dark hover:bg-gray-700/50' : 'glass hover:bg-white/20'}`}>
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${internship.color} p-2.5 mb-4 group-hover:scale-110 transition-transform`}>
                    <Briefcase className="w-full h-full text-white" />
                  </div>
                  <h3 className={`text-lg font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {internship.title}
                  </h3>
                  <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {internship.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="text-center space-y-4 mb-12 animate-slide-up">
            <h3 className={`text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Certifications
            </h3>
            <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`group p-6 rounded-xl transition-all duration-300 hover:scale-105 text-center ${isDark ? 'glass-dark hover:bg-gray-700/50' : 'glass hover:bg-white/20'}`}>
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 p-2 mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                    <Award className="w-full h-full text-white" />
                  </div>
                  <h4 className={`font-bold text-sm mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {cert.name}
                  </h4>
                  <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {cert.issuer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
