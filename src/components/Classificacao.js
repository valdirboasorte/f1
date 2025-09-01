
import React from 'react';
import { Trophy, UsersRound } from 'lucide-react';
import { Badge } from './ui';

export function ClassificacaoPilotos({ titulo, tabela, destaque }) {
  const linhas = Object.entries(tabela).sort((a, b) => b[1] - a[1]);
  
  return (
    <div className="bg-white rounded-2xl p-4 border shadow-sm">
      <div className="font-semibold mb-2 flex items-center gap-2">
        <Trophy className="w-4 h-4" />
        {titulo}
      </div>
      <div className="space-y-1 text-sm">
        {linhas.map(([nome, pontos], i) => (
          <div 
            key={nome} 
            className={`flex items-center justify-between p-2 rounded-lg ${
              nome === destaque ? "bg-slate-900 text-white" : ""
            }`}
          >
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{i + 1}º</Badge>
              <span className="font-medium">{nome}</span>
            </div>
            <div className="text-xs">{pontos} pts</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ClassificacaoEquipes({ titulo, tabela }) {
  const linhas = Object.entries(tabela).sort((a, b) => b[1] - a[1]);
  
  return (
    <div className="bg-white rounded-2xl p-4 border shadow-sm">
      <div className="font-semibold mb-2 flex items-center gap-2">
        <UsersRound className="w-4 h-4" />
        {titulo}
      </div>
      <div className="space-y-1 text-sm">
        {linhas.map(([nome, pontos], i) => (
          <div key={nome} className="flex items-center justify-between p-2 rounded-lg">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{i + 1}º</Badge>
              <span className="font-medium">{nome}</span>
            </div>
            <div className="text-xs">{pontos} pts</div>
          </div>
        ))}
      </div>
    </div>
  );
}
