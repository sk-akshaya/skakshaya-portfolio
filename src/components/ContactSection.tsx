import { useState } from 'react';
import { Mail, Github, Send, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface ContactSectionProps {
  isDark: boolean;
}

export const ContactSection = ({ isDark }: ContactSectionProps) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.from('contact_messages').insert([formData]);
      if (error) throw error;
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen py-20 px-4 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4 animate-slide-up">
          <h2 className={`text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Get In Touch
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Let's connect and explore opportunities together
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6 animate-slide-left">
            <div className={`p-6 rounded-xl ${isDark ? 'glass-dark' : 'glass'}`}>
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 p-2.5 mb-4`}>
                <Mail className="w-full h-full text-white" />
              </div>
              <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Email
              </h3>
              <a href="mailto:skakshaya05@gmail.com" className={`${isDark ? 'text-gray-400 hover:text-purple-400' : 'text-gray-600 hover:text-blue-600'} transition-colors`}>
                skakshaya05@gmail.com
              </a>
            </div>

            <div className={`p-6 rounded-xl ${isDark ? 'glass-dark' : 'glass'}`}>
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 p-2.5 mb-4`}>
                <Github className="w-full h-full text-white" />
              </div>
              <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                GitHub
              </h3>
              <a href="https://github.com/sk-akshaya" target="_blank" rel="noopener noreferrer" className={`${isDark ? 'text-gray-400 hover:text-purple-400' : 'text-gray-600 hover:text-blue-600'} transition-colors`}>
                github.com/sk-akshaya
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className={`space-y-4 animate-slide-left p-6 rounded-xl ${isDark ? 'glass-dark' : 'glass'}`}>
            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={`w-full px-4 py-3 rounded-lg border transition-all ${isDark ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:border-purple-500' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-blue-500'} focus:outline-none`}
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={`w-full px-4 py-3 rounded-lg border transition-all ${isDark ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:border-purple-500' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-blue-500'} focus:outline-none`}
              required
            />
            <textarea
              placeholder="Your Message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={4}
              className={`w-full px-4 py-3 rounded-lg border transition-all resize-none ${isDark ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:border-purple-500' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-blue-500'} focus:outline-none`}
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {submitted ? (
                <>
                  <CheckCircle size={20} /> Message Sent!
                </>
              ) : (
                <>
                  <Send size={20} /> {loading ? 'Sending...' : 'Send Message'}
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
