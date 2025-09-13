import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Github, Linkedin, Mail, MapPin, ExternalLink, Code, Terminal, Zap, Database, X } from 'lucide-react';
import profilePic from './assets/profile.jpg';
import soleilScreenshot from './assets/Soleil.png';
import gonegosyoScreenshot from './assets/GoNegosyo.png';
import threatwatchScreenshot from './assets/threatwatch.png';
import internship1 from './assets/internship1.jpg';
import myCV from './assets/Clark_Aquino_CV.pdf';
// Enhanced Code Rain Effect
const CodeRain = () => {
  const chars = '';
  const [drops, setDrops] = useState([]);
  
  useEffect(() => {
    const newDrops = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 4,
      chars: Array.from({ length: 25 }, () => chars[Math.floor(Math.random() * chars.length)])
    }));
    setDrops(newDrops);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none opacity-5 overflow-hidden z-0">
      {drops.map((drop) => (
        <div
          key={drop.id}
          className="absolute text-green-400 text-xs font-mono select-none animate-rain"
          style={{
            left: `${drop.x}%`,
            animationDelay: `${drop.delay}s`,
            animationDuration: `${drop.duration}s`,
            '--drop-height': '100vh'
          }}
        >
          {drop.chars.map((char, i) => (
            <div 
              key={i} 
              className="opacity-0 animate-matrix-char"
              style={{
                animationDelay: `${i * 0.05}s`,
                animationDuration: '3s'
              }}
            >
              {char}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

// Enhanced Animated Background with floating blobs
const AnimatedBackground = () => (
  <div className="absolute inset-0 w-full h-full -z-20 pointer-events-none overflow-hidden">
    {/* Main gradient */}
    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-25 to-pink-50" />
    
    {/* Floating blobs with enhanced animations */}
    <div className="absolute w-[800px] h-[800px] bg-gradient-to-r from-blue-200 to-purple-300 rounded-full blur-3xl opacity-30 animate-float-slow" 
         style={{ left: '-200px', top: '-300px' }} />
    
    <div className="absolute w-[600px] h-[600px] bg-gradient-to-r from-pink-200 to-orange-300 rounded-full blur-2xl opacity-25 animate-float-reverse" 
         style={{ right: '-150px', bottom: '-200px' }} />
    
    <div className="absolute w-[400px] h-[400px] bg-gradient-to-r from-purple-200 to-blue-400 rounded-full blur-xl opacity-20 animate-float-diagonal" 
         style={{ left: '60vw', top: '40vh' }} />
    
    <div className="absolute w-[300px] h-[300px] bg-gradient-to-r from-indigo-300 to-purple-400 rounded-full blur-lg opacity-15 animate-float-orbit" 
         style={{ left: '20vw', top: '60vh' }} />
    
    <div className="absolute w-[250px] h-[250px] bg-gradient-to-r from-pink-300 to-rose-400 rounded-full blur-lg opacity-20 animate-float-gentle" 
         style={{ right: '25vw', bottom: '40vh' }} />
         
    <div className="absolute w-[200px] h-[200px] bg-gradient-to-r from-cyan-200 to-blue-300 rounded-full blur-md opacity-25 animate-float-up-down" 
         style={{ left: '40vw', top: '20vh' }} />
  </div>
);

// Cursor Glow Effect
const CursorGlow = () => {
  useEffect(() => {
    const cursor = document.createElement('div');
    cursor.className = 'cursor-glow';
    cursor.style.cssText = `
      position: fixed;
      pointer-events: none;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(59, 130, 246, 0.8) 0%, rgba(59, 130, 246, 0.3) 50%, transparent 100%);
      z-index: 9999;
      mix-blend-mode: screen;
      transition: transform 0.1s ease-out;
      transform: translate(-50%, -50%) scale(1);
    `;
    document.body.appendChild(cursor);

    let mouseX = 0, mouseY = 0;
    let currentX = 0, currentY = 0;

    const updateCursor = () => {
      currentX += (mouseX - currentX) * 0.1;
      currentY += (mouseY - currentY) * 0.1;
      cursor.style.left = `${currentX}px`;
      cursor.style.top = `${currentY}px`;
      requestAnimationFrame(updateCursor);
    };

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseDown = () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
    };

    const handleMouseUp = () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    updateCursor();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      if (document.body.contains(cursor)) {
        document.body.removeChild(cursor);
      }
    };
  }, []);
  return null;
};

// Image Modal Component
const ImageModal = ({ src, alt, isOpen, onClose }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="relative max-w-7xl max-h-full">
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors z-10"
        >
          <X className="w-8 h-8" />
        </button>
        <img
          src={src}
          alt={alt}
          className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl animate-scale-in"
          onClick={(e) => e.stopPropagation()}
        />
      </div>
      <div 
        className="absolute inset-0 cursor-pointer"
        onClick={onClose}
      />
    </div>
  );
};

// Enhanced Terminal Game
const TerminalGame = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState(['🚀 Welcome to DevTerminal v2.0! Type "help" for commands.']);
  const [score, setScore] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

  const commands = {
    help: () => ['📋 Available commands:', '• hello - Greet the system', '• date - Show current time', '• clear - Clear terminal', '• joke - Random dev joke', '• skills - Show tech stack', '• portfolio - View projects', '• easter - Find hidden feature'],
    hello: () => { setScore(s => s + 1); return [`👋 Hello Developer! Score: ${score + 1}`, '🎯 Keep exploring for more points!']; },
    date: () => [`⏰ ${new Date().toLocaleString()}`, '📅 Time flies when you\'re coding!'],
    clear: () => { setOutput(['🚀 Terminal cleared! Ready for new commands.']); return []; },
    joke: () => ['😄 Why do programmers prefer dark mode?', '💡 Because light attracts bugs! 🐛', '+1 point for laughing!'].map(line => { if(line.includes('+1')) setScore(s => s + 1); return line; }),
    skills: () => ['🔧 Tech Stack Loading...', '⚛️  React & Next.js', '🟢 Node.js & Express', '🍃 MongoDB & Firebase', '🐍 Python & JavaScript', '🎨 TailwindCSS', '🚀 Full stack ready!'],
    portfolio: () => ['📂 Featured Projects:', '🏨 Soleil - Hotel Booking System', '🏃‍♂️ FitQuest - Gamified Fitness App', '💼 GoNegosyo - Business Platform', '🛡️ ThreatWatch - Security Dashboard', '⭐ Scroll down to see them all!'],
    easter: () => { setScore(s => s + 10); return ['🎉 EASTER EGG FOUND!', '🏆 +10 Bonus Points!', '🌟 You are a true explorer!']; }
  };

  const typeWriter = (text, callback) => {
    setIsTyping(true);
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setOutput(prev => {
          const newOutput = [...prev];
          newOutput[newOutput.length - 1] = text.substring(0, i + 1);
          return newOutput;
        });
        i++;
      } else {
        clearInterval(timer);
        setIsTyping(false);
        if (callback) callback();
      }
    }, 30);
  };

  const handleCommand = (cmd) => {
    if (!cmd.trim()) return;
    
    const command = cmd.toLowerCase().trim();
    setOutput(prev => [...prev, `$ ${cmd}`]);
    
    setTimeout(() => {
      const result = commands[command] ? commands[command]() : [`❌ Command not found: ${cmd}`, '💡 Type "help" to see available commands'];
      if (result.length > 0) {
        result.forEach((line, index) => {
          setTimeout(() => {
            setOutput(prev => [...prev, line]);
          }, index * 100);
        });
      }
    }, 200);
    
    setInput('');
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 rounded-xl p-6 font-mono text-sm max-w-md shadow-2xl border border-blue-500/30 animate-glow">
      <div className="flex items-center mb-4 text-green-400">
        <Terminal className="w-5 h-5 mr-2 animate-pulse" />
        <span className="text-lg">DevTerminal</span>
        <div className="ml-auto flex items-center space-x-2">
          <span className="text-yellow-400">⭐ {score}</span>
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
        </div>
      </div>
      <div className="bg-black/50 rounded-lg p-4 h-48 overflow-y-auto text-green-300 text-xs backdrop-blur-sm scrollbar-thin scrollbar-track-gray-800 scrollbar-thumb-green-500">
        {output.map((line, i) => (
          <div key={i} className="mb-1 animate-slide-in">{line}</div>
        ))}
      </div>
      <div className="flex items-center mt-3 bg-black/30 rounded-lg p-2">
        <span className="text-green-400 mr-2 animate-pulse">$</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && !isTyping && handleCommand(input)}
          className="bg-transparent text-green-300 outline-none flex-1 placeholder-green-500/50"
          placeholder="type a command..."
          disabled={isTyping}
        />
        {isTyping && <div className="text-yellow-400 animate-spin">⚡</div>}
      </div>
    </div>
  );
};

