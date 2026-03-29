import React from 'react';
import { Calendar } from 'lucide-react';

const feedPosts = [
  {
    id: 1,
    image: "/images/retro-pc.png",
    description: "Just finished building my new retro-themed portfolio desktop! Really loving the glassmorphism effects and the 3D rotating carousel. Can't wait to add more projects and refine the visuals even further.",
    date: "Today"
  },
  {
    id: 2,
    image: "/HomePageBackground3.jpg",
    description: "Experimenting with some new background aesthetics. The parallax scrolling effect paired gracefully with fixed full-screen covers is incredibly satisfying.",
    date: "Yesterday"
  },
  {
    id: 3,
    image: "/images/intro1.jpg",
    description: "Hello World! Setting up my corner of the internet. Big things are coming — focusing on Data Science, Python, and React based ecosystems.",
    date: "Last Week"
  }
];

export function FeedSection() {
  return (
    <div className="w-full max-w-3xl mx-auto space-y-12">
      {feedPosts.map(post => (
        <div key={post.id} className="bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.3)] group hover:border-white/40 transition-colors duration-500">
          {post.image && (
            <div className="relative w-full h-[350px] sm:h-[450px] overflow-hidden bg-black/60 border-b border-white/10">
              <img 
                src={post.image} 
                alt="Post attachment" 
                className="w-full h-full object-cover sm:object-contain transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
          )}
          <div className="p-8 md:p-10">
            <div className="flex items-center gap-2 text-white/50 text-sm font-medium mb-6 uppercase tracking-wider">
              <Calendar className="w-4 h-4" />
              <span>{post.date}</span>
            </div>
            <p className="text-white/90 leading-relaxed text-lg md:text-xl font-light">
              {post.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
