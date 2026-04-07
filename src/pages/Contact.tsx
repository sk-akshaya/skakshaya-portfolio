import { ContactSection } from '../components/ContactSection';

interface ContactProps {
  isDark: boolean;
}

export const Contact = ({ isDark }: ContactProps) => {
  return <ContactSection isDark={isDark} />;
};
