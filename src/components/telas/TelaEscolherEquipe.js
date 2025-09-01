import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronsRight } from 'lucide-react';
import { Card, CardContent, Button, Separator } from '../ui';
import { InfoItem } from '../InfoItem';
import { ESCALACOES } from '../../data/escalacoes';
import { AVALIACOES_CARROS } from '../../data/avaliacaoCarros';
import { obterEquipesIniciantes, obterEquipesDisponiveis } from '../../utils/jogadorLogica';

export function TelaEscolherEquipe({ 
  ano, equipe, setEquipe, jogador, 
  voltarParaAno, iniciarTemporada 
}) {
  const [companheiroPiloto, setCompanheiroPiloto] = useState('');

  const getPilotosEquipe = (nomeEquipe) => {
    return ESCALACOES[ano]?.[nomeEquipe] || [];
  };

  const handleIniciarTemporada = () => {
    if (equipe && companheiroPiloto) {
      iniciarTemporada(companheiroPiloto, equipe);
    }
  };

  // Determinar equipes disponíveis baseado na reputação
  let equipesDisponiveis;
  if (!jogador || jogador.rep === undefined) {
    // Jogador iniciante - apenas equipes fracas
    equipesDisponiveis = obterEquipesIniciantes(ano);
  } else {
    // Jogador experiente - baseado na reputação
    equipesDisponiveis = obterEquipesDisponiveis(ano, jogador);
  }

  // Debug para ver se há equipes disponíveis
  console.log('Ano:', ano);
  console.log('Jogador rep:', jogador?.rep);
  console.log('Equipes disponíveis:', equipesDisponiveis);

  // Filtrar apenas equipes disponíveis
  const teams = {};
  equipesDisponiveis.forEach(nomeEquipe => {
    if (AVALIACOES_CARROS[ano] && AVALIACOES_CARROS[ano][nomeEquipe] !== undefined) {
      teams[nomeEquipe] = AVALIACOES_CARROS[ano][nomeEquipe];
    }
  });


  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="grid md:grid-cols-2 gap-6"
    >
      <Card className="rounded-2xl">
        <CardContent className="p-6 space-y-3">
          <div className="text-2xl font-bold">Assine com uma equipe ({ano})</div>

          {(!jogador || jogador.rep === undefined) && (
            <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="text-sm text-orange-800">
                <strong>⚠️ Piloto Iniciante:</strong> Apenas equipes com menor reputação estão dispostas a te contratar inicialmente.
              </div>
            </div>
          )}

          {jogador && jogador.rep !== undefined && (
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="text-sm text-blue-800">
                <strong>Reputação: {jogador.rep}</strong> - {
                  jogador.rep >= 50 ? 'Todas as equipes interessadas' :
                  jogador.rep >= 20 ? 'Equipes médias e baixas interessadas' :
                  jogador.rep >= -20 ? 'Apenas equipes fracas interessadas' :
                  'Apenas as piores equipes interessadas'
                }
              </div>
            </div>
          )}

          {Object.keys(teams).length === 0 && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="text-sm text-red-800">
                <strong>⚠️ Nenhuma equipe disponível para o ano {ano}!</strong>
              </div>
            </div>
          )}

          <div className="grid gap-2">
            {Object.keys(teams).map((e) => (
              <button 
                key={e} 
                onClick={() => {
                  setEquipe(e);
                  setCompanheiroPiloto('');
                }} 
                className={`text-left p-3 rounded-xl border ${
                  equipe === e ? "border-slate-900 bg-white" : "border-slate-200 bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="font-semibold">{e}</div>
                  <div className="text-xs text-slate-500">
                    Carro {AVALIACOES_CARROS[ano][e]}/10
                  </div>
                </div>
                <div className="text-xs text-slate-600 mt-1">
                  Pilotos: {ESCALACOES[ano][e].join(", ")}
                </div>
              </button>
            ))}
          </div>

          {equipe && (
            <div className="pt-4 border-t">
              <div className="text-lg font-semibold mb-2">Escolha quem substituir:</div>
              <div className="grid gap-2">
                {getPilotosEquipe(equipe).map((piloto) => (
                  <button
                    key={piloto}
                    onClick={() => setCompanheiroPiloto(piloto)}
                    className={`text-left p-2 rounded-lg border text-sm ${
                      companheiroPiloto === piloto 
                        ? "border-slate-900 bg-white" 
                        : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    Substituir {piloto}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pt-2 flex gap-2">
            <Button onClick={voltarParaAno} variant="outline">Voltar</Button>
            <Button onClick={handleIniciarTemporada} disabled={!equipe || !companheiroPiloto}>
              <ChevronsRight className="w-4 h-4 mr-2" />
              Iniciar Temporada
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardContent className="p-6 space-y-3">
          <div className="text-2xl font-bold">Seu Perfil</div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <InfoItem rotulo="Nome" valor={jogador?.nome} />
            <InfoItem rotulo="Nacionalidade" valor={ jogador?.nacionalidade } />
            <InfoItem rotulo="Personalidade" valor={jogador?.personalidade} />
            <InfoItem rotulo="Talento" valor={`${jogador?.talento}/10`} />
          </div>
          <Separator className="my-2" />
          <div className="text-sm">Equipe escolhida: <b>{equipe || "—"}</b></div>
          {companheiroPiloto && (
            <div className="text-sm">Substituindo: <b>{companheiroPiloto}</b></div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}