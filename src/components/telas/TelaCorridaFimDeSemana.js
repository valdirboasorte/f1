import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Flag, Timer, AlertTriangle } from 'lucide-react';
import { Card, CardContent, Button, Badge, Progress } from '../ui';
import { CORRIDAS_POR_ANO } from '../../data/constantes';

import { LINEUPS } from '../../data/lineups';
import { calcPerformanceScore } from '../../utils/gameLogic';
import { verificarDemissao, obterEquipesMenores } from '../../utils/jogadorLogica';
import { EVENTOS_CORRIDA } from '../../data/eventos';

export function TelaCorridaFimDeSemana({ 
  jogador, setJogador, ano, equipe, temporada, setTemporada,
  log, setLog, irParaContratos, irParaFimTemporada, companheiroPiloto 
}) {
  const [corridaAtual, setCorridaAtual] = useState(0);
  const [resultadoCorrida, setResultadoCorrida] = useState(null);
  const [simularAndamento, setSimularAndamento] = useState(false);
  const [demitido, setDemitido] = useState(false);
  const [equipesDisponiveis, setEquipesDisponiveis] = useState([]);
  const [eventoAtivo, setEventoAtivo] = useState(null);
  const [efeitosEventos, setEfeitosEventos] = useState({});

  const totalCorridas = CORRIDAS_POR_ANO[ano] || 16;

  // Helper function to apply effects to player stats
  const aplicarEfeitos = (player, efeitos) => {
    let novoPlayer = { ...player };
    if (efeitos.stress !== undefined) {
      novoPlayer.stress = Math.max(0, Math.min(100, (novoPlayer.stress || 0) + efeitos.stress));
    }
    if (efeitos.moral !== undefined) {
      novoPlayer.moral = Math.max(0, Math.min(100, (novoPlayer.moral || 0) + efeitos.moral));
    }
    if (efeitos.rep !== undefined) {
      novoPlayer.rep = Math.max(-100, Math.min(100, (novoPlayer.rep || 0) + efeitos.rep));
    }
    return novoPlayer;
  };

  useEffect(() => {
    if (!temporada) {
      const novaTemporada = {
        corridas: [],
        classificacaoPilotos: [],
        classificacaoEquipes: []
      };
      setTemporada(novaTemporada);
      setCorridaAtual(0); // Garantir que começa na corrida 0
    }
  }, [temporada, setTemporada]);

  const calcularPontos = (posicao) => {
    const sistemaPontos2000_2002 = { 1: 10, 2: 6, 3: 4, 4: 3, 5: 2, 6: 1 };
    const sistemaPontos2003_2009 = { 1: 10, 2: 8, 3: 6, 4: 5, 5: 4, 6: 3, 7: 2, 8: 1 };
    const sistemaPontos2010 = { 1: 25, 2: 18, 3: 15, 4: 12, 5: 10, 6: 8, 7: 6, 8: 4, 9: 2, 10: 1 };

    let sistema;
    if (ano <= 2002) {
      sistema = sistemaPontos2000_2002;
    } else if (ano <= 2009) {
      sistema = sistemaPontos2003_2009;
    } else {
      sistema = sistemaPontos2010;
    }

    return sistema[posicao] || 0;
  };

  const criarLineupModificado = () => {
    const lineupOriginal = LINEUPS[ano] || {};
    const lineupModificado = { ...lineupOriginal };

    // Substituir o piloto escolhido pelo jogador na equipe
    if (lineupModificado[equipe] && companheiroPiloto) {
      const pilotosEquipe = [...lineupModificado[equipe]];
      const indexCompanheiro = pilotosEquipe.indexOf(companheiroPiloto);

      if (indexCompanheiro !== -1) {
        pilotosEquipe[indexCompanheiro] = jogador.nome;
        lineupModificado[equipe] = pilotosEquipe;
      }
    }

    return lineupModificado;
  };

  const triggerEventoDuranteCorrida = () => {
    // Sempre ter pelo menos um evento por corrida para tornar mais interessante
    if (EVENTOS_CORRIDA.length > 0) {
      const eventoAleatorio = EVENTOS_CORRIDA[Math.floor(Math.random() * EVENTOS_CORRIDA.length)];
      setEventoAtivo(eventoAleatorio);
    } else {
      continuarSimulacaoCorrida();
    }
  };

  const escolherOpcaoEvento = (opcao) => {
    // Aplicar efeitos do evento escolhido
    const novosEfeitos = { ...efeitosEventos };
    Object.keys(opcao.efeitos).forEach(efeito => {
      novosEfeitos[efeito] = (novosEfeitos[efeito] || 0) + opcao.efeitos[efeito];
    });
    setEfeitosEventos(novosEfeitos);

    // Atualizar jogador com efeitos imediatos
    setJogador(prevJogador => {
      const novoJogador = { ...prevJogador };
      if (opcao.efeitos.stress) {
        novoJogador.stress = Math.max(0, Math.min(100, novoJogador.stress + opcao.efeitos.stress));
      }
      if (opcao.efeitos.moral) {
        novoJogador.moral = Math.max(0, Math.min(100, novoJogador.moral + opcao.efeitos.moral));
      }
      if (opcao.efeitos.rep) {
        novoJogador.rep = Math.max(-100, Math.min(100, novoJogador.rep + opcao.efeitos.rep));
      }
      return novoJogador;
    });

    setEventoAtivo(null);
    continuarSimulacaoCorrida();
  };

  const continuarSimulacaoCorrida = () => {
    const lineupModificado = criarLineupModificado();
    const todosPilotos = [];

    // Coletar todos os pilotos com lineup modificado
    Object.entries(lineupModificado).forEach(([nomeEquipe, pilotos]) => {
      pilotos.forEach(piloto => {
        todosPilotos.push({ nome: piloto, equipe: nomeEquipe });
      });
    });

    // Simular performance de todos os pilotos
    const resultadosCorrida = todosPilotos.map(piloto => {
      const isPlayer = piloto.nome === jogador.nome;
      let performance = calcPerformanceScore({
        year: ano,
        team: piloto.equipe,
        driverName: piloto.nome,
        player: isPlayer ? jogador : null
      });

      // Aplicar efeitos dos eventos para o jogador
      if (isPlayer && efeitosEventos.ritmo) {
        performance += efeitosEventos.ritmo;
      }

      return {
        nome: piloto.nome,
        equipe: piloto.equipe,
        performance,
        isPlayer
      };
    });

    // Ordenar por performance e atribuir posições
    resultadosCorrida.sort((a, b) => b.performance - a.performance);
    resultadosCorrida.forEach((resultado, index) => {
      resultado.posicao = index + 1;
      resultado.pontos = calcularPontos(resultado.posicao);
    });

    // Encontrar resultado do jogador e companheiro
    const resultadoJogador = resultadosCorrida.find(r => r.isPlayer);
    const resultadoCompanheiro = resultadosCorrida.find(r => r.nome === companheiroPiloto);

    // Verificar se os resultados são válidos antes de continuar
    if (!resultadosCorrida || !Array.isArray(resultadosCorrida) || !resultadoJogador || !resultadoJogador.posicao) {
      const adicionarLog = (mensagem) => {
        setLog(logAtual => [mensagem, ...logAtual]);
      };
      adicionarLog("Erro: Resultado da corrida inválido.");
      setSimularAndamento(false);
      return;
    }

    // Atualizar estatísticas do jogador
    const novoJogador = { ...jogador };

    // Aumentar reputação se venceu o companheiro
    if (resultadoCompanheiro && resultadoJogador.posicao < resultadoCompanheiro.posicao) {
      novoJogador.rep = Math.min(100, novoJogador.rep + 2);
      const adicionarLog = (mensagem) => {
        setLog(logAtual => [mensagem, ...logAtual]);
      };
      adicionarLog(`💪 Você venceu ${companheiroPiloto}! Reputação +2`);
    }

    // Aumentar moral se terminou no top 3
    if (resultadoJogador.posicao <= 3) {
      novoJogador.moral = Math.min(100, novoJogador.moral + 5);
      const adicionarLog = (mensagem) => {
        setLog(logAtual => [mensagem, ...logAtual]);
      };
      adicionarLog(`🏆 Pódio conquistado! Moral +5`);
    }

    // Aplicar efeitos dos eventos no stress
    if (efeitosEventos.stress) {
      novoJogador.stress = Math.max(0, Math.min(100, novoJogador.stress + efeitosEventos.stress));
    }

    // Ganhar reputação baseado na posição final
    if (resultadosCorrida && Array.isArray(resultadosCorrida)) {
      const posicaoJogador = resultadosCorrida.find(r => r.isPlayer)?.posicao;
      if (posicaoJogador && posicaoJogador <= 10) {
        let ganhoRep = 0;
        if (posicaoJogador === 1) ganhoRep = 5;
        else if (posicaoJogador <= 3) ganhoRep = 3;
        else if (posicaoJogador <= 6) ganhoRep = 2;
        else if (posicaoJogador <= 10) ganhoRep = 1;

        if (ganhoRep > 0) {
          novoJogador.rep = Math.min(100, novoJogador.rep + ganhoRep);
          const adicionarLog = (mensagem) => {
            setLog(logAtual => [mensagem, ...logAtual]);
          };
          adicionarLog(`⭐ Reputação +${ganhoRep} por Top ${posicaoJogador}!`);
        }
      }
    }

    setJogador(novoJogador);
    setResultadoCorrida(resultadosCorrida);

    // Atualizar temporada
    const novaTemporada = { ...temporada };
    novaTemporada.corridas = [...(novaTemporada.corridas || []), resultadosCorrida];

    // Atualizar classificações
    const classificacaoPilotos = {};
    const classificacaoEquipes = {};

    novaTemporada.corridas.forEach(corrida => {
      corrida.forEach(resultado => {
        if (!classificacaoPilotos[resultado.nome]) {
          classificacaoPilotos[resultado.nome] = { nome: resultado.nome, equipe: resultado.equipe, pontos: 0 };
        }
        classificacaoPilotos[resultado.nome].pontos += resultado.pontos;

        if (!classificacaoEquipes[resultado.equipe]) {
          classificacaoEquipes[resultado.equipe] = { equipe: resultado.equipe, pontos: 0 };
        }
        classificacaoEquipes[resultado.equipe].pontos += resultado.pontos;
      });
    });

    novaTemporada.classificacaoPilotos = Object.values(classificacaoPilotos).sort((a, b) => b.pontos - a.pontos);
    novaTemporada.classificacaoEquipes = Object.values(classificacaoEquipes).sort((a, b) => b.pontos - a.pontos);

    setTemporada(novaTemporada);

    const proximaCorrida = corridaAtual + 1;
    setCorridaAtual(proximaCorrida);
    setSimularAndamento(false);
    setEfeitosEventos({}); // Reset efeitos

    // Verificar demissão no final da temporada
    if (proximaCorrida >= totalCorridas) {
      const foiDemitido = verificarDemissao(jogador, novaTemporada, companheiroPiloto);
      if (foiDemitido) {
        setDemitido(true);
        setEquipesDisponiveis(obterEquipesMenores(ano, equipe));
      }
    }
  };

  const simularCorrida = () => {
    const adicionarLog = (mensagem) => {
      setLog(logAtual => [mensagem, ...logAtual]);
    };
    if (!equipe || !ano) {
      adicionarLog("Erro: Dados da corrida não encontrados.");
      return;
    }
    setSimularAndamento(true);
    setTimeout(() => {
      triggerEventoDuranteCorrida();
    }, 1500);
  };

  const aceitarRebaixamento = (novaEquipe) => {
    setJogador(prev => ({ ...prev, rep: Math.max(-100, prev.rep - 15) })); // Perder reputação
    setDemitido(false);
    irParaContratos(novaEquipe);
  };

  if (demitido) {
    return (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid gap-6">
        <Card className="rounded-2xl border-red-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-red-500" />
              <div className="text-2xl font-bold text-red-600">Demitido!</div>
            </div>

            <p className="text-gray-600 mb-4">
              Seu desempenho foi insatisfatório. Você teve menos da metade dos pontos do seu companheiro de equipe.
            </p>

            {equipesDisponiveis.length > 0 ? (
              <>
                <p className="text-sm mb-4">Equipes menores interessadas:</p>
                <div className="space-y-2 mb-4">
                  {equipesDisponiveis.slice(0, 3).map(equipeDisponivel => (
                    <button
                      key={equipeDisponivel}
                      onClick={() => aceitarRebaixamento(equipeDisponivel)}
                      className="w-full text-left p-3 border rounded-lg hover:bg-gray-50"
                    >
                      {equipeDisponivel}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <p className="text-red-600 mb-4">Nenhuma equipe está interessada. Sua carreira acabou.</p>
            )}
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="grid gap-6"
    >
      {/* Modal de Evento Durante Corrida */}
      {eventoAtivo && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-96 mx-4">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-orange-600">
                  🏁 Evento na Corrida!
                </h3>
              </div>

              <div className="mb-4">
                <h4 className="font-semibold mb-2">{eventoAtivo.titulo}</h4>
                <p className="text-gray-600 text-sm mb-4">{eventoAtivo.descricao}</p>
              </div>

              <div className="space-y-2">
                {eventoAtivo.opcoes.map((opcao, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="w-full text-left justify-start"
                    onClick={() => escolherOpcaoEvento(opcao)}
                  >
                    {opcao.texto}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <Card className="rounded-2xl">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Flag className="w-6 h-6" />
              <div className="text-2xl font-bold">Corrida {corridaAtual + 1}/{totalCorridas}</div>
            </div>
            <Badge variant="outline">{equipe}</Badge>
          </div>

          <Progress value={(corridaAtual / totalCorridas) * 100} className="mb-4" />

          {!resultadoCorrida ? (
            <div className="text-center py-8">
              <Button 
                onClick={simularCorrida} 
                disabled={simularAndamento}
                size="lg"
              >
                {simularAndamento ? (
                  <>
                    <Timer className="w-4 h-4 mr-2 animate-spin" />
                    Simulando...
                  </>
                ) : (
                  <>
                    <Flag className="w-4 h-4 mr-2" />
                    Simular Corrida
                  </>
                )}
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-lg font-semibold">Resultado da Corrida:</div>

              {/* Sempre mostrar resultado do jogador primeiro */}
              {(() => {
                const resultadoJogador = resultadoCorrida.find(r => r.isPlayer);
                return resultadoJogador ? (
                  <div className="mb-4">
                    <div className="text-sm font-semibold mb-2 text-blue-600">Sua Performance:</div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50 border-2 border-blue-200">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                          resultadoJogador.posicao <= 3 ? 'bg-yellow-100 text-yellow-800' : 
                          resultadoJogador.posicao <= 10 ? 'bg-green-100 text-green-800' : 'bg-gray-100'
                        }`}>
                          {resultadoJogador.posicao}º
                        </div>
                        <div>
                          <div className="font-bold">{resultadoJogador.nome} (VOCÊ)</div>
                          <div className="text-xs text-gray-600">{resultadoJogador.equipe}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-lg">{resultadoJogador.pontos} pts</div>
                        {resultadoJogador.posicao <= 3 && <div className="text-xs text-yellow-600">🏆 PÓDIO!</div>}
                        {resultadoJogador.posicao <= 10 && resultadoJogador.posicao > 3 && <div className="text-xs text-green-600">✓ Pontos</div>}
                      </div>
                    </div>
                  </div>
                ) : null;
              })()}

              <div className="text-sm font-semibold mb-2">Top 10:</div>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {resultadoCorrida.slice(0, 10).map((resultado, index) => (
                  <div 
                    key={index}
                    className={`flex items-center justify-between p-2 rounded ${
                      resultado.isPlayer ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        resultado.posicao <= 3 ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100'
                      }`}>
                        {resultado.posicao}
                      </div>
                      <div>
                        <div className="font-medium">{resultado.nome}{resultado.isPlayer ? ' (VOCÊ)' : ''}</div>
                        <div className="text-xs text-gray-500">{resultado.equipe}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{resultado.pontos} pts</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 pt-4">
                {corridaAtual < totalCorridas ? (
                  <Button onClick={() => {
                    setResultadoCorrida(null);
                    setEventoAtivo(null);
                    setEfeitosEventos({});
                  }}>
                    Próxima Corrida
                  </Button>
                ) : (
                  <Button onClick={irParaFimTemporada}>
                    <Trophy className="w-4 h-4 mr-2" />
                    Ver Final da Temporada
                  </Button>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}