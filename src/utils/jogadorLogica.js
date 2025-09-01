
import { limitarValor } from '../data/constantes';

// Aplicar efeitos de eventos ao jogador
export const aplicarEfeitos = (jogador, efeitos) => {
  const novoJogador = { ...jogador };
  if (!efeitos) return novoJogador;
  
  if (efeitos.rep !== undefined) novoJogador.rep = limitarValor(novoJogador.rep + efeitos.rep, -100, 100);
  if (efeitos.stress !== undefined) novoJogador.stress = limitarValor(novoJogador.stress + efeitos.stress, 0, 100);
  if (efeitos.moral !== undefined) novoJogador.moral = limitarValor(novoJogador.moral + efeitos.moral, 0, 100);
  if (efeitos.talento !== undefined) novoJogador.talento = limitarValor(novoJogador.talento + efeitos.talento, 1, 10);
  
  return novoJogador;
};

// Calcular score de performance para corrida - mais baseado no carro
export const calcularScorePerformance = ({ 
  ano, equipe, nomePiloto, formaCarro = 0, boostRitmo = 0, jogador = null 
}) => {
  const { AVALIACOES_CARROS } = require('../data/avaliacaoCarros');
  const { obterAvaliacaoPiloto } = require('../data/avaliacaoPilotos');
  
  const carroBase = (AVALIACOES_CARROS[ano]?.[equipe] ?? 4) + formaCarro;
  
  if (nomePiloto === jogador?.nome) {
    // Para o jogador, o desempenho é mais influenciado pelo carro
    const habilidadePiloto = jogador?.talento ?? 5;
    const moral = (jogador?.moral ?? 50) / 100; // 0 a 1
    const penaltyStress = (jogador?.stress ?? 0) / 150; // Reduzir impacto do stress
    const aleatorio = Math.random() * 8 - 4; // Menos aleatoriedade
    
    // Carro tem peso maior (2.2x vs 1.2x do piloto)
    return carroBase * 2.2 + habilidadePiloto * 1.2 + boostRitmo + (moral * 2) - penaltyStress + aleatorio;
  } else {
    // Para outros pilotos, usar sistema antigo
    const habilidadePiloto = obterAvaliacaoPiloto(nomePiloto);
    const aleatorio = Math.random() * 12 - 6;
    return carroBase * 1.6 + habilidadePiloto * 1.8 + boostRitmo + aleatorio;
  }
};

// Obter equipes disponíveis para jogadores iniciantes (baixa reputação)
export const obterEquipesIniciantes = (ano) => {
  const { AVALIACOES_CARROS } = require('../data/avaliacaoCarros');
  const equipesAno = AVALIACOES_CARROS[ano] || {};
  
  console.log('obterEquipesIniciantes - Ano:', ano);
  console.log('obterEquipesIniciantes - Equipes do ano:', equipesAno);
  
  // Apenas equipes com rating 5 ou menos para iniciantes, mas garantir pelo menos 3
  const todasEquipes = Object.entries(equipesAno);
  const equipesOrdenadas = todasEquipes.sort((a, b) => a[1] - b[1]); // Ordenar por rating crescente
  const equipesPermitidas = todasEquipes.filter(([equipe, rating]) => rating <= 5);
  
  if (equipesPermitidas.length >= 3) {
    return equipesPermitidas.map(([equipe]) => equipe);
  } else {
    // Se não há equipes suficientes com rating <= 5, retornar as 3 mais fracas
    return equipesOrdenadas.slice(0, 3).map(([equipe]) => equipe);
  }
};

// Obter equipes disponíveis baseado na reputação do jogador
export const obterEquipesDisponiveis = (ano, jogador) => {
  const { AVALIACOES_CARROS } = require('../data/avaliacaoCarros');
  const equipesAno = AVALIACOES_CARROS[ano] || {};
  
  // Reputação determina quais equipes podem contratar
  const rep = jogador.rep || 0;
  
  if (rep >= 50) {
    // Alta reputação: todas as equipes
    return Object.keys(equipesAno);
  } else if (rep >= 20) {
    // Média reputação: equipes médias e baixas
    return Object.entries(equipesAno)
      .filter(([equipe, rating]) => rating <= 7)
      .map(([equipe, rating]) => equipe);
  } else {
    // Baixa reputação: pelo menos as 3 equipes mais fracas + outras fracas
    const todasEquipes = Object.entries(equipesAno);
    const equipesOrdenadas = todasEquipes.sort((a, b) => a[1] - b[1]); // Ordenar por rating crescente
    
    if (rep >= -20) {
      // Equipes com rating <= 5, mas garantir pelo menos as 3 mais fracas
      const equipesPermitidas = todasEquipes.filter(([equipe, rating]) => rating <= 5);
      if (equipesPermitidas.length >= 3) {
        return equipesPermitidas.map(([equipe]) => equipe);
      } else {
        return equipesOrdenadas.slice(0, 3).map(([equipe]) => equipe);
      }
    } else {
      // Reputação muito baixa: sempre as 3 equipes mais fracas
      return equipesOrdenadas.slice(0, 3).map(([equipe]) => equipe);
    }
  }
};

// Verificar se jogador deve ser demitido
export const verificarDemissao = (jogador, temporada, companheiroPiloto) => {
  if (!temporada || !temporada.classificacaoPilotos || temporada.classificacaoPilotos.length < 2) {
    return false;
  }

  const jogadorClassificacao = temporada.classificacaoPilotos.find(p => p.nome === jogador.nome);
  const companheiroClassificacao = temporada.classificacaoPilotos.find(p => p.nome === companheiroPiloto);

  if (!jogadorClassificacao || !companheiroClassificacao) {
    return false;
  }

  // Demitido se tiver menos da metade dos pontos do companheiro
  const pontosJogador = jogadorClassificacao.pontos || 0;
  const pontosCompanheiro = companheiroClassificacao.pontos || 0;

  return pontosCompanheiro > 0 && pontosJogador < (pontosCompanheiro / 2);
};

// Obter equipes menores disponíveis para rebaixamento
export const obterEquipesMenores = (ano, equipeAtual) => {
  const { AVALIACOES_CARROS } = require('../data/avaliacaoCarros');
  const avaliacaoAtual = AVALIACOES_CARROS[ano]?.[equipeAtual] || 5;
  
  return Object.entries(AVALIACOES_CARROS[ano] || {})
    .filter(([equipe, avaliacao]) => avaliacao < avaliacaoAtual)
    .sort((a, b) => b[1] - a[1]) // Ordenar por avaliação decrescente
    .map(([equipe]) => equipe);
};
