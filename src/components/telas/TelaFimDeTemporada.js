
import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Users, TrendingUp } from 'lucide-react';
import { Card, CardContent, Button, Badge } from '../ui';
import { ClassificacaoPilotos } from '../Classificacao';

export function TelaFimDeTemporada({ 
  temporada, jogador, ano, 
  irParaContratos, recomecarTemporada 
}) {
  if (!temporada) {
    return (
      <Card className="rounded-2xl">
        <CardContent className="p-6 text-center">
          <div className="text-xl">Temporada não encontrada</div>
          <Button onClick={recomecarTemporada} className="mt-4">
            Voltar
          </Button>
        </CardContent>
      </Card>
    );
  }

  const posicaoFinal = temporada.classificacaoPilotos?.findIndex(p => p.nome === jogador?.nome);
  const posicaoFinalExibida = posicaoFinal !== -1 && posicaoFinal !== undefined ? posicaoFinal + 1 : '-';
  const pontos = temporada.classificacaoPilotos?.find(p => p.nome === jogador?.nome)?.pontos || 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="grid gap-6"
    >
      <Card className="rounded-2xl">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Trophy className="w-6 h-6" />
            <div className="text-2xl font-bold">Fim da Temporada {ano}</div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 bg-slate-50 rounded-xl">
              <div className="text-2xl font-bold text-slate-900">{posicaoFinalExibida}º</div>
              <div className="text-sm text-slate-600">Posição Final</div>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-xl">
              <div className="text-2xl font-bold text-slate-900">{pontos}</div>
              <div className="text-sm text-slate-600">Pontos</div>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-xl">
              <div className="text-2xl font-bold text-slate-900">{temporada.corridas?.length || 0}</div>
              <div className="text-sm text-slate-600">Corridas</div>
            </div>
          </div>

          <div className="flex gap-2 mb-4">
            <Badge variant={posicaoFinalExibida <= 3 ? "default" : "secondary"}>
              {posicaoFinalExibida <= 3 ? "Pódio!" : posicaoFinalExibida <= 10 ? "Pontos" : "Fora dos Pontos"}
            </Badge>
            {pontos > 50 && <Badge variant="outline">Boa Temporada</Badge>}
          </div>

          <div className="flex gap-2">
            <Button onClick={irParaContratos}>
              <Users className="w-4 h-4 mr-2" />
              Negociações
            </Button>
            <Button onClick={recomecarTemporada} variant="outline">
              Recomeçar
            </Button>
          </div>
        </CardContent>
      </Card>

      {temporada.classificacaoPilotos && temporada.classificacaoPilotos.length > 0 && (
        <Card className="rounded-2xl">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-6 h-6" />
              <div className="text-xl font-bold">Classificação Final {ano}</div>
            </div>
            <ClassificacaoPilotos 
              titulo="Classificação de Pilotos"
              tabela={temporada.classificacaoPilotos.reduce((acc, piloto) => ({
                ...acc,
                [piloto.nome]: piloto.pontos
              }), {})}
              destaque={jogador?.nome}
            />
          </CardContent>
        </Card>
      )}
      
      {(!temporada.classificacaoPilotos || temporada.classificacaoPilotos.length === 0) && (
        <Card className="rounded-2xl">
          <CardContent className="p-6 text-center">
            <div className="text-lg text-slate-600">Dados da classificação não disponíveis</div>
            <div className="text-sm text-slate-500 mt-2">Complete pelo menos uma corrida para ver a classificação final</div>
          </CardContent>
        </Card>
      )}
    </motion.div>
  );
}
