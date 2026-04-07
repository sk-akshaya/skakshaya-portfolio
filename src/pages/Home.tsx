import { HeroSection } from '../components/HeroSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { ExperienceSection } from '../components/ExperienceSection';

interface HomeProps {
  isDark: boolean;
}

export const Home = ({ isDark }: HomeProps) => {
  return (
    <div>
      <HeroSection isDark={isDark} />
      <ProjectsSection isDark={isDark} />
      <ExperienceSection isDark={isDark} />
    </div>
  );
};
