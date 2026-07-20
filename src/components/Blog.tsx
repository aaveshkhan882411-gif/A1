import React from 'react';
import { Cpu, Calendar, MessageSquare, ArrowRight, BookOpen } from 'lucide-react';

interface BlogProps {
  onNavigate: (path: string) => void;
}

export const Blog: React.FC<BlogProps> = ({ onNavigate }) => {
  const posts = [
    {
      title: "Eliminating Lead Leakage: How Instant Qualification Boosts Enterprise Topline by 42%",
      excerpt: "Analyzing statistical records of 500+ corporate clients showing why standard 24-hour reply SLA results in up to 80% customer abandonment.",
      date: "July 12, 2024",
      readTime: "6 min read",
      category: "CONVERSION SCIENCE"
    },
    {
      title: "Behind the Architecture: Engineering Multi-threaded Cognitive Workforces",
      excerpt: "A deep engineering dive into low-latency voice AI nodes, secure private database schema models, and HubSpot webhook synchronization.",
      date: "June 28, 2024",
      readTime: "9 min read",
      category: "ENGINEERING"
    },
    {
      title: "Deploying Private LLMs on Obsidian Black Architectures: A SOC2 Compliance Framework",
      excerpt: "Unpacking the technical boundaries of hosting proprietary models behind isolated security clusters for global logistics and financial teams.",
      date: "May 15, 2024",
      readTime: "12 min read",
      category: "COMPLIANCE & SECURITY"
    }
  ];

  return (
    <div className="py-20 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold text-electric-blue uppercase tracking-widest bg-electric-blue/10 px-3 py-1 rounded-full border border-electric-blue/20">
          GROWTH INTEL LOGS
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">The GrowthAI Intelligence Journal</h1>
        <p className="text-sm text-gray-400">Read verified engineering breakdowns, SOC2 compliance frameworks, and AI-led conversions optimizations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post, idx) => (
          <div key={idx} className="glass-panel rounded-2xl border border-obsidian-border hover:border-electric-blue/40 flex flex-col justify-between overflow-hidden transition-all duration-300 group">

            {/* Top decorative art */}
            <div className="h-44 bg-gradient-to-tr from-obsidian-lighter via-[#11192E] to-indigo-950 flex items-center justify-center p-6 border-b border-obsidian-border relative">
              <div className="absolute inset-0 bg-[radial-gradient(rgba(0,240,255,0.06)_1px,transparent_1px)] bg-[size:15px_15px]" />
              <BookOpen className="w-10 h-10 text-gray-600 group-hover:text-electric-blue transition-colors relative z-10" />
            </div>

            <div className="p-6 space-y-4">
              <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest text-electric-blue">
                <span>{post.category}</span>
                <span className="text-gray-500">{post.readTime}</span>
              </div>
              <h3 className="text-sm font-extrabold text-white group-hover:text-electric-blue transition-colors leading-snug">
                {post.title}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                {post.excerpt}
              </p>
            </div>

            <div className="p-6 pt-0 border-t border-obsidian-border/40 mt-auto flex items-center justify-between text-xs text-gray-500">
              <span>{post.date}</span>
              <button className="flex items-center gap-1 text-electric-blue font-bold hover:underline">
                Read Article <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};
