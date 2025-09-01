import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, DollarSign, Star } from 'lucide-react';
import { Card, CardContent, Button, Badge } from '../ui';
import { ESCALACOES } from '../../data/escalacoes';
import { AVALIACOES_CARROS } from '../../data/avaliacaoCarros';

export function TelaContratos({ 
  jogador, ano, equipeAtual, 
  avancarAno, voltarParaFimTemporada, setJogador, setTemporada, setTela
}) {
  const [equipeEscolhida, setEquipeEscolhida] = useState(equipeAtual);
  const proximoAno = Math.min(2010, ano + 1);
  const equipesDisponiveis = Object.keys(ESCALACOES[proximoAno] || {});

  const calcularInteresse = (equipe) => {
    const avaliacaoCarro = AVALIACOES_CARROS[proximoAno]?.[equipe] || 5;
    const reputacao = jogador?.rep || 0;

    // Equipes melhores exigem mais reputação
    const reputacaoMinima = avaliacaoCarro * 8 - 40; // Ex: equipe 9 exige rep 32, equipe 5 exige rep 0
    const interesseBase = Math.max(1, 10 - Math.abs(reputacao - reputacaoMinima) / 5);

    return Math.min(10, Math.max(1, interesseBase + Math.floor(Math.random() * 2) - 1));
  };

  const podeContratar = (equipe) => {
    const { obterEquipesDisponiveis } = require('../../utils/jogadorLogica');
    const equipesPermitidas = obterEquipesDisponiveis(proximoAno, jogador);
    return equipesPermitidas.includes(equipe);
  };

  const ofertas = equipesDisponiveis
    .filter(equipe => podeContratar(equipe))
    .map(equipe => ({
      equipe,
      avaliacaoCarro: AVALIACOES_CARROS[proximoAno]?.[equipe] || 5,
      interesse: calcularInteresse(equipe),
      reputacaoMinima: Math.max(0, (AVALIACOES_CARROS[proximoAno]?.[equipe] || 5) * 8 - 40)
    }))
    .sort((a, b) => b.avaliacaoCarro - a.avaliacaoCarro);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="grid gap-6"
    >
      <Card className="rounded-2xl">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="w-6 h-6" />
            <div className="text-2xl font-bold">Negociações para {proximoAno}</div>
          </div>

          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="text-sm text-blue-800">
              <strong>Sua Reputação: {jogador?.rep || 0}</strong> - Equipes melhores exigem maior reputação
            </div>
          </div>

          <div className="space-y-3 mb-6">
            {ofertas.map(({ equipe, avaliacaoCarro, interesse, reputacaoMinima }) => (
              <button
                key={equipe}
                onClick={() => setEquipeEscolhida(equipe)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  equipeEscolhida === equipe 
                    ? "border-slate-900 bg-white shadow-md" 
                    : "border-slate-200 bg-slate-50 hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="font-semibold text-lg">{equipe}</div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-600">Rep. mín: {reputacaoMinima}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm text-slate-600">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    <span>Carro {avaliacaoCarro}/10</span>
                  </div>
                  <Badge variant={interesse >= 7 ? "default" : interesse >= 4 ? "secondary" : "outline"}>
                    Interesse {interesse}/10
                  </Badge>
                  {equipe === equipeAtual && <Badge variant="outline">Atual</Badge>}
                  {(jogador?.rep || 0) >= reputacaoMinima ? 
                    <Badge variant="default">Qualificado</Badge> : 
                    <Badge variant="destructive">Rep. insuficiente</Badge>
                  }
                </div>
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <Button onClick={() => {
            setJogador(prev => ({ ...prev, equipe: equipeEscolhida }));
            const novaTemporada = {
              corridas: [],
              classificacaoPilotos: [],
              classificacaoEquipes: []
            };
            setTemporada(novaTemporada);
            setTela("corrida");
          }}>
            Assinar Contrato
          </Button>
            <Button onClick={voltarParaFimTemporada} variant="outline">
              Voltar
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}