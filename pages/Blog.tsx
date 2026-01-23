import React from 'react';
import { BLOG_POSTS } from '../constants';
import { Calendar, User } from 'lucide-react';

export const Blog: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-brand-navy py-16 text-center text-white">
        <h1 className="text-4xl font-bold">Market Insights</h1>
        <p className="mt-4 text-slate-300">Educational articles to improve your trading IQ.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post) => (
                <div key={post.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg transition-all flex flex-col">
                    <div className="h-48 bg-slate-200 overflow-hidden">
                        <img src={post.image} alt={post.title} className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                        <div className="flex items-center text-xs text-slate-500 mb-3 space-x-3">
                            <span className="bg-brand-gold/10 text-brand-gold px-2 py-1 rounded font-semibold">{post.category}</span>
                            <span className="flex items-center"><Calendar size={12} className="mr-1"/> {post.date}</span>
                        </div>
                        <h3 className="text-xl font-bold text-brand-navy mb-3 line-clamp-2">{post.title}</h3>
                        <p className="text-slate-600 text-sm mb-4 line-clamp-3 flex-1">{post.excerpt}</p>
                        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                             <span className="flex items-center text-xs text-slate-500 font-medium">
                                <User size={12} className="mr-1" /> {post.author}
                             </span>
                             <button className="text-brand-navy text-sm font-bold hover:text-brand-gold transition-colors">Read More</button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};
