import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

interface ContactCardProps {
  icon: React.ElementType;
  title: string;
  content: string;
}

const ContactCard: React.FC<ContactCardProps> = ({ icon: Icon, title, content }) => (
  <div className="flex items-start bg-charcoal-bg/60 backdrop-blur-lg border border-gray-800/60 p-6 rounded-lg shadow-xl">
    <Icon size={24} className="text-gold mr-4 flex-shrink-0" />
    <div>
      <h4 className="text-xl font-semibold text-white mb-1">{title}</h4>
      <p className="text-gray-300">{content}</p>
    </div>
  </div>
);

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<'success' | 'error' | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage(null);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Basic validation
    if (formData.name && formData.email && formData.message) {
      console.log('Form Data Submitted:', formData);
      setSubmitMessage('success');
      setFormData({ name: '', email: '', message: '' });
    } else {
      setSubmitMessage('error');
    }
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-16 bg-charcoal-bg">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gold to-emerald-green">
          Get in Touch
        </h2>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Contact Info Cards */}
          <div className="space-y-8">
            <ContactCard icon={MapPin} title="Our Office" content="123 Luxury Lane, Elite City, CA 90210" />
            <ContactCard icon={Phone} title="Call Us" content="+1 (555) 123-4567" />
            <ContactCard icon={Mail} title="Email Us" content="info@hearthandhaven.com" />
          </div>

          {/* Right Column: Contact Form */}
          <div className="bg-charcoal-bg/60 backdrop-blur-lg border border-gray-800/60 p-8 rounded-xl shadow-xl">
            <h3 className="text-2xl font-bold text-white mb-6">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-300 text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-3 rounded-lg bg-gray-800/50 border border-gray-700 focus:border-gold focus:outline-none text-white placeholder-gray-500"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-300 text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-3 rounded-lg bg-gray-800/50 border border-gray-700 focus:border-gold focus:outline-none text-white placeholder-gray-500"
                  placeholder="Your Email"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-300 text-sm font-medium mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full p-3 rounded-lg bg-gray-800/50 border border-gray-700 focus:border-gold focus:outline-none text-white placeholder-gray-500"
                  placeholder="Your message..."
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-emerald-green to-gold text-white font-semibold shadow-md
                           hover:shadow-[0_0_20px_-5px_rgba(211,162,55,0.7)] transition-shadow duration-300 flex items-center justify-center"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <svg className="animate-spin h-5 w-5 text-white mr-3" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                ) : (
                  <Send size={20} className="mr-2" />
                )}
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>

              {submitMessage === 'success' && (
                <p className="text-green-500 text-center mt-4">Your message has been sent successfully!</p>
              )}
              {submitMessage === 'error' && (
                <p className="text-red-500 text-center mt-4">Failed to send message. Please try again.</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
