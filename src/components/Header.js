
import React from 'react';
import { Trophy, Settings } from 'lucide-react';
import { Button, Badge, TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from './ui';

export function Header({ player, resetAll }) {
  return (
    <div className="flex items-center justify-between gap-3 p-4 md:p-6">
      <div className="flex items-center gap-3">
        <Trophy className="w-6 h-6" />
        <div className="text-xl font-semibold">Vida de Piloto – Era 2000–2010</div>
      </div>
      <div className="flex items-center gap-2">
        {player && (
          <div className="flex items-center gap-3 text-sm">
            <Badge>{player.name}</Badge>
            <Badge variant="secondary">Talento {player.talent}/10</Badge>
            <Badge variant="outline">Reputação {player.rep}</Badge>
            <Badge variant="outline">Moral {player.morale}</Badge>
            <Badge variant="outline">Stress {player.stress}</Badge>
          </div>
        )}
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={resetAll}>
                <Settings className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Resetar jogo</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );
}
