
import React from 'react';
import { Trophy, UsersRound } from 'lucide-react';
import { Badge } from './ui';

export function Standings({ title, table, highlight }) {
  const rows = Object.entries(table).sort((a, b) => b[1] - a[1]);
  return (
    <div className="bg-white rounded-2xl p-4 border shadow-sm">
      <div className="font-semibold mb-2 flex items-center gap-2">
        <Trophy className="w-4 h-4" />
        {title}
      </div>
      <div className="space-y-1 text-sm">
        {rows.map(([name, pts], i) => (
          <div key={name} className={`flex items-center justify-between p-2 rounded-lg ${name===highlight?"bg-slate-900 text-white":""}`}>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{i + 1}º</Badge>
              <span className="font-medium">{name}</span>
            </div>
            <div className="text-xs">{pts} pts</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TeamStandings({ title, table }) {
  const rows = Object.entries(table).sort((a, b) => b[1] - a[1]);
  return (
    <div className="bg-white rounded-2xl p-4 border shadow-sm">
      <div className="font-semibold mb-2 flex items-center gap-2">
        <UsersRound className="w-4 h-4" />
        {title}
      </div>
      <div className="space-y-1 text-sm">
        {rows.map(([name, pts], i) => (
          <div key={name} className="flex items-center justify-between p-2 rounded-lg">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{i + 1}º</Badge>
              <span className="font-medium">{name}</span>
            </div>
            <div className="text-xs">{pts} pts</div>
          </div>
        ))}
      </div>
    </div>
  );
}
