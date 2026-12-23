"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search } from "lucide-react";

const DISPLAY_MAP = {
  "V Kohli": "Virat Kohli",
  "RG Sharma": "Rohit Sharma",
  "MS Dhoni": "MS Dhoni",
  "S Dhawan": "Shikhar Dhawan",
  "DA Warner": "David Warner",
  "SK Raina": "Suresh Raina",
  "KL Rahul": "KL Rahul",
  "AM Rahane": "Ajinkya Rahane",
  "AB de Villiers": "AB de Villiers",
  "CH Gayle": "Chris Gayle",
  "SV Samson": "Sanju Samson",
  "JC Buttler": "Jos Buttler",
  "RV Uthappa": "Robin Uthappa",
  "KD Karthik": "Dinesh Karthik",
  "F du Plessis": "Faf du Plessis",
  "Faf du Plessis": "Faf du Plessis",
};

const getDisplayName = (shortName) => DISPLAY_MAP[shortName] || shortName;

export default function Header({ allPlayers = [], onSelectPlayer }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredPlayers =
    searchQuery.trim() === ""
      ? []
      : allPlayers
          .filter((p) => {
            const fullName = getDisplayName(p.name).toLowerCase();
            const shortName = p.name.toLowerCase();
            const query = searchQuery.toLowerCase();
            return fullName.includes(query) || shortName.includes(query);
          })
          .slice(0, 6);

  const handleSelect = (playerName) => {
    onSelectPlayer(playerName);
    setSearchQuery("");
    setShowDropdown(false);
  };

  return (
    <header className="h-14 flex items-center justify-between gap-4 pl-14 pr-4 md:px-8 bg-white border-b border-neutral-200 flex-shrink-0">
      <div className="hidden sm:block text-xs font-medium text-neutral-500">
        IPL Statistics Archive
      </div>

      {/* Search Bar */}
      <div ref={dropdownRef} className="relative w-full sm:w-72 ml-auto">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-400" />
          <input
            type="text"
            placeholder="Search player..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowDropdown(true);
            }}
            onFocus={() => setShowDropdown(true)}
            className="w-full bg-neutral-50 border border-neutral-200 rounded-md py-1.5 pl-8 pr-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-neutral-400 transition-colors"
          />
        </div>

        {showDropdown && filteredPlayers.length > 0 && (
          <div className="absolute right-0 top-full mt-1.5 w-full bg-white border border-neutral-200 rounded-md shadow-sm z-50 overflow-hidden py-1">
            {filteredPlayers.map((player) => (
              <button
                key={player.name}
                onClick={() => handleSelect(player.name)}
                className="w-full text-left px-3 py-2 hover:bg-neutral-50 text-sm text-neutral-900 flex items-center justify-between transition-colors cursor-pointer"
              >
                <span className="truncate font-medium">
                  {getDisplayName(player.name)}
                </span>
                <span className="text-xs font-mono text-neutral-500 tabular-nums ml-3 flex-shrink-0">
                  {player.runs.toLocaleString()}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
