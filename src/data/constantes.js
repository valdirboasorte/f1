
// Constantes do jogo

// Sistemas de pontuação por era
export const PONTOS_00_02 = [10, 6, 4, 3, 2, 1];
export const PONTOS_03_09 = [10, 8, 6, 5, 4, 3, 2, 1];
export const PONTOS_2010 = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];

export const obterTabelaPontos = (ano) => 
  ano <= 2002 ? PONTOS_00_02 : ano <= 2009 ? PONTOS_03_09 : PONTOS_2010;

// Número de corridas por ano (historicamente correto)
export const CORRIDAS_POR_ANO = { 
  2000: 17, 2001: 17, 2002: 17, 2003: 16, 2004: 18, 
  2005: 19, 2006: 18, 2007: 17, 2008: 18, 2009: 17, 2010: 19 
};

// Anos disponíveis
export const TODOS_OS_ANOS = Object.keys(CORRIDAS_POR_ANO).map(ano => Number(ano));

// Chave do localStorage
export const CHAVE_SALVAMENTO = "vida-de-piloto-f1-save-v1";

// Funções auxiliares
export const aleatorio = (min = 0, max = 1) => Math.random() * (max - min) + min;
export const aleatorioInteiro = (min, max) => Math.floor(aleatorio(min, max + 1));
export const escolher = (array) => array[aleatorioInteiro(0, array.length - 1)];
export const limitarValor = (valor, min, max) => Math.max(min, Math.min(max, valor));
export const formatarPosicao = (indice) => `${indice + 1}º`;
