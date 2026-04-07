import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  tags: string[];
  featured?: boolean;
  isDark: boolean;
}

export const ProjectCard = ({ id, title, description, tags, featured = false, isDark }: ProjectCardProps) => {
  return (
    <Link
      to={`/project/${id}`}
      className={`group block rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105 ${
        featured
          ? `h-80 bg-gradient-to-br from-blue-500/20 to-purple-600/20 ${isDark ? 'hover:from-blue-500/30 hover:to-purple-600/30' : 'hover:from-blue-500/10 hover:to-purple-600/10'}`
          : isDark ? 'glass-dark hover:bg-gray-700/50' : 'glass hover:bg-white/20'
      }`}
    >
      <div className="h-full p-6 md:p-8 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-full blur-3xl -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-300"></div>

        <div className="relative z-10">
          <h3 className={`text-2xl md:text-3xl font-bold mb-3 ${featured ? 'text-white' : isDark ? 'text-white' : 'text-gray-900'}`}>
            {title}
          </h3>
          <p className={`text-base leading-relaxed mb-4 ${featured ? 'text-gray-100' : isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            {description}
          </p>
        </div>

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap gap-2">
            {tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className={`text-xs font-semibold px-3 py-1 rounded-full ${
                  featured
                    ? 'bg-white/20 text-white'
                    : isDark
                    ? 'bg-purple-500/30 text-purple-200'
                    : 'bg-blue-500/20 text-blue-700'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex items-center text-sm font-semibold group-hover:translate-x-2 transition-transform">
            View Project <ArrowRight size={16} className="ml-2" />
          </div>
        </div>
      </div>
    </Link>
  );
};
