import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Github,
  Linkedin,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { submitContactMessage } from '../services/api';

const CONTACT_EMAIL = 'vsishita215@gmail.com';
const CONTACT_PHONE = '+91 9390218260';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_PHONE);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!name.trim()) {
      setErrorMessage('Please provide your name.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setErrorMessage('Please provide a valid email address.');
      return;
    }

    if (!message.trim()) {
      setErrorMessage('Please provide a brief message.');
      return;
    }

    setSubmitting(true);

    try {
      const res = await submitContactMessage({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim() || 'General Inquiry',
        message: message.trim(),
      });

      if (res.success) {
        setSuccessMessage(res.message);
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } else {
        setErrorMessage(res.error || 'Failed to submit message.');
      }
    } catch {
      setErrorMessage('An unexpected error occurred. Please try emailing directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-xs font-mono text-red-400 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Connect & Opportunities</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight text-white mb-4">
            Get in Touch
          </h1>
          <p className="text-lg sm:text-xl text-white/70 leading-relaxed">
            I am open to software development roles, AI training opportunities, account operations, and technical collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left: Contact Info Cards */}
          <div className="lg:col-span-2 space-y-6">
            {/* Email Card */}
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-500/20 flex items-center justify-center text-red-400 mb-4">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="text-xs font-mono uppercase text-white/50 mb-1">
                  Email Address
                </div>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-lg font-bold text-white hover:text-red-400 transition-colors block break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono text-white/70 hover:text-white transition-colors cursor-pointer self-start"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-600/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="text-xs font-mono uppercase text-white/50 mb-1">
                  Phone Number
                </div>
                <a
                  href={`tel:${CONTACT_PHONE}`}
                  className="text-lg font-bold text-white hover:text-emerald-400 transition-colors block"
                >
                  {CONTACT_PHONE}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyPhone}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono text-white/70 hover:text-white transition-colors cursor-pointer self-start"
              >
                {copiedPhone ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy phone</span>
                  </>
                )}
              </button>
            </div>

            {/* Location Card */}
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-amber-600/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="text-xs font-mono uppercase text-white/50 mb-1">
                Location & Mode
              </div>
              <div className="text-lg font-bold text-white">
                Chandigarh, India
              </div>
              <div className="text-xs text-white/60 mt-1 font-mono">
                Open for Remote Worldwide & On-site
              </div>
            </div>

            {/* Social Links */}
            <div className="p-6 rounded-2xl bg-gradient-to-tr from-white/[0.04] to-transparent border border-white/10">
              <div className="text-xs font-mono uppercase text-white/50 mb-3">
                Online Profiles
              </div>
              <div className="flex gap-3">
                <a
                  href="https://github.com/Ishita215"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center gap-2 text-sm text-white hover:bg-white/10 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/ishitha-v-62918228a/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center gap-2 text-sm text-white hover:bg-white/10 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Interactive MERN Contact Form */}
          <div className="lg:col-span-3 p-8 sm:p-12 rounded-3xl bg-white/[0.03] border border-white/10 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6">
                <div>
                  <h2 className="text-2xl font-bold font-heading text-white">
                    Send a Direct Message
                  </h2>
                  <p className="text-xs text-white/60 font-mono mt-0.5">
                    Powered by Express.js & MongoDB API
                  </p>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-emerald-400 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>API Online</span>
                </div>
              </div>

              {successMessage ? (
                <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-4 my-8">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Message Received!</h3>
                  <p className="text-sm text-white/80 max-w-md mx-auto leading-relaxed">
                    {successMessage}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSuccessMessage('')}
                    className="px-5 py-2 rounded-full bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-colors cursor-pointer"
                  >
                    Send another note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-mono text-white/70 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ishitha or Hiring Manager"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-red-400 transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-mono text-white/70 mb-1.5">
                        Your Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-red-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-mono text-white/70 mb-1.5">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Opportunity, Project, or Collaboration"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-red-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-mono text-white/70 mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details about the role, technical project, or questions you have..."
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-red-400 transition-colors resize-none"
                    />
                  </div>

                  {errorMessage && (
                    <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-300">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-xs font-mono text-white/40">
                      Response time: ~24 hours
                    </span>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-semibold text-sm px-7 py-3 rounded-full transition-all shadow-lg shadow-red-600/30 disabled:opacity-50 cursor-pointer"
                    >
                      {submitting ? (
                        <span>Submitting...</span>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