// Certifications data
const certifications = [
  {
    title: "CCNAv7: Enterprise Networking, Security, and Automation (Cisco)",
    description: [
      "Configured OSPFv2, NAT, and ACLs to enhance security and scalability.",
      "Optimized and monitored scalable architectures; explored QoS, SDN, and automation technologies."
    ],
    badge: (
      <div className="flex justify-center my-4">
        <div
          dangerouslySetInnerHTML={{
            __html: `<div data-iframe-width="150" data-iframe-height="270" data-share-badge-id="cc766518-8c4f-4d50-8df3-bdf710a36ace" data-share-badge-host="https://www.credly.com"></div>`
          }}
        />
      </div>
    )
  },
  {
    title: "Cisco Certified DevNet Associate",
    description: [
      "Applied Python, REST APIs, and Linux for automation and integration.",
      "Deployed and secured apps/services in cloud environments using DevNet tools and Cisco platforms."
    ],
    badge: (
      <div className="flex justify-center my-4">
        <div
          dangerouslySetInnerHTML={{
            __html: `<div data-iframe-width="150" data-iframe-height="270" data-share-badge-id="77e1d818-6c99-40bb-a811-97d2e8dabfab" data-share-badge-host="https://www.credly.com"></div>`
          }}
        />
      </div>
    )
  },
  {
    title: "Cisco Certified CyberOps Associate",
    description: [
      "Demonstrated skills in cybersecurity operations, monitoring, and threat analysis.",
      "Prepared for roles in SOC environments and incident response."
    ],
    badge: (
      <div className="flex justify-center my-4">
        <div
          dangerouslySetInnerHTML={{
            __html: `<div data-iframe-width="150" data-iframe-height="270" data-share-badge-id="109f47a4-00d6-431a-89ae-4f506d116fa4" data-share-badge-host="https://www.credly.com"></div>`
          }}
        />
      </div>
    )
  },
  {
    title: "IT Specialist - Networking",
    description: [
      "Validated foundational networking skills and concepts.",
      "Demonstrated ability to configure, manage, and troubleshoot network devices."
    ],
    badge: (
      <div className="flex justify-center my-4">
        <div
          dangerouslySetInnerHTML={{
            __html: `<div data-iframe-width="150" data-iframe-height="270" data-share-badge-id="e5c07349-a763-4800-a132-e312d2f75958" data-share-badge-host="https://www.credly.com"></div>`
          }}
        />
      </div>
    )
  },
  {
    title: "IT Specialist - Python",
    description: [
      "Demonstrated proficiency in Python programming and problem solving.",
      "Certified for foundational Python development skills."
    ],
    badge: (
      <div className="flex justify-center my-4">
        <div
          dangerouslySetInnerHTML={{
            __html: `<div data-iframe-width="150" data-iframe-height="270" data-share-badge-id="6cd5ffcf-b2e6-43af-af48-7507a03d695c" data-share-badge-host="https://www.credly.com"></div>`
          }}
        />
      </div>
    )
  }
];
// Projects data
const projects = [
  {
    title: "Soleil (Hotel Booking System)",
    description: "A comprehensive web application for managing hotel reservations with intuitive booking flow, real-time availability tracking, and seamless customer experience.",
    tech: ["PHP", "Tailwind CSS", "SQL"],
    color: "from-blue-600 to-blue-800",
    screenshot: soleilScreenshot
  },
  {
    title: "FitQuest (Capstone Project)",
    description: "Gamified fitness mobile app featuring motion-tracking technology, reward systems, and social challenges to encourage healthy habits and sustained user engagement.",
    tech: ["Kotlin", "NodeJS", "Firebase"],
    color: "from-emerald-600 to-emerald-800"
  },
  {
    title: "GoNegosyo (Entrepreneurship Support Platform)",
    description: "Multi-step React platform with conditional logic for entrepreneurs, integrated with Philippines province database for localized business mentorship programs.",
    tech: ["React", "Express", "MongoDB"],
    color: "from-indigo-600 to-indigo-800",
    screenshot: gonegosyoScreenshot
  },
  {
    title: "ThreatWatch",
    description: "Comprehensive cybersecurity website platform with CMS-powered admin dashboard for IT companies to manage content, threats, and security insights.",
    tech: ["Next.js", "TailwindCSS"],
    color: "from-gray-600 to-gray-800",
    screenshot: threatwatchScreenshot
  }
];

