/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BLOG_POSTS } from '../data/tools';
import { BookOpen, Calendar, User, ArrowRight, X, ArrowLeft } from 'lucide-react';
import { AdBanner } from './AdBanner';

interface BlogViewProps {
  initialArticleId?: string;
  setActiveTab: (tab: string) => void;
}

export const BlogView: React.FC<BlogViewProps> = ({ initialArticleId, setActiveTab }) => {
  const [selectedPost, setSelectedPost] = useState<typeof BLOG_POSTS[0] | null>(() => {
    if (initialArticleId) {
      return BLOG_POSTS.find(p => p.id === initialArticleId) || BLOG_POSTS[0];
    }
    return null;
  });

  // Update page title and meta description for SEO when reading an article
  useEffect(() => {
    if (selectedPost) {
      document.title = selectedPost.seoTitle || selectedPost.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', selectedPost.metaDescription || selectedPost.excerpt);
      }
    } else {
      document.title = 'PDF Bloom Blog - Document Insights & Guides';
    }
  }, [selectedPost]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12 animate-in fade-in duration-300">
      
      <AdBanner />

      {!selectedPost ? (
        <>
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-purple-700 text-xs font-bold uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              <span>PDF Bloom Journal</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              Document Insights & Guides
            </h1>
            <p className="text-slate-600 text-lg">
              Expert tips on PDF productivity, AI research assistants, and secure document workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post) => (
              <div
                key={post.id}
                onClick={() => setSelectedPost(post)}
                className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="px-3 py-1 rounded-full bg-purple-50 text-purple-700 font-bold">
                      {post.category}
                    </span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-purple-700 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span className="flex items-center space-x-1.5">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    <span>{post.author}</span>
                  </span>
                  <span className="flex items-center space-x-1 text-purple-700 group-hover:translate-x-1 transition-transform">
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        /* Full Article View */
        <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-xs space-y-8">
          <button
            onClick={() => setSelectedPost(null)}
            className="flex items-center space-x-2 text-sm font-semibold text-purple-700 hover:text-purple-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </button>

          <div className="space-y-4">
            <span className="px-3.5 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold uppercase tracking-wider">
              {selectedPost.category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">{selectedPost.title}</h1>
            <p className="text-xs text-slate-500">By {selectedPost.author} • {selectedPost.date} • {selectedPost.readTime}</p>
          </div>

          <div className="prose prose-slate max-w-none text-base leading-relaxed text-slate-700 space-y-6 pt-4 border-t border-slate-100 whitespace-pre-wrap">
            {selectedPost.content}
          </div>

          <div className="pt-8 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={() => setSelectedPost(null)}
              className="px-6 py-3 rounded-xl bg-purple-700 text-white font-semibold text-sm hover:bg-purple-800 transition-colors"
            >
              Back to Journal
            </button>
            <button
              onClick={() => setActiveTab('tools')}
              className="px-6 py-3 rounded-xl bg-slate-100 text-slate-700 font-semibold text-sm hover:bg-slate-200 transition-colors"
            >
              Explore PDF Tools
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
