'use client';

import {
  Gauge,
  BookOpen,
  Share2,
  BarChart3,
  GitBranch,
  Settings,
  ChevronDown,
  X,
  Copy,
  Diamond,
  Plus
} from 'lucide-react';

export default function Home() {
  return (
    <div className="h-screen flex flex-col bg-white">
      {/* Top Bar */}
      <div className="bg-header-blue h-[52px] px-6 flex items-center justify-between">
        <div className="flex flex-col">
          <div className="flex items-center gap-1">
            <span className="text-white font-medium text-sm">AI Generated Version</span>
            <ChevronDown className="text-white w-4 h-4" />
          </div>
          <span className="text-white text-xs opacity-75">Changes saved</span>
        </div>
        <div className="flex items-center gap-3">
          <Settings className="text-white w-5 h-5 cursor-pointer" />
          <button className="px-4 py-1.5 bg-white border border-border-gray rounded text-sm text-black font-medium">
            Preview
          </button>
          <button className="px-4 py-1.5 bg-sidebar-dark text-white rounded text-sm font-medium">
            Save
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <div className="w-[240px] bg-sidebar-dark text-sidebar-text flex flex-col">
          {/* Logo */}
          <div className="px-6 py-6">
            <div className="text-white font-semibold text-sm tracking-wide">
              WORLDQUANT<br />LEARNING
            </div>
          </div>

          {/* Primary Nav */}
          <nav className="flex-1 px-3">
            <div className="space-y-1 mb-6">
              <NavItem icon={<Gauge className="w-5 h-5" />} label="Overview" />
              <NavItem icon={<BookOpen className="w-5 h-5" />} label="Learning Objectives" />
              <NavItem icon={<Share2 className="w-5 h-5" />} label="Ontology" />
              <NavItem icon={<BarChart3 className="w-5 h-5" />} label="Source Library" />
            </div>

            {/* Learning Paths Section */}
            <div className="mb-6">
              <div className="px-3 py-2 text-xs font-semibold text-sidebar-text">
                LEARNING PATHS
              </div>
              <div className="space-y-1">
                <NavItem
                  icon={<Share2 className="w-5 h-5" />}
                  label="WQU Administration"
                  active
                />
                <NavItem icon={<GitBranch className="w-5 h-5" />} label="Intro to Python" />
                <NavItem icon={<GitBranch className="w-5 h-5" />} label="Python foundations" />
              </div>
              <button className="w-full px-3 py-2 mt-2 flex items-center gap-2 text-sm text-sidebar-text hover:text-white transition-colors">
                <Plus className="w-4 h-4" />
                <span>New path</span>
              </button>
            </div>

            {/* Settings */}
            <NavItem icon={<Settings className="w-5 h-5" />} label="Settings" />
          </nav>

          {/* User Profile */}
          <div className="px-6 py-4 flex items-center gap-3 border-t border-gray-700">
            <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-white text-sm font-medium">
              A
            </div>
            <span className="text-sm text-sidebar-text">ayhan@tap...</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Content Header */}
          <div className="h-[64px] px-6 flex items-center gap-4 border-b border-border-light">
            <X className="w-5 h-5 text-gray-700 cursor-pointer" />
            <h1 className="text-2xl font-bold text-black">Why Do We Code</h1>
          </div>

          {/* Content Body - Two Pane */}
          <div className="flex-1 flex overflow-hidden">
            {/* Left Inspector Pane */}
            <div className="w-[320px] bg-bg-light p-4 overflow-y-auto">
              {/* Learning Path Card */}
              <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-800 text-sm">Learning Path</h3>
                  <Copy className="w-4 h-4 text-gray-400 cursor-pointer" />
                </div>
                <div className="space-y-2">
                  <div>
                    <div className="text-xs text-gray-500 mb-0.5">Course</div>
                    <div className="text-sm text-black">Coding Fundamentals</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-0.5">Module</div>
                    <div className="text-sm text-black">Coding Fundamentals</div>
                  </div>
                </div>
              </div>

              {/* Learning Objectives Card */}
              <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-800 text-sm">Learning Objectives</h3>
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">1</span>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-gray-800 mb-1">
                    Understand the motivations for...
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Diamond className="w-3 h-3 text-blue-500 fill-blue-500" />
                    <span className="text-xs text-gray-500">Bloom 1 (Knowledge)</span>
                  </div>
                </div>
              </div>

              {/* Learning Experiences Card */}
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-800 text-sm">Learning Experiences</h3>
                  <button className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded hover:bg-gray-200 transition-colors">
                    New +
                  </button>
                </div>
                <div className="space-y-2">
                  <div className="p-3 border border-gray-200 rounded bg-gray-50">
                    <div className="text-sm text-gray-800 font-medium mb-1">Video Lecture</div>
                    <div className="text-xs text-gray-500">Introduction to Programming</div>
                  </div>
                  <div className="p-3 border border-gray-200 rounded bg-gray-50">
                    <div className="text-sm text-gray-800 font-medium mb-1">Reading</div>
                    <div className="text-xs text-gray-500">Chapter 1: Getting Started</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content Pane */}
            <div className="flex-1 bg-white p-8 overflow-y-auto">
              <div className="max-w-4xl">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Do We Code</h2>

                <div className="prose prose-lg">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Coding is the fundamental skill that powers the digital world. From the apps on your phone
                    to the websites you visit daily, everything is built through code. Understanding how to code
                    opens up endless possibilities for creation, problem-solving, and innovation.
                  </p>

                  <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                    The Power of Programming
                  </h3>

                  <p className="text-gray-700 leading-relaxed mb-4">
                    Learning to code is like learning a new language - one that allows you to communicate with
                    computers and build tools that can change the world. Whether you're interested in creating
                    games, analyzing data, building websites, or developing artificial intelligence, coding is
                    the foundation.
                  </p>

                  <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                    <li>Automate repetitive tasks and increase productivity</li>
                    <li>Create applications that solve real-world problems</li>
                    <li>Analyze large datasets to uncover insights</li>
                    <li>Build interactive websites and mobile applications</li>
                    <li>Develop artificial intelligence and machine learning models</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                    Getting Started
                  </h3>

                  <p className="text-gray-700 leading-relaxed mb-4">
                    The journey of learning to code begins with understanding basic concepts and gradually
                    building more complex programs. Don't worry if it seems challenging at first - every
                    expert programmer started exactly where you are now.
                  </p>

                  <div className="bg-blue-50 border-l-4 border-header-blue p-4 my-6">
                    <p className="text-gray-800 font-medium">
                      💡 <strong>Key Insight:</strong> The best way to learn coding is by doing.
                      Practice regularly, build projects, and don't be afraid to make mistakes.
                    </p>
                  </div>

                  <p className="text-gray-700 leading-relaxed">
                    In this learning path, you'll discover the fundamental concepts of programming,
                    understand why coding is an essential skill in today's world, and begin your journey
                    towards becoming a proficient programmer.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <div
      className={`flex items-center gap-3 px-3 py-2 rounded cursor-pointer transition-colors ${
        active
          ? 'bg-sidebar-active text-white'
          : 'text-sidebar-text hover:text-white hover:bg-sidebar-active'
      }`}
    >
      {icon}
      <span className="text-sm">{label}</span>
    </div>
  );
}