// Experience data
const experience = [
  {
    title: "Full Stack Developer (Intern)",
    company: "Highly Succeed Inc.",
    period: "January 2025 - July 2025",
    description: "Developed full-stack web applications using React, Next.js, and Node.js. Contributed to CMS integration, API development, and responsive UI implementation with TailwindCSS and Framer Motion. Gained hands-on experience in deploying projects to cloud platforms and collaborating in an agile team environment."
  }
];

// Tech Stack data
const techStack = [
  { name: 'React', icon: '⚛️', category: 'Frontend', level: 90 },
  { name: 'Next.js', icon: '▲', category: 'Frontend', level: 85 },
  { name: 'React Native', icon: '📱', category: 'Mobile', level: 80 },
  { name: 'Node.js', icon: '🟢', category: 'Backend', level: 85 },
  { name: 'Express.js', icon: '🚀', category: 'Backend', level: 80 },
  { name: 'MongoDB', icon: '🍃', category: 'Database', level: 75 },
  { name: 'Firebase', icon: '🔥', category: 'Backend', level: 80 },
  { name: 'Python', icon: '🐍', category: 'Language', level: 85 },
  { name: 'JavaScript', icon: '💛', category: 'Language', level: 90 },
  { name: 'TailwindCSS', icon: '🎨', category: 'Styling', level: 95 },
  { name: 'Git', icon: '📚', category: 'Tools', level: 85 },
  { name: 'Vercel', icon: '◢', category: 'Deployment', level: 80 }
];

