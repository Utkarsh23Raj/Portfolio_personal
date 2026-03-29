"use client"

import { useState, useEffect } from "react"
import { DesktopIcon } from "@/components/desktop-icon"
import { ModalWindow } from "@/components/modal-window"
import { Info, Link2, FolderOpen, Mail, Github, Twitter, Linkedin, ExternalLink, Star } from "lucide-react"
import { CircularCarousel } from "@/components/circular-carousel"
import { SkillsSection } from "@/components/skills-section"
import { FeedSection } from "@/components/feed-section"

type ModalType = "about" | "links" | "work" | "contact" | null

const backgrounds = [
  { src: '/HomePageBackground.mp4', type: 'video' },
  { src: '/HomePageBackground1.mp4', type: 'video' },
  { src: '/HomePageBackground2.gif', type: 'image' },
  { src: '/HomePageBackground3.jpg', type: 'image' }
]

export default function Portfolio() {
  const [activeModal, setActiveModal] = useState<ModalType>(null)
  const [bgIndex, setBgIndex] = useState(0)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <main className="min-h-screen relative overflow-x-hidden bg-transparent">
      {/* Background */}
      {backgrounds[bgIndex].type === 'video' ? (
        <video
          key={backgrounds[bgIndex].src}
          autoPlay
          loop
          muted
          playsInline
          className="fixed inset-0 w-full h-full object-contain object-center bg-[#050505] pointer-events-none"
          style={{ zIndex: -2 }}
        >
          <source src={backgrounds[bgIndex].src} type="video/mp4" />
        </video>
      ) : (
        <img
          key={backgrounds[bgIndex].src}
          src={backgrounds[bgIndex].src}
          alt="background"
          className="fixed inset-0 w-full h-full object-contain object-center bg-[#050505] pointer-events-none"
          style={{ zIndex: -2 }}
        />
      )}

      {/* Soft background overlay for readability */}
      <div className="fixed inset-0 bg-[#0a0a0f]/20 pointer-events-none" style={{ zIndex: -1 }} />

      {/* Mouse tracker glow */}
      <div 
        className="pointer-events-none fixed inset-0 z-0 mix-blend-screen"
        style={{
          background: `radial-gradient(500px circle at ${mousePos.x}px ${mousePos.y}px, rgba(126, 200, 227, 0.25), transparent 60%)`
        }}
      />

      {/* Pokeball icon in top left */}
      <div className="fixed top-4 left-4 z-20">
        <svg 
          viewBox="0 0 100 100" 
          className="w-10 h-10 cursor-pointer hover:scale-110 transition-transform"
          onClick={() => setBgIndex((prev) => (prev + 1) % backgrounds.length)}
        >
          <circle cx="50" cy="50" r="45" fill="white" stroke="#333" strokeWidth="6" />
          <path d="M 5,50 A 45,45 0 0,1 95,50 Z" fill="#ef4444" stroke="#333" strokeWidth="6" />
          <line x1="5" y1="50" x2="95" y2="50" stroke="#333" strokeWidth="6" />
          <circle cx="50" cy="50" r="16" fill="white" stroke="#333" strokeWidth="6" />
          <circle cx="50" cy="50" r="6" fill="#333" />
        </svg>
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
        {/* Star mascot */}
        <div className="mb-6">
          <div className="w-16 h-16 relative">
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
              <defs>
                <linearGradient id="starGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#a8d8ea" />
                  <stop offset="100%" stopColor="#7ec8e3" />
                </linearGradient>
              </defs>
              <path
                fill="url(#starGradient)"
                d="M50 5 L61 35 L95 35 L68 55 L79 90 L50 70 L21 90 L32 55 L5 35 L39 35 Z"
              />
              <circle cx="40" cy="45" r="4" fill="#333" />
              <circle cx="60" cy="45" r="4" fill="#333" />
              <path d="M42 58 Q50 65 58 58" stroke="#333" strokeWidth="2" fill="none" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Desktop Window */}
        <div className="w-full max-w-2xl relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out">
          <div className="rounded-2xl border border-white/20 overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.4)] bg-white/10 backdrop-blur-xl">
            {/* Window Title Bar */}
            <div className="flex items-center px-4 py-2 border-b border-white/20 bg-white/5">
              <span className="text-sm text-white/70">home</span>
            </div>
            
            {/* Window Content */}
            <div className="p-8 md:p-12 bg-transparent">
              {/* Greeting */}
              <div className="text-center mb-10">
                <h1 className="text-3xl md:text-4xl font-normal text-white">
                  hi! <span className="text-[#7ec8e3] font-serif italic">{"i'm Utkarsh Raj"}</span>
                </h1>
                <p className="text-white/60 mt-3 text-base">
                  developer, designer, and creator
                </p>
              </div>

              {/* Desktop Icons */}
              <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
                <DesktopIcon
                  icon={<Info className="w-10 h-10 md:w-12 md:h-12 text-white" strokeWidth={1.5} />}
                  label="about"
                  onClick={() => setActiveModal("about")}
                />
                <DesktopIcon
                  icon={<Link2 className="w-10 h-10 md:w-12 md:h-12 text-white" strokeWidth={1.5} />}
                  label="links"
                  onClick={() => setActiveModal("links")}
                />
                <DesktopIcon
                  icon={<FolderOpen className="w-10 h-10 md:w-12 md:h-12 text-white" strokeWidth={1.5} />}
                  label="work"
                  onClick={() => setActiveModal("work")}
                />
                <DesktopIcon
                  icon={<Mail className="w-10 h-10 md:w-12 md:h-12 text-white" strokeWidth={1.5} />}
                  label="contact"
                  onClick={() => setActiveModal("contact")}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Projects Section (Scroll down) */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-24 pb-32">
        <div className="w-full max-w-4xl text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-4 drop-shadow-2xl">Featured Projects</h2>
          <p className="text-white/60 text-lg">Scroll down to see some of my latest public and private repositories.</p>
        </div>
        <CircularCarousel />
      </div>

      {/* Skills & Learning Section */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-24 pb-32 bg-gradient-to-b from-transparent via-black/40 to-black/60">
        <div className="w-full max-w-5xl text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-4 drop-shadow-2xl">Skills & Learning</h2>
          <p className="text-white/60 text-lg">What I'm building with today, and what I'm exploring for tomorrow.</p>
        </div>
        <SkillsSection />
      </div>

      {/* Activity Feed Section */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-start px-4 py-24 pb-32 bg-black/60 border-t border-white/5">
        <div className="w-full max-w-3xl text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-4 drop-shadow-2xl">Activity Feed</h2>
          <p className="text-white/60 text-lg">My latest updates, thoughts, and snapshots.</p>
        </div>
        <FeedSection />
      </div>

      {/* Modals */}
      <ModalWindow
        title="about.txt"
        isOpen={activeModal === "about"}
        onClose={() => setActiveModal(null)}
      >
        <div className="space-y-4">
          <p className="text-white leading-relaxed">
            Welcome to my little corner of the internet! I&apos;m a creative developer who loves building
            beautiful and functional web experiences.
          </p>
          <p className="text-white/60 leading-relaxed">
            When I&apos;m not coding, you can find me exploring new design trends,
            playing video games, or enjoying a good cup of coffee. I can help you with web development,
            UI/UX design, and bringing your digital ideas to life.
            <img
              src="/images/intro1.jpg"
              className="rounded-xl w-full max-w-md border border-white/10 shadow-lg"
              alt="Utkarsh Raj"
            />
            I am currently pursuing my Bachelor&apos;s degree in Computer Science and Engineering at Manipal University Jaipur. I am passionate about learning new technologies and continuously improving my skills.
            I would love to connect with like-minded individuals and collaborate on exciting projects.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="px-3 py-1 text-sm rounded-full bg-[#7ec8e3]/20 text-[#7ec8e3]">React</span>
            <span className="px-3 py-1 text-sm rounded-full bg-[#7ec8e3]/20 text-[#7ec8e3]">TypeScript</span>
            <span className="px-3 py-1 text-sm rounded-full bg-[#7ec8e3]/20 text-[#7ec8e3]">Next.js</span>
            <span className="px-3 py-1 text-sm rounded-full bg-[#7ec8e3]/20 text-[#7ec8e3]">DataScience</span>
            <span className="px-3 py-1 text-sm rounded-full bg-[#7ec8e3]/20 text-[#7ec8e3]">Java</span>
            <span className="px-3 py-1 text-sm rounded-full bg-[#7ec8e3]/20 text-[#7ec8e3]">Python</span>
          </div>
        </div>
      </ModalWindow>

      <ModalWindow
        title="links.txt"
        isOpen={activeModal === "links"}
        onClose={() => setActiveModal(null)}
      >
        <div className="space-y-3">
          <a
            href="https://github.com/Utkarsh23Raj"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors group"
          >
            <Github className="w-5 h-5 text-white" />
            <span className="text-white flex-1">GitHub</span>
            <ExternalLink className="w-4 h-4 text-white/40 group-hover:text-[#7ec8e3] transition-colors" />
          </a>
          <a
            href="https://www.linkedin.com/in/utkarsh-raj-b82060280"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors group"
          >
            <Linkedin className="w-5 h-5 text-white" />
            <span className="text-white flex-1">LinkedIn</span>
            <ExternalLink className="w-4 h-4 text-white/40 group-hover:text-[#7ec8e3] transition-colors" />
          </a>
        </div>
      </ModalWindow>

      <ModalWindow
        title="work/"
        isOpen={activeModal === "work"}
        onClose={() => setActiveModal(null)}
      >
        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
          <a href="https://github.com/Utkarsh23Raj/ComicTranslate" target="_blank" rel="noopener noreferrer" className="block p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
            <h3 className="font-medium text-white mb-1 flex justify-between items-center">
              ComicTranslate
              <span className="text-[10px] px-2 py-0.5 rounded-full border border-white/20 text-white/60">Public</span>
            </h3>
            <p className="text-sm text-white/60 mb-2">An image text translator specifically designed for comics and manga.</p>
            <div className="flex flex-wrap gap-1">
              <span className="px-2 py-0.5 text-xs rounded bg-[#7ec8e3]/20 text-[#7ec8e3]">Python</span>
              <span className="px-2 py-0.5 text-xs rounded bg-[#7ec8e3]/20 text-[#7ec8e3]">Computer Vision</span>
            </div>
          </a>

          <a href="https://github.com/Utkarsh23Raj/tastetrack" target="_blank" rel="noopener noreferrer" className="block p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
            <h3 className="font-medium text-white mb-1 flex justify-between items-center">
              tastetrack
              <span className="text-[10px] px-2 py-0.5 rounded-full border border-white/20 text-white/60">Public</span>
            </h3>
            <p className="text-sm text-white/60 mb-2">A personalized tracking system for exploring tastes and dining experiences.</p>
            <div className="flex flex-wrap gap-1">
              <span className="px-2 py-0.5 text-xs rounded bg-[#7ec8e3]/20 text-[#7ec8e3]">React</span>
              <span className="px-2 py-0.5 text-xs rounded bg-[#7ec8e3]/20 text-[#7ec8e3]">Next.js</span>
            </div>
          </a>

          <a href="https://github.com/Utkarsh23Raj/GameRec" target="_blank" rel="noopener noreferrer" className="block p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
            <h3 className="font-medium text-white mb-1 flex justify-between items-center">
              GameRec
              <span className="text-[10px] px-2 py-0.5 rounded-full border border-white/20 text-white/60">Public</span>
            </h3>
            <p className="text-sm text-white/60 mb-2">A video game recommendation engine built using data science methodologies.</p>
            <div className="flex flex-wrap gap-1">
              <span className="px-2 py-0.5 text-xs rounded bg-[#7ec8e3]/20 text-[#7ec8e3]">Jupyter Notebook</span>
              <span className="px-2 py-0.5 text-xs rounded bg-[#7ec8e3]/20 text-[#7ec8e3]">Python</span>
              <span className="px-2 py-0.5 text-xs rounded bg-[#7ec8e3]/20 text-[#7ec8e3]">Data Science</span>
            </div>
          </a>

          <a href="https://github.com/Utkarsh23Raj/h-531496" target="_blank" rel="noopener noreferrer" className="block p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
            <h3 className="font-medium text-white mb-1 flex justify-between items-center">
              h-531496
              <span className="text-[10px] px-2 py-0.5 rounded-full border border-white/20 text-white/60">Private</span>
            </h3>
            <p className="text-sm text-white/60 mb-2">A private TypeScript-based workspace and application codebase.</p>
            <div className="flex flex-wrap gap-1">
              <span className="px-2 py-0.5 text-xs rounded bg-[#7ec8e3]/20 text-[#7ec8e3]">TypeScript</span>
            </div>
          </a>
        </div>
      </ModalWindow>

      <ModalWindow
        title="contact.txt"
        isOpen={activeModal === "contact"}
        onClose={() => setActiveModal(null)}
      >
        <div className="text-center space-y-4">
          <p className="text-white">Want to work together or just say hi?</p>
          <p className="text-white/60 text-sm">I&apos;d love to hear from you!</p>
          <a
            href="mailto:hello@example.com"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#7ec8e3] text-[#0a0a0f] font-medium hover:opacity-90 transition-opacity"
          >
            <Mail className="w-4 h-4" />
            Say Hello
          </a>
        </div>
      </ModalWindow>

    </main>
  )
}
