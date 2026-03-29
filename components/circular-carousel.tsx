"use client"
import React, { useEffect } from "react"
import { Github, ChevronLeft, ChevronRight } from "lucide-react"
import useEmblaCarousel from "embla-carousel-react"

interface Project {
  title: string
  description: string
  url: string
  tags: string[]
}

const featuredProjects: Project[] = [
  {
    title: "ComicTranslate",
    description: "An image text translator specifically designed for comics and manga.",
    url: "https://github.com/Utkarsh23Raj/ComicTranslate",
    tags: ["Python", "Computer Vision"]
  },
  {
    title: "tastetrack",
    description: "A personalized tracking system for exploring tastes and dining experiences.",
    url: "https://github.com/Utkarsh23Raj/tastetrack",
    tags: ["React", "Next.js"]
  },
  {
    title: "GameRec",
    description: "A video game recommendation engine built using data science methodologies.",
    url: "https://github.com/Utkarsh23Raj/GameRec",
    tags: ["Jupyter", "Data Science"]
  },
  {
    title: "h-531496",
    description: "A private TypeScript-based workspace and application codebase.",
    url: "https://github.com/Utkarsh23Raj/h-531496",
    tags: ["TypeScript", "Private"]
  }
]

export function CircularCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" })

  const scrollPrev = () => emblaApi && emblaApi.scrollPrev()
  const scrollNext = () => emblaApi && emblaApi.scrollNext()

  return (
    <div className="relative w-full max-w-6xl mx-auto px-12 py-8">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex -ml-6 touch-pan-y">
          {featuredProjects.map((project) => (
            <div key={project.title} className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-6">
              <div className="h-full bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-[0_0_40px_rgba(0,0,0,0.3)] flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:border-[#7ec8e3]/50 group">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">{project.title}</h3>
                  <p className="text-white/70 mb-8 leading-relaxed line-clamp-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full bg-[#7ec8e3]/20 text-[#7ec8e3] border border-[#7ec8e3]/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex items-center justify-center gap-2 w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white font-medium transition-all group-hover:border-[#7ec8e3]/40 group-hover:text-[#7ec8e3]"
                >
                  <Github className="w-5 h-5" /> View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <button 
        onClick={scrollPrev}
        className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/30 hover:scale-110 transition-all shadow-xl"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button 
        onClick={scrollNext}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/30 hover:scale-110 transition-all shadow-xl"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  )
}
