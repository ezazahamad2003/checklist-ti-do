'use client';

import { useState } from 'react';
import WeeklyRetro from '@/components/WeeklyRetro';
import TodoList from '@/components/TodoList';

type TabType = 'retro' | 'todos';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('retro');

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Sticky Navbar */}
      <nav className="sticky top-0 z-50 bg-gray-800 border-b border-gray-700 shadow-lg">
        <div className="px-6">
          <div className="flex items-center justify-between h-14">
            <h1 className="text-xl font-bold text-gray-100">
              Scopic
            </h1>
            
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('retro')}
                className={`px-4 py-1.5 text-sm font-medium rounded transition-colors ${
                  activeTab === 'retro'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
              >
                Weekly Retro
              </button>
              
              <button
                onClick={() => setActiveTab('todos')}
                className={`px-4 py-1.5 text-sm font-medium rounded transition-colors ${
                  activeTab === 'todos'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
              >
                To-Do List
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content - Full width with minimal padding */}
      <main className="px-6 py-4">
        {activeTab === 'retro' && <WeeklyRetro />}
        {activeTab === 'todos' && <TodoList />}
      </main>
    </div>
  );
}
