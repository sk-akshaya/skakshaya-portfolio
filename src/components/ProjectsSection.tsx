import { ProjectCard } from './ProjectCard';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ProjectsSectionProps {
  isDark: boolean;
}

export const ProjectsSection = ({ isDark }: ProjectsSectionProps) => {
  const projects = [
    
    {
      id: 'social-media-dashboard',
      title: 'Social Media Engagement Dashboard',
      description: 'Comprehensive data analysis and visualization of Instagram & YouTube engagement metrics with actionable insights.',
      tags: ['Data Analytics', 'Visualization', 'Dashboard'],
    },
    {
      id: 'career-guidance',
      title: 'Career Guidance Path Finder',
      description: 'AI-powered web app that recommends career paths, provides roadmaps, generates resumes, includes chatbot and interview prep.',
      tags: ['Python', 'Streamlit', 'AI', 'NLP'],
    
    },
    {
      id: 'college-website',
      title: 'College Website Development',
      description: 'Responsive and modern college website with improved UI/UX for enhanced user experience.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Responsive'],
    },
  ];

  return (
    <div className={`min-h-screen py-20 px-4 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 animate-slide-up">
          <h2 className={`text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Featured Projects
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Explore my latest work and innovative solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div key={project.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <ProjectCard {...project} isDark={isDark} />
            </div>
          ))}
        </div>

        <div className="text-center pt-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105"
          >
            View All Projects <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
};
