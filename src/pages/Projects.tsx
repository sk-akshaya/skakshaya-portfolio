import { ProjectCard } from '../components/ProjectCard';

interface ProjectsProps {
  isDark: boolean;
}

export const Projects = ({ isDark }: ProjectsProps) => {
  const allProjects = [
    
    {
      id: 'social-media-dashboard',
      title: 'Social Media Engagement Dashboard',
      description: 'Comprehensive data analysis and visualization of Instagram & YouTube engagement metrics with actionable insights.',
      tags: ['Data Analytics', 'Visualization', 'Dashboard', 'Python', 'Pandas'],
    },
    {
      id: 'career-guidance',
      title: 'Career Guidance Path Finder',
      description: 'AI-powered web app that recommends career paths, provides roadmaps, generates resumes, includes chatbot and interview prep.',
      tags: ['Python', 'Streamlit', 'AI', 'NLP', 'Chatbot'],
    
    },
    {
      id: 'college-website',
      title: 'College Website Development',
      description: 'Responsive and modern college website with improved UI/UX for enhanced user experience.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Responsive', 'UI/UX'],
    },
  ];

  return (
    <div className={`min-h-screen py-20 px-4 pt-32 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16 animate-slide-up">
          <h1 className={`text-5xl md:text-6xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            All Projects
          </h1>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {allProjects.map((project, index) => (
            <div key={project.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <ProjectCard {...project} isDark={isDark} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
