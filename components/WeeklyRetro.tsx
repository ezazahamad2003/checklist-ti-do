'use client';

import { useState, useEffect } from 'react';
import { articles } from '@/lib/articles';

// Content is now pre-formatted HTML, so we just return it as-is
const parseMarkdown = (content: string): string => {
  return content;
};

export default function WeeklyRetro() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isClient, setIsClient] = useState(false);

  // Set client-side rendering
  useEffect(() => {
    setIsClient(true);
    // Show the latest article (first in array)
    setCurrentIndex(0);
  }, []);

  const handlePrevious = () => {
    if (currentIndex < articles.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  // Don't render until client-side to avoid hydration mismatch
  if (!isClient || articles.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">Loading articles...</p>
      </div>
    );
  }

  const currentArticle = articles[currentIndex];

  return (
    <div className="w-full max-w-none">
      {/* Article Display - Dark Theme, Full Width */}
      <div className="bg-gray-800 rounded-lg shadow-xl border border-gray-700 p-6 min-h-[80vh]">
        {/* Header */}
        <div className="mb-6 pb-4 border-b border-gray-700">
          <h1 className="text-3xl font-bold text-gray-100 mb-2">
            {currentArticle.title}
          </h1>
          <div className="flex items-center gap-3 text-sm text-gray-400">
            <span>{currentArticle.weekLabel}</span>
            <span>•</span>
            <time>
              {new Date(currentArticle.createdAt).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </time>
          </div>
        </div>

        {/* Content - Tighter spacing */}
        <div 
          className="prose prose-invert prose-lg max-w-none font-sans text-gray-300 leading-relaxed text-base"
          dangerouslySetInnerHTML={{ __html: parseMarkdown(currentArticle.content) }}
        />
      </div>

      {/* Navigation Footer */}
      <div className="mt-4 flex justify-between items-center">
        <button
          onClick={handlePrevious}
          disabled={currentIndex === articles.length - 1}
          className="px-3 py-1.5 text-sm font-medium text-gray-400 hover:text-gray-100 disabled:text-gray-600 disabled:cursor-not-allowed transition-colors"
        >
          ← Previous
        </button>
        
        <span className="text-sm text-gray-500">
          Retro {currentIndex + 1} of {articles.length}
        </span>
        
        <button
          onClick={handleNext}
          disabled={currentIndex === 0}
          className="px-3 py-1.5 text-sm font-medium text-gray-400 hover:text-gray-100 disabled:text-gray-600 disabled:cursor-not-allowed transition-colors"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
