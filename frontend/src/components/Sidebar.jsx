"use client";

import React, { useState } from "react";
import {
  LayoutGrid,
  Users,
  Shield,
  Menu,
} from "lucide-react";

export default function Sidebar({ activeTab, setActiveTab }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", icon: LayoutGrid },
    { name: "Players", icon: Users },
    { name: "Teams", icon: Shield },
  ];

  return (
    <>
      {/* Mobile Menu Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation"
        className="fixed top-3 left-3 z-50 p-2 rounded-md bg-white border border-neutral-200 md:hidden hover:bg-neutral-50 transition-colors"
      >
        <Menu className="h-4 w-4 text-neutral-700" />
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-60 bg-white border-r border-neutral-200 flex flex-col z-40 transition-transform duration-200 md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="h-14 flex items-center gap-2.5 px-5 border-b border-neutral-200 flex-shrink-0">
          <img
            src="/logo.png"
            alt="IPL Analyser"
            className="h-6 w-6 rounded-full object-cover border border-neutral-200 bg-neutral-900 flex-shrink-0"
          />
          <span className="font-semibold text-sm text-neutral-900 tracking-tight">
            IPL Analyser
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-3 space-y-0.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.name;
            return (
              <button
                key={item.name}
                onClick={() => {
                  setActiveTab(item.name);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors cursor-pointer ${
                  isActive
                    ? "bg-neutral-100 text-neutral-900 font-medium"
                    : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50"
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${
                    isActive ? "text-neutral-900" : "text-neutral-400"
                  }`}
                />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile backdrop */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/20 z-30 md:hidden"
        />
      )}
    </>
  );
}