// Tech Card Component
const TechCard = ({ tech, index }) => (
  <div
    className="group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-xl p-6 hover:border-blue-500 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:scale-105 animate-fade-in-up"
    style={{
      animationDelay: `${index * 100}ms`
    }}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative z-10">
      <div className="text-4xl mb-3 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">
        {tech.icon}
      </div>
      <h3 className="font-bold text-gray-800 mb-2 text-lg group-hover:text-blue-600 transition-colors">{tech.name}</h3>
      <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full group-hover:bg-blue-100 group-hover:text-blue-600 transition-all duration-300">
        {tech.category}
      </span>
      {/* Skill Level Bar */}
      <div className="mt-3 bg-gray-200 rounded-full h-2 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1000 group-hover:shadow-lg"
          style={{ width: `${tech.level}%`, transitionDelay: `${index * 50}ms` }}
        />
      </div>
      <span className="text-xs text-gray-600 mt-1 block">{tech.level}%</span>
    </div>
  </div>
);

// Project Card Component
const ProjectCard = ({ project, index }) => {
  const [modalImage, setModalImage] = useState(null);

  return (
    <>
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-700 overflow-hidden group hover:-translate-y-4 hover:scale-102 animate-fade-in-up border border-gray-100"
           style={{ animationDelay: `${index * 200}ms` }}>
        <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden cursor-pointer`}
             onClick={() => project.screenshot && setModalImage({ src: project.screenshot, alt: project.title })}>
          {project.screenshot ? (
            <img src={project.screenshot} alt={project.title} className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-700" />
          ) : (
            <Code className="w-16 h-16 text-white z-10 group-hover:scale-125 transition-transform duration-500" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          {project.screenshot && (
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white font-semibold">Click to view full size</div>
            </div>
          )}
        </div>
        <div className="p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors duration-300">{project.title}</h3>
          <p className="text-gray-600 mb-6 text-sm leading-relaxed">{project.description}</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((tech, i) => (
              <span key={i} className="px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 rounded-full text-xs font-semibold hover:from-blue-100 hover:to-blue-200 hover:text-blue-700 transition-all duration-300 hover:scale-105">
                {tech}
              </span>
            ))}
          </div>
          <button className="flex items-center text-blue-600 hover:text-blue-800 font-bold transition-all duration-300 hover:translate-x-2 group/btn">
            View Project 
            <ExternalLink className="w-4 h-4 ml-2 group-hover/btn:scale-125 transition-transform duration-300" />
          </button>
        </div>
      </div>
      
      <ImageModal 
        src={modalImage?.src} 
        alt={modalImage?.alt} 
        isOpen={!!modalImage} 
        onClose={() => setModalImage(null)} 
      />
    </>
  );
};

// Main App Component
const App = () => {
  const [currentSection, setCurrentSection] = useState(0);
  const [modalImage, setModalImage] = useState(null);
  const sectionsRef = useRef([]);
const [isScrolled, setIsScrolled] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    const windowHeight = window.innerHeight;

    // Update active section
    sectionsRef.current.forEach((section, index) => {
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= windowHeight / 2 && rect.bottom >= windowHeight / 2) {
          setCurrentSection(index);
        }
      }
    });

    // Update navbar scroll state
    if (window.scrollY > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);

useEffect(() => {
  const script = document.createElement("script");
  script.src = "https://cdn.credly.com/assets/utilities/embed.js";
  script.async = true;
  document.body.appendChild(script);

  return () => {
    if (document.body.contains(script)) {
      document.body.removeChild(script);
    }
  };
}, []);
  // Add custom CSS for animations
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes float-slow {
        0%, 100% { transform: translate(0, 0) rotate(0deg); }
        33% { transform: translate(30px, -30px) rotate(120deg); }
        66% { transform: translate(-20px, 20px) rotate(240deg); }
      }
      @keyframes float-reverse {
        0%, 100% { transform: translate(0, 0) rotate(0deg); }
        50% { transform: translate(-40px, -40px) rotate(180deg); }
      }
      @keyframes float-diagonal {
        0%, 100% { transform: translate(0, 0) rotate(0deg); }
        25% { transform: translate(20px, -20px) rotate(90deg); }
        50% { transform: translate(40px, 0px) rotate(180deg); }
        75% { transform: translate(20px, 20px) rotate(270deg); }
      }
      @keyframes float-orbit {
        0% { transform: translate(0, 0) rotate(0deg); }
        25% { transform: translate(30px, -15px) rotate(90deg); }
        50% { transform: translate(0, -30px) rotate(180deg); }
        75% { transform: translate(-30px, -15px) rotate(270deg); }
        100% { transform: translate(0, 0) rotate(360deg); }
      }
      @keyframes float-gentle {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-20px) rotate(180deg); }
      }
      @keyframes float-up-down {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-25px); }
      }
      @keyframes rain {
        0% { transform: translateY(-100vh) opacity(1); }
        100% { transform: translateY(100vh) opacity(0); }
      }
      @keyframes matrix-char {
        0% { opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { opacity: 0; }
      }
      @keyframes fade-in {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes scale-in {
        from { transform: scale(0.8); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
      }
      @keyframes fade-in-up {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes slide-in {
        from { opacity: 0; transform: translateX(-10px); }
        to { opacity: 1; transform: translateX(0); }
      }
      @keyframes glow {
        0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
        50% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.6); }
      }
      .animate-float-slow { animation: float-slow 20s infinite ease-in-out; }
      .animate-float-reverse { animation: float-reverse 25s infinite ease-in-out; }
      .animate-float-diagonal { animation: float-diagonal 18s infinite ease-in-out; }
      .animate-float-orbit { animation: float-orbit 30s infinite ease-in-out; }
      .animate-float-gentle { animation: float-gentle 15s infinite ease-in-out; }
      .animate-float-up-down { animation: float-up-down 12s infinite ease-in-out; }
      .animate-rain { animation: rain linear infinite; }
      .animate-matrix-char { animation: matrix-char 3s infinite; }
      .animate-fade-in { animation: fade-in 0.6s ease-out forwards; opacity: 0; }
      .animate-scale-in { animation: scale-in 0.4s ease-out forwards; }
      .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; opacity: 0; }
      .animate-slide-in { animation: slide-in 0.3s ease-out forwards; }
      .animate-glow { animation: glow 2s infinite ease-in-out; }
      .scrollbar-thin { scrollbar-width: thin; }
      .scrollbar-track-gray-800 { scrollbar-color: rgb(31 41 55) transparent; }
      .scrollbar-thumb-green-500 { scrollbar-color: rgb(34 197 94) rgb(31 41 55); }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div className="min-h-screen relative text-gray-900 overflow-x-hidden">
      <AnimatedBackground />
      <CursorGlow />
      <CodeRain />
      
      {/* Navigation */}
     <nav   className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
    isScrolled ? "bg-white shadow-md" : "bg-transparent"
  }`}
>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-3xl font-bold">
              <span className={`transition-colors duration-300 ${isScrolled ? 'text-blue-600 hover:text-blue-700' : 'text-white hover:text-blue-200'}`}>CA</span>
              <span className={`transition-colors duration-300 ${isScrolled ? 'text-orange-500 hover:text-orange-600' : 'text-orange-300 hover:text-orange-200'}`}>JA</span>
            </div>
            <div className="hidden md:flex space-x-2">
              {['', 'About', 'Skills', 'Certifications', 'Projects', 'Experience', 'Contact'].map((item, index) => (

                <button
                  key={item}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:shadow-lg ${
                   currentSection === index && currentSection !== 0
  ? 'text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg'
                      : isScrolled
                        ? 'text-gray-600 hover:text-blue-600 hover:bg-white/50 backdrop-blur-sm'
                        : 'text-white/90 hover:text-white hover:bg-white/20 backdrop-blur-sm'
                  }`}
                  onClick={() => sectionsRef.current[index]?.scrollIntoView({ behavior: 'smooth' })}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

{/* Hero Section */}
      <section
        ref={el => sectionsRef.current[0] = el}
        className="min-h-screen flex items-center justify-center py-20 relative"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          {/* Profile Image */}
          <div className="relative mb-12 inline-block animate-fade-in">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full opacity-20 blur-2xl animate-pulse" />
            <img
              src={profilePic}
              alt="Clark Aquino"
              className="w-48 h-48 rounded-full object-cover shadow-2xl relative z-10 border-4 border-white hover:scale-105 transition-all duration-500"
              style={{ objectPosition: 'top' }}
            />
          </div>
          
          {/* Name and Title */}
          <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <h1 className="text-5xl lg:text-7xl font-black mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent leading-tight">
              CLARK ARVIN
              <br />
              <span className="text-4xl lg:text-6xl">JAMES AQUINO</span>
            </h1>
            
            <h2 className="text-2xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-8">
            Full Stack Web Developer
            </h2>
            
            <p className="text-xl text-gray-700 mb-12 max-w-2xl mx-auto leading-relaxed">
              Crafting digital experiences that bridge creativity and functionality
            </p>
            
            {/* Social Links */}
            <div className="flex justify-center space-x-6">
              <a href="https://github.com/clrkyyy" className="group p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <Github className="w-6 h-6 text-gray-700 group-hover:text-blue-600 transition-colors" />
              </a>
              <a href="https://www.linkedin.com/in/clark-arvin-james-aquino-1150082b2/" className="group p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <Linkedin className="w-6 h-6 text-gray-700 group-hover:text-blue-600 transition-colors" />
              </a>
              <a href="#" className="group p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <Mail className="w-6 h-6 text-gray-700 group-hover:text-blue-600 transition-colors" />
              </a>
            </div>
            <div className="mt-10">
              <a
                href={myCV}
                download="Clark_Aquino_CV.pdf"
                className="px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300
                          bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg
                          hover:scale-105 hover:-translate-y-1 hover:shadow-xl"
              >
                Download CV
              </a>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-gray-400" />
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="py-16 bg-white/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center bg-white/80 backdrop-blur-sm rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <Zap className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <span className="text-4xl font-bold text-gray-800 block mb-2">5+</span>
              <p className="text-gray-600 font-semibold">Certifications</p>
            </div>
            
            <div className="text-center bg-white/80 backdrop-blur-sm rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <Database className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <span className="text-4xl font-bold text-gray-800 block mb-2">10+</span>
              <p className="text-gray-600 font-semibold">Technologies</p>
            </div>
            
            <div className="text-center bg-white/80 backdrop-blur-sm rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <Code className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <span className="text-4xl font-bold text-gray-800 block mb-2">4+</span>
              <p className="text-gray-600 font-semibold">Major Projects</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
   <section
  ref={el => sectionsRef.current[1] = el}
  className="py-24">
  <div className="max-w-4xl mx-auto px-6 text-center">
    <h2 className="text-4xl font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
      About Me
    </h2>
    <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
      I’m more of a front-end developer right now—I enjoy working on the design side, making sure things look 
      clean and run smooth for people using them. Most of the projects I’ve done so far leaned on that, from 
      websites to bigger apps during school. At the same time, I’m setting my eyes on learning data engineering. 
      I want to understand how data moves behind the scenes and how to build pipelines that support real apps. 
      For me, it’s about keeping what I already know in front-end and pushing myself to grow in a new field.
    </p>

    {/* Terminal Game */}
    <div className="flex justify-center mt-16">
      <TerminalGame />
    </div>
  </div>
</section>

      {/* Skills Section */}
      <section
        ref={el => sectionsRef.current[2] = el}
        className="py-32 relative"
      >
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-20 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            Tech Stack & Skills
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {techStack.map((tech, index) => (
              <TechCard key={tech.name} tech={tech} index={index} />
            ))}
          </div>
        </div>
      </section>

   {/* Certifications Section */}
      <section
        ref={el => sectionsRef.current[3] = el}
        className="py-32 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50"
      >
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-20 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            Certifications & Achievements
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Credly Badge */}
                {cert.badge}
                
                <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                  {cert.title}
                </h3>
                <ul className="space-y-2">
                  {cert.description.map((item, i) => (
                    <li
                      key={i}
                      className="text-gray-600 text-sm flex items-start"
                    >
                      <span className="text-blue-500 mr-2 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Projects Section */}
      <section
        ref={el => sectionsRef.current[4] = el}
        className="py-32"
      >
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-20 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        ref={el => sectionsRef.current[5] = el}
        className="py-32 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50"
      >
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-20 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            Professional Experience
          </h2>
          <div className="max-w-4xl mx-auto">
            {experience.map((exp, index) => (
              <div
                key={index}
                className="bg-white/90 backdrop-blur-sm rounded-2xl p-10 shadow-xl hover:shadow-2xl transition-all duration-500 animate-fade-in-up"
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{exp.title}</h3>
                    <p className="text-xl text-blue-600 font-semibold">{exp.company}</p>
                  </div>
                  <span className="text-gray-500 bg-gray-100 px-4 py-2 rounded-full">{exp.period}</span>
                </div>
                <p className="text-gray-600 leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        ref={el => sectionsRef.current[6] = el}
        className="py-32"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            Let's Connect
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            Ready to build something amazing together? Let's talk!
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-12">
            <a href="mailto:clarkjamesaquino0@gmail.com" className="flex items-center space-x-3 text-gray-700 hover:text-blue-600 transition-colors group">
              <Mail className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span className="text-lg">aquinoclark27@gmail.com</span>
            </a>
            <div className="flex items-center space-x-3 text-gray-700">
              <MapPin className="w-6 h-6" />
              <span className="text-lg">Mandaluyong City, Philippines</span>
            </div>
          </div>
          
          <div className="mt-16 flex justify-center space-x-8">
            <a href="https://github.com/clrkyyy" className="group p-4 bg-white rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <Github className="w-8 h-8 text-gray-700 group-hover:text-blue-600 transition-colors" />
            </a>
            <a href="https://www.linkedin.com/in/clark-arvin-james-aquino-1150082b2/" className="group p-4 bg-white rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <Linkedin className="w-8 h-8 text-gray-700 group-hover:text-blue-600 transition-colors" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-gray-900 text-gray-400 text-center">
        <p>&copy; 2025 Clark Arvin James Aquino. All rights reserved.</p>
      </footer>
      
      <ImageModal 
        src={modalImage?.src} 
        alt={modalImage?.alt} 
        isOpen={!!modalImage} 
        onClose={() => setModalImage(null)} 
      />
    </div>
  );
};


export default App;