import { useState } from 'react';
import { CheckCircle, Send } from 'lucide-react';
import deevanshuImg from '../assets/deevanshu.jpg';
import yashImg from '../assets/yash.jpg';

const About = () => {
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setToastMessage('Subscribed. Welcome to Ausat updates.');
      setShowToast(true);
      setEmail('');
      setTimeout(() => setShowToast(false), 3200);
    } else {
      setToastMessage('Please enter an email address.');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3200);
    }
  };

  const handleFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (feedback.trim()) {
      setToastMessage('Thank you for your feedback!');
      setShowToast(true);
      setFeedback('');
      setTimeout(() => setShowToast(false), 3200);
    }
  };

  const features = [
    {
      icon: 'JB',
      title: 'Job Discovery',
      description: 'Browse curated private-sector openings and track government notifications published publicly.',
    },
    {
      icon: 'AI',
      title: 'AI-Powered Tools',
      description: 'Get resume suggestions and application tips tailored to your profile.',
    },
    {
      icon: 'DB',
      title: 'One Dashboard',
      description: 'Save jobs, set alerts, and track your applications across sources without losing context.',
    },
    {
      icon: 'AL',
      title: 'Smart Alerts',
      description: 'Get notified when new opportunities match your preferences and intent.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F5F7]">
      {/* Hero Section */}
      <div className="bg-[#111111] text-white py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 bg-[#1E88E5] rounded-full"></span>
            <span className="text-xs font-medium uppercase tracking-wider text-[#999999]">About</span>
          </div>
          <p className="text-base md:text-lg text-[#cccccc] max-w-3xl leading-relaxed" style={{ lineHeight: '1.6' }}>
            Ausat helps you discover private roles and track government notifications published publicly. 
            We also provide AI tools to polish your resume so you can apply with confidence.
          </p>
        </div>
      </div>

      {/* Features Grid */}
      <section className="py-10 md:py-14">
        <div className="max-w-[1200px] mx-auto px-5">
          <h2 className="text-lg font-semibold text-[#111111] mb-2" style={{ fontSize: '1.4rem' }}>What We Offer</h2>
          <p className="text-sm text-[#555555] mb-8">A complete toolkit for your job search journey.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl p-5 border border-[#E0E0E0]"
                style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)', borderRadius: '12px' }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-8 bg-[#F5F5F7] rounded-lg flex items-center justify-center text-xs font-semibold text-[#1E88E5]">
                    {feature.icon}
                  </span>
                  <h3 className="text-sm font-semibold text-[#111111]">{feature.title}</h3>
                </div>
                <p className="text-xs text-[#555555] leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-10 md:py-14 border-t border-[#E0E0E0]">
        <div className="max-w-[1200px] mx-auto px-5">
          <h2 className="text-lg font-semibold text-[#111111] mb-2" style={{ fontSize: '1.4rem' }}>Founders</h2>
          <p className="text-sm text-[#555555] mb-8">Building Ausat with a product first mindset.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Deevanshu */}
            <div 
              className="bg-white rounded-xl p-5 border border-[#E0E0E0]"
              style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)', borderRadius: '12px' }}
            >
              <div className="flex items-center gap-4">
                <img
                  src={deevanshuImg}
                  alt="Deevanshu Jaswani"
                  className="w-[74px] h-[74px] rounded-2xl object-cover border border-[#E0E0E0]"
                />
                <div>
                  <h3 className="text-base font-semibold text-[#111111]">Deevanshu Jaswani</h3>
                  <p className="text-sm text-[#555555] mb-3">Co-founder</p>
                  <a
                    href="https://www.linkedin.com/in/deevanshu-jaswani-5ab923174"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 bg-[#F5F5F7] rounded-full text-xs font-medium text-[#555555] hover:text-[#1E88E5] hover:bg-[#E0E0E0] transition-colors"
                  >
                    <span className="w-4 h-4 bg-[#F5F5F7] rounded flex items-center justify-center text-[10px] font-bold border border-[#E0E0E0]">in</span>
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            {/* Yash */}
            <div 
              className="bg-white rounded-xl p-5 border border-[#E0E0E0]"
              style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)', borderRadius: '12px' }}
            >
              <div className="flex items-center gap-4">
                <img
                  src={yashImg}
                  alt="Yash Sangtani"
                  className="w-[74px] h-[74px] rounded-2xl object-cover border border-[#E0E0E0]"
                />
                <div>
                  <h3 className="text-base font-semibold text-[#111111]">Yash Sangtani</h3>
                  <p className="text-sm text-[#555555] mb-3">Co-founder</p>
                  <a
                    href="https://www.linkedin.com/in/yash-s-510764213"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 bg-[#F5F5F7] rounded-full text-xs font-medium text-[#555555] hover:text-[#1E88E5] hover:bg-[#E0E0E0] transition-colors"
                  >
                    <span className="w-4 h-4 bg-[#F5F5F7] rounded flex items-center justify-center text-[10px] font-bold border border-[#E0E0E0]">in</span>
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter & Feedback Section */}
      <section className="py-10 md:py-14 border-t border-[#E0E0E0]">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Newsletter */}
            <div 
              className="bg-white rounded-xl p-5 border border-[#E0E0E0]"
              style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)', borderRadius: '12px' }}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-8 bg-[#F5F5F7] rounded-lg flex items-center justify-center text-xs font-semibold text-[#1E88E5]">NW</span>
                <h3 className="text-sm font-semibold text-[#111111]">Newsletter</h3>
              </div>
              <p className="text-xs text-[#555555] mb-4">
                A concise weekly update on jobs and exam alerts. No spam.
              </p>

              <form onSubmit={handleSubscribe} className="space-y-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full px-4 py-3 bg-[#F5F5F7] border border-[#E0E0E0] rounded-xl text-sm text-[#111111] placeholder:text-[#999999] focus:outline-none focus:ring-2 focus:ring-[#1E88E5]"
                />
                <div className="flex flex-wrap gap-2">
                  <label className="flex items-center gap-2 px-3 py-2 bg-[#F5F5F7] rounded-full text-xs text-[#555555]">
                    <input type="checkbox" defaultChecked className="w-3 h-3" />
                    Jobs
                  </label>
                  <label className="flex items-center gap-2 px-3 py-2 bg-[#F5F5F7] rounded-full text-xs text-[#555555]">
                    <input type="checkbox" defaultChecked className="w-3 h-3" />
                    Exam alerts
                  </label>
                </div>
                <button
                  type="submit"
                  className="w-full px-4 py-3 bg-[#1E88E5] text-white text-sm font-medium rounded-xl hover:bg-[#1565C0] transition-colors flex items-center justify-center gap-2"
                  style={{ boxShadow: '0 4px 12px rgba(30,136,229,0.3)' }}
                >
                  <CheckCircle className="w-4 h-4" />
                  Subscribe
                </button>
              </form>
              <p className="text-xs text-[#999999] mt-3">
                By subscribing, you agree to receive emails from Ausat. We do not sell your data.
              </p>
            </div>

            {/* Feedback */}
            <div 
              className="bg-white rounded-xl p-5 border border-[#E0E0E0]"
              style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)', borderRadius: '12px' }}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-8 bg-[#F5F5F7] rounded-lg flex items-center justify-center text-xs font-semibold text-[#1E88E5]">FB</span>
                <h3 className="text-sm font-semibold text-[#111111]">Feedback</h3>
              </div>
              <p className="text-xs text-[#555555] mb-4">
                Tell us what you want next. Your input helps us prioritize.
              </p>

              <form onSubmit={handleFeedback} className="space-y-3">
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Share feedback, feature requests, or issues..."
                  rows={4}
                  className="w-full px-4 py-3 bg-[#F5F5F7] border border-[#E0E0E0] rounded-xl text-sm text-[#111111] placeholder:text-[#999999] focus:outline-none focus:ring-2 focus:ring-[#1E88E5] resize-none"
                />
                <button
                  type="submit"
                  className="w-full px-4 py-3 border border-[#E0E0E0] text-[#111111] text-sm font-medium rounded-xl hover:bg-[#F5F5F7] transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send feedback
                </button>
              </form>
              <p className="text-xs text-[#999999] mt-3">
                No sensitive info please. We read every message.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed left-1/2 bottom-4 -translate-x-1/2 bg-[#111111] text-white px-4 py-3 rounded-full text-sm font-medium z-50">
          {toastMessage}
        </div>
      )}
    </div>
  );
};

export default About;
