"use client";

import React, { useMemo } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";

const DEFAULT_LEGENDS = [
  { name: "V Kohli", runs: 9336 },
  { name: "RG Sharma", runs: 7329 },
  { name: "S Dhawan", runs: 6768 },
  { name: "DA Warner", runs: 6565 },
  { name: "KL Rahul", runs: 5815 },
  { name: "SK Raina", runs: 5528 },
  { name: "MS Dhoni", runs: 5439 },
  { name: "AM Rahane", runs: 5367 },
];

export default function DashboardView({
  seasonsList = [],
  playersList = [],
  onSelectPlayer,
  onViewAllPlayers,
  getDisplayName,
}) {
  const topScorer = playersList.length > 0 ? playersList[0] : DEFAULT_LEGENDS[0];

  const topEightPlayers = useMemo(() => {
    return playersList.length > 0 ? playersList.slice(0, 8) : DEFAULT_LEGENDS;
  }, [playersList]);

  const maxRuns = topEightPlayers[0]?.runs || 1;
  const seasonCount = seasonsList.length > 0 ? seasonsList.length - 1 : 19;

  return (
    <div className="max-w-5xl space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-neutral-900 tracking-tight">
            Overview
          </h2>
          <p className="text-sm text-neutral-500 mt-1">
            Ball-by-ball IPL batting data from 2008 to 2026.
          </p>
        </div>
        <button
          onClick={onViewAllPlayers}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-900 bg-white border border-neutral-200 hover:bg-neutral-50 px-3.5 py-2 rounded-lg transition-colors self-start sm:self-auto cursor-pointer"
        >
          Browse players
          <ArrowRight className="h-3.5 w-3.5 text-neutral-500" />
        </button>
      </div>

      {/* Summary Strip */}
      <div className="bg-white border border-neutral-200 rounded-lg grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200">
        <div className="p-5">
          <div className="text-xs font-medium text-neutral-500">Seasons</div>
          <div className="text-2xl font-semibold text-neutral-900 tabular-nums mt-1">
            {seasonCount}
          </div>
          <div className="text-xs text-neutral-400 mt-1">2007–08 to 2026</div>
        </div>

        <div className="p-5">
          <div className="text-xs font-medium text-neutral-500">Players</div>
          <div className="text-2xl font-semibold text-neutral-900 tabular-nums mt-1">
            500+
          </div>
          <div className="text-xs text-neutral-400 mt-1">Batters &amp; bowlers</div>
        </div>

        <div className="p-5">
          <div className="text-xs font-medium text-neutral-500">Most runs</div>
          <div className="text-2xl font-semibold text-neutral-900 mt-1 truncate">
            {getDisplayName(topScorer.name)}
          </div>
          <div className="text-xs text-neutral-400 tabular-nums mt-1">
            {topScorer.runs.toLocaleString()} runs
          </div>
        </div>
      </div>

      {/* All-Time Leaderboard Table */}
      <section className="bg-white border border-neutral-200 rounded-lg overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-neutral-200">
          <h3 className="text-sm font-semibold text-neutral-900">
            All-time run scorers
          </h3>
          <button
            onClick={onViewAllPlayers}
            className="text-xs font-medium text-neutral-500 hover:text-neutral-900 transition-colors cursor-pointer"
          >
            Full list
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-100 text-[11px] font-medium text-neutral-500 uppercase tracking-wider bg-neutral-50/70">
                <th className="py-2.5 pl-5 pr-3 w-12 text-right">#</th>
                <th className="py-2.5 px-3">Player</th>
                <th className="py-2.5 px-3 hidden sm:table-cell w-40">Share vs #1</th>
                <th className="py-2.5 pl-3 pr-5 text-right w-32">Runs</th>
                <th className="py-2.5 pr-4 w-8" />
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-sm">
              {topEightPlayers.map((player, index) => {
                const widthPct = Math.round((player.runs / maxRuns) * 100);
                return (
                  <tr
                    key={player.name}
                    onClick={() => onSelectPlayer(player.name)}
                    className="group hover:bg-neutral-50 transition-colors cursor-pointer"
                  >
                    <td className="py-3 pl-5 pr-3 text-right text-xs text-neutral-400 tabular-nums font-medium">
                      {index + 1}
                    </td>
                    <td className="py-3 px-3 font-medium text-neutral-900">
                      {getDisplayName(player.name)}
                    </td>
                    <td className="py-3 px-3 hidden sm:table-cell">
                      <div className="h-1.5 w-full bg-neutral-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-neutral-800 rounded-full"
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>
                    </td>
                    <td className="py-3 pl-3 pr-5 text-right font-mono text-[13px] font-medium text-neutral-900 tabular-nums">
                      {player.runs.toLocaleString()}
                    </td>
                    <td className="py-3 pr-4 text-right">
                      <ChevronRight className="h-4 w-4 text-neutral-300 group-hover:text-neutral-600 transition-colors inline-block" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
