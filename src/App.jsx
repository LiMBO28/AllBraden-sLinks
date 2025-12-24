import React, { useState, useEffect } from 'react';

// --- Icons defined internally to remove dependencies ---
const IconWrapper = ({ children, className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    {children}
  </svg>
);

const Globe = ({ className }) => (
  <IconWrapper className={className}>
    <circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/><path d="M2 12h20"/>
  </IconWrapper>
);
const Instagram = ({ className }) => (
  <IconWrapper className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </IconWrapper>
);
const Linkedin = ({ className }) => (
  <IconWrapper className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>
  </IconWrapper>
);
const Mail = ({ className }) => (
  <IconWrapper className={className}>
    <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </IconWrapper>
);
const Phone = ({ className }) => (
  <IconWrapper className={className}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </IconWrapper>
);
const ArrowUpRight = ({ className }) => (
  <IconWrapper className={className}>
    <path d="M7 7h10v10"/><path d="M7 17 17 7"/>
  </IconWrapper>
);
const MapPin = ({ className }) => (
  <IconWrapper className={className}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
  </IconWrapper>
);
const Share2 = ({ className }) => (
  <IconWrapper className={className}>
    <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>
  </IconWrapper>
);
const Check = ({ className }) => (
  <IconWrapper className={className}>
    <path d="M20 6 9 17l-5-5"/>
  </IconWrapper>
);

const App = () => {
  const [loaded, setLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: "Braden Braccio", url: window.location.href });
    } else {
      const dummy = document.createElement('input');
      document.body.appendChild(dummy);
      dummy.value = window.location.href;
      dummy.select();
      document.execCommand('copy');
      document.body.removeChild(dummy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const profile = {
    name: "Braden Braccio",
    title: "Realtor",
    tagline: "Your Castle Real Estate",
    location: "Colorado, USA", 
    initials: "BB",
    headshotUrl: "agent.jpg",
    logoUrl: "yourcastle.png"
  };

  const links = [
    {
      id: "01",
      title: "My Website",
      url: "https://bracciorealty.com",
      icon: <Globe className="w-5 h-5" />,
      meta: "bracciorealty.com"
    },
    {
      id: "02",
      title: "Instagram",
      url: "https://www.instagram.com/youragentbraden",
      icon: <Instagram className="w-5 h-5" />,
      meta: "@youragentbraden"
    },
    {
      id: "03",
      title: "LinkedIn",
      url: "https://www.linkedin.com/in/braden-braccio-6465793a0/",
      icon: <Linkedin className="w-5 h-5" />,
      meta: "Connect with me"
    }
  ];

  const contact = {
    email: "bradenbraccio@yourcastle.com",
    phone: "720-885-1613"
  };

  return (
    <div 
      className="min-h-screen font-sans relative flex items-center justify-center p-0 md:p-8 overflow-hidden selection:bg-[#091F18] selection:text-[#C5A059]"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Lato:wght@300;400;700&display=swap');
        
        .font-display { font-family: 'Cinzel', serif; }
        .font-serif { font-family: 'Playfair Display', serif; }
        .font-sans { font-family: 'Lato', sans-serif; }

        .fluted-bg {
          background-image: repeating-linear-gradient(
            90deg,
            rgba(242, 240, 233, 0.03) 0px,
            rgba(242, 240, 233, 0.03) 1px,
            transparent 1px,
            transparent 4px
          );
        }
        
        /* slightly enhanced contrast for pop */
        .cream-card-gradient {
          background: linear-gradient(135deg, #F9F7F2 0%, #E6E0D4 100%);
        }

        /* Ambient Background Animation */
        @keyframes subtle-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .animated-bg {
          background: linear-gradient(-45deg, #F9F7F2, #E6E0D4, #D6CEBB, #EDE8DC);
          background-size: 400% 400%;
          animation: subtle-shift 12s ease infinite;
        }

        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
          100% { transform: translateY(0px); }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        /* Large Rotating Rings */
        @keyframes spin-slow {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        
        .animate-spin-slow {
            animation: spin-slow 60s linear infinite;
        }

        .animate-spin-reverse-slow {
            animation: spin-slow 80s linear infinite reverse;
        }

        /* Floating Gold Particles */
        @keyframes float-up {
          0% { transform: translateY(0) scale(0.5); opacity: 0; }
          20% { opacity: 0.8; }
          80% { opacity: 0.6; }
          100% { transform: translateY(-100vh) scale(1.5); opacity: 0; }
        }

        .particle {
            position: absolute;
            background: #C5A059;
            border-radius: 50%;
            pointer-events: none;
            opacity: 0;
            box-shadow: 0 0 10px rgba(197, 160, 89, 0.5);
        }
        
        /* New utility for Gold Pop */
        .gold-glow {
            box-shadow: 0 0 12px rgba(197, 160, 89, 0.4);
        }
        .gold-text-glow {
            text-shadow: 0 0 1px rgba(197, 160, 89, 0.3);
        }
      `}</style>

      {/* --- Animated Background Layer --- */}
      <div className="absolute inset-0 animated-bg"></div>

      {/* --- Floating Gold Particles (Gold Dust) --- */}
      <div className="particle w-1.5 h-1.5 left-[10%] bottom-0" style={{ animation: 'float-up 10s linear infinite', animationDelay: '0s' }}></div>
      <div className="particle w-2.5 h-2.5 left-[25%] bottom-0" style={{ animation: 'float-up 14s linear infinite', animationDelay: '2s' }}></div>
      <div className="particle w-1 h-1 left-[75%] bottom-0" style={{ animation: 'float-up 18s linear infinite', animationDelay: '5s' }}></div>
      <div className="particle w-2 h-2 left-[60%] bottom-0" style={{ animation: 'float-up 12s linear infinite', animationDelay: '7s' }}></div>
      <div className="particle w-1.5 h-1.5 left-[40%] bottom-0" style={{ animation: 'float-up 15s linear infinite', animationDelay: '10s' }}></div>
      <div className="particle w-2 h-2 left-[85%] bottom-0" style={{ animation: 'float-up 16s linear infinite', animationDelay: '1s' }}></div>

      {/* --- Rotating Architectural Rings (Background) --- */}
      <div className="fixed top-1/2 left-1/2 w-[150vw] h-[150vw] md:w-[65vw] md:h-[65vw] border border-[#091F18]/5 rounded-full z-0 pointer-events-none animate-spin-slow opacity-60"></div>
      <div className="fixed top-1/2 left-1/2 w-[110vw] h-[110vw] md:w-[50vw] md:h-[50vw] border border-dashed border-[#C5A059]/10 rounded-full z-0 pointer-events-none animate-spin-reverse-slow opacity-80"></div>


      {/* --- Architectural Background Elements --- */}
      <div className="fixed top-0 bottom-0 left-8 md:left-20 w-[1px] bg-[#C5A059] opacity-15 hidden md:block z-0"></div>
      <div className="fixed top-0 bottom-0 right-8 md:right-20 w-[1px] bg-[#C5A059] opacity-15 hidden md:block z-0"></div>
      
      <div className="fixed top-8 left-8 font-sans text-[10px] tracking-[0.3em] text-[#0B221B]/40 hidden md:block z-0">REF. 24</div>
      <div className="fixed bottom-8 right-8 font-sans text-[10px] tracking-[0.3em] text-[#0B221B]/40 hidden md:block z-0">BRACCIO</div>

      {/* --- Main Dossier Container --- */}
      <main 
        className={`relative w-full max-w-[480px] bg-[#091F18] text-[#F2F0E9] rounded-2xl shadow-[0_35px_70px_-15px_rgba(5,20,15,0.6)] overflow-hidden transition-all duration-1000 ease-out transform border border-[#F2F0E9]/10 z-10
          ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
        `}
      >
        <div className="h-1 w-full bg-gradient-to-r from-[#8E793E] via-[#FAD961] to-[#8E793E]"></div>

        {/* --- Header Section --- */}
        <div className="relative p-8 pb-4 fluted-bg z-10 bg-[#091F18]">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-2 text-[#C5A059] gold-text-glow">
              <MapPin className="w-3 h-3" />
              <span className="font-sans text-[10px] uppercase tracking-[0.25em]">{profile.location}</span>
            </div>
            <button 
              onClick={handleShare}
              className="text-[#F2F0E9]/60 hover:text-[#C5A059] transition-colors duration-300"
            >
              {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
            </button>
          </div>

          <div className="flex flex-col items-center text-center">
             <div className="relative mb-6 group cursor-default">
                <div className="absolute -inset-2 rounded-full border border-t-[#C5A059] border-r-[#C5A059]/50 border-b-transparent border-l-transparent animate-[spin_4s_linear_infinite] opacity-90"></div>
                <div className="absolute -inset-1 rounded-full border border-[#F2F0E9]/10"></div>
                <div className="w-24 h-24 rounded-full bg-[#0B221B] flex items-center justify-center overflow-hidden shadow-2xl relative z-10 border border-[#C5A059]/20 gold-glow">
                    {/* UPDATED: Removed grayscale class */}
                    {profile.headshotUrl ? (
                         <img src={profile.headshotUrl} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                         <span className="font-display text-2xl text-[#C5A059]">{profile.initials}</span>
                      )}
                </div>
             </div>

             <h1 className="font-display text-3xl md:text-4xl tracking-widest text-[#F2F0E9] mb-2 uppercase gold-text-glow">
               {profile.name.split(" ")[0]} <span className="text-[#C5A059]">{profile.name.split(" ")[1]}</span>
             </h1>
             <p className="font-sans text-[10px] tracking-[0.3em] text-[#F2F0E9]/70 uppercase mb-1">
               {profile.title}
             </p>
          </div>
        </div>

        {/* --- Links Section --- */}
        <div className="relative px-6 py-6 bg-[#091F18]">
           <div className="flex items-center justify-center py-4 mb-4 opacity-30">
            <div className="h-[1px] w-12 bg-[#F2F0E9]"></div>
            <span className="font-serif italic text-xs mx-3 text-[#F2F0E9] font-medium">Directory</span>
            <div className="h-[1px] w-12 bg-[#F2F0E9]"></div>
          </div>

          <div className="flex flex-col space-y-4">
            {links.map((link, index) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative flex items-center justify-between p-1 rounded-xl transition-all duration-500 ease-out animate-float hover:paused
                  ${loaded ? 'opacity-100' : 'opacity-0'}
                `}
                style={{ 
                  transitionDelay: `${index * 150}ms`,
                  animationDelay: `${index * 1}s` 
                }}
              >
                <div className="absolute inset-0 bg-[#C5A059] rounded-xl opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-500"></div>
                <div className="relative w-full cream-card-gradient p-5 rounded-lg flex items-center justify-between border border-[#F2F0E9]/50 shadow-lg group-hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-1">
                    <div className="flex items-center gap-4">
                        <div className="bg-[#091F18] p-2.5 rounded-full text-[#C5A059] group-hover:scale-110 transition-transform duration-300 gold-glow">
                            {link.icon}
                        </div>
                        <div className="flex flex-col">
                            <span className="font-display text-lg tracking-wide text-[#091F18] font-bold leading-tight">
                            {link.title}
                            </span>
                            <span className="font-sans text-[9px] uppercase tracking-wider text-[#091F18]/60 mt-0.5">
                            {link.meta}
                            </span>
                        </div>
                    </div>
                    <div className="text-[#091F18]/40 group-hover:text-[#091F18] transition-colors duration-300 transform group-hover:-rotate-45 group-hover:translate-x-1">
                        <ArrowUpRight className="w-5 h-5" />
                    </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* --- Footer Section --- */}
        <div className="px-8 pb-10 pt-4 bg-[#091F18] relative z-10">
            <div className="grid grid-cols-2 gap-4 mb-10">
              <a href={`mailto:${contact.email}`} className="group p-4 bg-gradient-to-br from-[#F2F0E9]/5 to-transparent border border-[#C5A059]/20 hover:border-[#C5A059]/60 flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:bg-[#C5A059]/5 rounded-lg backdrop-blur-sm shadow-md hover:shadow-[0_0_15px_rgba(197,160,89,0.1)]">
                <Mail className="w-4 h-4 text-[#C5A059] drop-shadow-sm" />
                <span className="font-sans text-[10px] uppercase tracking-widest text-[#F2F0E9]/70 group-hover:text-[#F2F0E9]">Email</span>
              </a>
              <a href={`tel:${contact.phone}`} className="group p-4 bg-gradient-to-br from-[#F2F0E9]/5 to-transparent border border-[#C5A059]/20 hover:border-[#C5A059]/60 flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:bg-[#C5A059]/5 rounded-lg backdrop-blur-sm shadow-md hover:shadow-[0_0_15px_rgba(197,160,89,0.1)]">
                <Phone className="w-4 h-4 text-[#C5A059] drop-shadow-sm" />
                <span className="font-sans text-[10px] uppercase tracking-widest text-[#F2F0E9]/70 group-hover:text-[#F2F0E9]">Call</span>
              </a>
            </div>

            <div className="text-center flex flex-col items-center">
              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/30 to-transparent mb-6"></div>
              
              {/* UPDATED: Inverted to white for visibility */}
              <img 
                 src={profile.logoUrl} 
                 alt="Your Castle Real Estate" 
                 className="h-16 object-contain opacity-90 mb-4 hover:opacity-100 transition-opacity drop-shadow-lg brightness-0 invert"
                 onError={(e) => { e.target.style.display = 'none'; }}
              />
              
              <p className="font-sans text-[10px] text-[#F2F0E9]/60 uppercase tracking-wider mb-1">
                License #: FA.100107526
              </p>
              <p className="font-sans text-[9px] text-[#F2F0E9]/30 uppercase tracking-wider">
                All Rights Reserved
              </p>
            </div>
        </div>
        <div className="h-1 w-full bg-gradient-to-r from-[#8E793E] via-[#FAD961] to-[#8E793E]"></div>
      </main>
    </div>
  );
};

export default App;