import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Send, MessageSquare, ExternalLink } from 'lucide-react';
import { useState, FormEvent } from 'react';
import { cn } from '@/src/lib/utils';

const FiverrIcon = ({ size = 16 }: { size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M11.233 4.805c.875 0 1.644.07 2.308.209v3.082h-2.12c-.524 0-.89.105-1.099.314-.209.21-.314.542-.314 1h3.407v3.064h-3.407V24H6.386v-11.52H3.72V9.41h2.666v-.8c0-1.272.332-2.228.995-2.868s1.615-.96 2.852-.96h1.001zm6.059.882c-.892 0-1.636.31-2.23.931-.595.621-.892 1.365-.892 2.23 0 .866.302 1.603.906 2.213.604.61 1.341.914 2.212.914.866 0 1.603-.304 2.214-.914.61-.61.915-1.347.915-2.213 0-.865-.297-1.609-.891-2.23-.594-.621-1.332-.931-2.225-.931H17.29zm.014 6.819c-1.42 0-2.61.488-3.568 1.464-.958.976-1.437 2.155-1.437 3.538 0 1.383.479 2.562 1.437 3.538.958.976 2.148 1.464 3.568 1.464 1.419 0 2.61-.488 3.568-1.464.958-.976 1.437-2.155 1.437-3.538 0-1.383-.479-2.562-1.437-3.538-.958-.976-2.149-1.464-3.568-1.464zm0 2.923c.571 0 1.05.201 1.437.604.387.403.58 1.134.58 1.474s-.193 1.071-.58 1.474c-.387.403-.866.604-1.437.604-.571 0-1.05-.201-1.437-.604-.387-.403-.58-.882-.58-1.474s.193-1.071.58-1.474.387.403.866.604 1.437.604z"/>
  </svg>
);

export default function Contact() {
  const [formState, setFormState] = useState({ 
    firstName: '', 
    midName: '', 
    lastName: '', 
    email: '', 
    phone: '', 
    message: '' 
  });
  const [errors, setErrors] = useState({ 
    firstName: '', 
    midName: '', 
    lastName: '', 
    email: '', 
    phone: '', 
    message: '' 
  });
  const [touched, setTouched] = useState({ 
    firstName: false, 
    midName: false, 
    lastName: false, 
    email: false, 
    phone: false, 
    message: false 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validateField = (field: 'firstName' | 'midName' | 'lastName' | 'email' | 'phone' | 'message', value: string) => {
    let error = '';
    if (field === 'firstName') {
      if (!value.trim()) {
        error = 'First name is required';
      }
    } else if (field === 'lastName') {
      if (!value.trim()) {
        error = 'Last name is required';
      }
    } else if (field === 'email') {
      if (!value.trim()) {
        error = 'Email is required';
      } else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          error = 'Please enter a valid email address';
        }
      }
    } else if (field === 'phone') {
      if (!value.trim()) {
        error = 'Phone number is required';
      } else {
        const phoneRegex = /^[\d\s+\-()]{7,15}$/;
        if (!phoneRegex.test(value.trim())) {
          error = 'Please enter a valid phone number (7-15 digits)';
        }
      }
    } else if (field === 'message') {
      if (!value.trim()) {
        error = 'Message is required';
      } else if (value.trim().length < 10) {
        error = 'Message must be at least 10 characters';
      }
    }
    setErrors(prev => ({ ...prev, [field]: error }));
    return error;
  };

  const handleBlur = (field: 'firstName' | 'midName' | 'lastName' | 'email' | 'phone' | 'message') => {
    setTouched(prev => ({ ...prev, [field]: true }));
    validateField(field, formState[field]);
  };

  const handleChange = (field: 'firstName' | 'midName' | 'lastName' | 'email' | 'phone' | 'message', value: string) => {
    setFormState(prev => ({ ...prev, [field]: value }));
    if (touched[field]) {
      validateField(field, value);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    // Mark all as touched
    setTouched({ 
      firstName: true, 
      midName: true, 
      lastName: true, 
      email: true, 
      phone: true, 
      message: true 
    });
    
    // Validate all
    const firstNameErr = validateField('firstName', formState.firstName);
    const midNameErr = validateField('midName', formState.midName);
    const lastNameErr = validateField('lastName', formState.lastName);
    const emailErr = validateField('email', formState.email);
    const phoneErr = validateField('phone', formState.phone);
    const messageErr = validateField('message', formState.message);
    
    if (firstNameErr || midNameErr || lastNameErr || emailErr || phoneErr || messageErr) {
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
    setFormState({ 
      firstName: '', 
      midName: '', 
      lastName: '', 
      email: '', 
      phone: '', 
      message: '' 
    });
    setTouched({ 
      firstName: false, 
      midName: false, 
      lastName: false, 
      email: false, 
      phone: false, 
      message: false 
    });
    setErrors({ 
      firstName: '', 
      midName: '', 
      lastName: '', 
      email: '', 
      phone: '', 
      message: '' 
    });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Contact info */}
          <div className="lg:col-span-5 bento-card flex flex-col h-full bg-zinc-900 border-zinc-800 p-8">
            <div className="space-y-6">
              <h3 className="text-zinc-500 font-bold uppercase tracking-widest text-[10px]">Contact</h3>
              <h2 className="text-3xl font-display font-bold text-white leading-tight">
                Let's build something <span className="text-primary italic">exceptional</span> together.
              </h2>
              <p className="text-muted leading-relaxed">
                I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
              </p>
            </div>

            <div className="mt-12 space-y-4">
              <ContactLink 
                icon={Mail} 
                label="Email" 
                value="hello@usmankhan" 
                href="mailto:kha9.usman@gmail.com" 
              />
              <ContactLink 
                icon={Linkedin} 
                label="LinkedIn" 
                value="usman.kha9" 
                href="https://www.linkedin.com/in/usman-khan-780093385" 
              />
              <ContactLink 
                icon={Github} 
                label="GitHub" 
                value="@usman-383" 
                href="https://github.com/usman-383" 
              />
              <ContactLink
                icon={FiverrIcon}
                label="Fiverr"
                value="@usman-kha9"
                href="https://www.fiverr.com/s/38pxKlx"
              />
            </div>

            <div className="mt-auto pt-12 text-[10px] text-zinc-600 font-bold tracking-widest uppercase">
               © 2024 Usman Khan. Designed for excellence.
            </div>
          </div>

          {/* Right Column: Send Message Form */}
          <div className="lg:col-span-7 bento-card bg-zinc-900 border-zinc-800 p-8">
            <h3 className="text-zinc-500 font-bold uppercase tracking-widest text-[10px] mb-8">Send a message</h3>
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* First Name */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">First Name</label>
                <input
                  type="text"
                  value={formState.firstName}
                  onBlur={() => handleBlur('firstName')}
                  onChange={e => handleChange('firstName', e.target.value)}
                  className={cn(
                    "w-full bg-zinc-950 border rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors",
                    touched.firstName && errors.firstName 
                      ? "border-red-500/50 focus:border-red-500" 
                      : "border-zinc-800 focus:border-primary"
                  )}
                />
                {touched.firstName && errors.firstName && (
                  <p className="text-[11px] text-red-500 mt-1 ml-1 font-medium">{errors.firstName}</p>
                )}
              </div>

              {/* Mid Name */}
              <div className="space-y-2">
                <div className="flex justify-between items-center mr-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">Mid Name</label>
                  <span className="text-[9px] text-zinc-600 font-bold uppercase tracking-wider">Optional</span>
                </div>
                <input
                  type="text"
                  value={formState.midName}
                  onBlur={() => handleBlur('midName')}
                  onChange={e => handleChange('midName', e.target.value)}
                  className={cn(
                    "w-full bg-zinc-950 border rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors border-zinc-800 focus:border-primary"
                  )}
                />
              </div>

              {/* Last Name */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">Last Name</label>
                <input
                  type="text"
                  value={formState.lastName}
                  onBlur={() => handleBlur('lastName')}
                  onChange={e => handleChange('lastName', e.target.value)}
                  className={cn(
                    "w-full bg-zinc-950 border rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors",
                    touched.lastName && errors.lastName 
                      ? "border-red-500/50 focus:border-red-500" 
                      : "border-zinc-800 focus:border-primary"
                  )}
                />
                {touched.lastName && errors.lastName && (
                  <p className="text-[11px] text-red-500 mt-1 ml-1 font-medium">{errors.lastName}</p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">Email</label>
                <input
                  type="email"
                  value={formState.email}
                  onBlur={() => handleBlur('email')}
                  onChange={e => handleChange('email', e.target.value)}
                  className={cn(
                    "w-full bg-zinc-950 border rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors",
                    touched.email && errors.email 
                      ? "border-red-500/50 focus:border-red-500" 
                      : "border-zinc-800 focus:border-primary"
                  )}
                />
                {touched.email && errors.email && (
                  <p className="text-[11px] text-red-500 mt-1 ml-1 font-medium">{errors.email}</p>
                )}
              </div>

              {/* Phone Number */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">Phone Number</label>
                <input
                  type="tel"
                  value={formState.phone}
                  onBlur={() => handleBlur('phone')}
                  onChange={e => handleChange('phone', e.target.value)}
                  className={cn(
                    "w-full bg-zinc-950 border rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors",
                    touched.phone && errors.phone 
                      ? "border-red-500/50 focus:border-red-500" 
                      : "border-zinc-800 focus:border-primary"
                  )}
                />
                {touched.phone && errors.phone && (
                  <p className="text-[11px] text-red-500 mt-1 ml-1 font-medium">{errors.phone}</p>
                )}
              </div>

              {/* Message field */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">Message</label>
                <textarea
                  rows={4}
                  value={formState.message}
                  onBlur={() => handleBlur('message')}
                  onChange={e => handleChange('message', e.target.value)}
                  className={cn(
                    "w-full bg-zinc-950 border rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors resize-none",
                    touched.message && errors.message 
                      ? "border-red-500/50 focus:border-red-500" 
                      : "border-zinc-800 focus:border-primary"
                  )}
                />
                {touched.message && errors.message && (
                  <p className="text-[11px] text-red-500 mt-1 ml-1 font-medium">{errors.message}</p>
                )}
              </div>
              
              <button
                disabled={isSubmitting}
                className="px-8 py-3 bg-white text-zinc-950 rounded-lg font-bold text-sm hover:bg-zinc-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed w-full md:w-auto"
              >
                {isSubmitting ? "Sending..." : submitted ? "Message Sent!" : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactLink({ icon: Icon, label, value, href }: any) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
       <div className="p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-500 group-hover:text-primary group-hover:border-primary/20 transition-all">
         <Icon size={16} />
       </div>
       <div>
         <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-600">{label}</div>
         <div className="text-zinc-400 group-hover:text-white transition-colors text-sm">{value}</div>
       </div>
    </a>
  );
}
