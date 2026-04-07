import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Github, ExternalLink, Code2, Zap, Target } from 'lucide-react';
import collegeImg from '../assests/college.jpg';
interface ProjectDetailProps {
  isDark: boolean;
}

const projectsData: Record<string, any> = {
  'career-guidance': {
    title: 'Career Guidance Path Finder',
    tagline: 'AI-Powered Career Navigation & Resume Generation',
    featured: true,
    image: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'An intelligent web application that leverages AI and machine learning to guide students through career exploration and professional development.',
    longDescription: 'Career Guidance Path Finder is a comprehensive AI-powered platform designed to help students and job seekers navigate their career paths effectively. The application uses advanced NLP and machine learning algorithms to analyze user preferences, skills, and aspirations to provide personalized career recommendations.',
    problem: 'Many students struggle to identify suitable career paths aligned with their skills and interests. They lack access to comprehensive career guidance, professional resume templates, and interview preparation resources.',
    solution: 'Built a Streamlit-based web application that provides AI-driven career recommendations, generates professional resumes, offers interview preparation materials, and includes an interactive chatbot for career queries.',
    features: [
      'Personalized career path recommendations using ML algorithms',
      'AI-powered resume generation and optimization',
      'Interview preparation with mock questions and feedback',
      'Interactive chatbot for career-related queries',
      'Skill assessment and development roadmap',
      'Real-time job market insights',
    ],
    technologies: ['Python', 'Streamlit', 'Machine Learning', 'NLP', 'ChatGPT API', 'Pandas', 'Scikit-learn'],

    results: [
      'Helped 500+ students identify career paths',
      'Generated 1000+ professional resumes',
      'Achieved 95% user satisfaction rate',
    ],
    github: 'https://github.com/sk-akshaya/AI-career-path-finder'
  },
  'social-media-dashboard': {
    title: 'Social Media Engagement Dashboard',
    tagline: 'Data-Driven Social Media Analytics & Insights',
    featured: false,
    image: 'https://images.pexels.com/photos/3194517/pexels-photo-3194517.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'A comprehensive analytics dashboard that visualizes and analyzes social media engagement metrics from Instagram and YouTube.',
    longDescription: 'Social Media Engagement Dashboard is a powerful analytics tool that collects, processes, and visualizes social media data to provide actionable insights for content creators and marketing teams.',
    problem: 'Content creators struggle to understand which content performs best and why. Manual data analysis is time-consuming and error-prone. There\'s a need for real-time insights into engagement patterns.',
    solution: 'Developed an automated dashboard that fetches social media data, performs statistical analysis, and generates interactive visualizations with trend analysis and predictive insights.',
    features: [
      'Real-time data collection from Instagram & YouTube APIs',
      'Advanced engagement metrics calculation',
      'Interactive data visualizations and charts',
      'Trend analysis and forecasting',
      'Performance comparison tools',
      'Automated weekly reports generation',
    ],
    technologies: ['Python', 'Pandas', 'Matplotlib', 'Plotly', 'SQLite', 'API Integration', 'Data Analysis'],
    
    results: [
      'Analyzed 50,000+ posts and 1M+ engagements',
      'Identified top-performing content patterns',
      'Generated actionable insights for 10+ content creators',
    ],
    github: 'https://github.com/sk-akshaya/data-analytics_project'
  },
  'college-website': {
    title: 'College Website Development',
    tagline: 'Modern, Responsive Educational Platform',
    featured: false,
    image: collegeImg,
    description: 'A fully responsive college website with modern UI/UX design, featuring course information, admissions, and student resources.',
    longDescription: 'Developed a comprehensive college website with a focus on user experience, accessibility, and responsiveness across all devices.',
    problem: 'The college\'s previous website was outdated, lacked mobile responsiveness, and had poor user experience. Information was scattered and difficult to navigate.',
    solution: 'Created a modern, responsive website with intuitive navigation, mobile-first design, and organized information architecture.',
    features: [
      'Responsive design for all devices',
      'Course catalog and program information',
      'Student admission portal',
      'Faculty directory and contact information',
      'Event calendar and announcements',
      'Image galleries and media',
      'Contact forms and inquiry system',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Responsive Design', 'SEO Optimization'],

    results: [
      '300% increase in website traffic',
      'Reduced bounce rate by 45%',
      '4.8/5 user satisfaction rating',
    ],
    github: 'https://github.com/sk-akshaya/webproject'
  },
};

export const ProjectDetail = ({ isDark }: ProjectDetailProps) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projectsData[id || ''];

  if (!project) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="text-center">
          <h1 className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Project not found
          </h1>
          <button
            onClick={() => navigate('/projects')}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
          >
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen pt-32 pb-20 px-4 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className={`flex items-center gap-2 mb-8 ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors`}
        >
          <ArrowLeft size={20} /> Back
        </button>

        <div className="space-y-12 animate-fade-in">
          <div>
            <p className="text-purple-500 font-semibold mb-2">{project.tagline}</p>
            <h1 className={`text-5xl md:text-6xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {project.title}
            </h1>
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-96 object-cover rounded-xl shadow-lg mb-8"
            />
          </div>

          <div className={`rounded-xl p-8 ${isDark ? 'glass-dark' : 'glass'}`}>
            <h2 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Overview
            </h2>
            <p className={`text-lg leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              {project.longDescription}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className={`rounded-xl p-8 ${isDark ? 'glass-dark' : 'glass'}`}>
              <div className="flex items-center gap-3 mb-4">
                <Target className="text-blue-500" size={24} />
                <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Problem
                </h3>
              </div>
              <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {project.problem}
              </p>
            </div>

            <div className={`rounded-xl p-8 ${isDark ? 'glass-dark' : 'glass'}`}>
              <div className="flex items-center gap-3 mb-4">
                <Zap className="text-purple-500" size={24} />
                <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Solution
                </h3>
              </div>
              <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {project.solution}
              </p>
            </div>
          </div>

          <div className={`rounded-xl p-8 ${isDark ? 'glass-dark' : 'glass'}`}>
            <h3 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Key Features
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {project.features.map((feature: string, index: number) => (
                <div key={index} className={`flex items-start gap-3 p-4 rounded-lg ${isDark ? 'bg-gray-700/30' : 'bg-blue-50'}`}>
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 mt-2 flex-shrink-0"></div>
                  <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{feature}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className={`rounded-xl p-8 ${isDark ? 'glass-dark' : 'glass'}`}>
              <div className="flex items-center gap-3 mb-4">
                <Code2 className="text-green-500" size={24} />
                <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Technologies
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech: string, index: number) => (
                  <span key={index} className="px-3 py-1 bg-gradient-to-r from-blue-500/20 to-purple-600/20 text-purple-300 rounded-full text-sm font-medium">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className={`rounded-xl p-8 ${isDark ? 'glass-dark' : 'glass'}`}>
              <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Results
              </h3>
              <ul className="space-y-2">
                {project.results.map((result: string, index: number) => (
                  <li key={index} className={`flex items-start gap-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    <span className="text-green-500 font-bold">✓</span> {result}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          

          <div className="flex gap-4 flex-wrap">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
            >
              <Github size={20} /> View Code on GitHub
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${isDark ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-gray-200 text-gray-900 hover:bg-gray-300'}`}
              >
                <ExternalLink size={20} /> Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
