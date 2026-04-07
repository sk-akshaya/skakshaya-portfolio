import { AboutSection } from '../components/AboutSection';

interface AboutProps {
  isDark: boolean;
}

export const About = ({ isDark }: AboutProps) => {
  return <AboutSection isDark={isDark} />;
};
