
import { CHAVE_SALVAMENTO } from '../data/constantes';

export const salvarJogo = (estado) => {
  try {
    localStorage.setItem(CHAVE_SALVAMENTO, JSON.stringify(estado));
    return true;
  } catch (erro) {
    console.error('Erro ao salvar jogo:', erro);
    return false;
  }
};

export const carregarJogo = () => {
  try {
    const dados = localStorage.getItem(CHAVE_SALVAMENTO);
    return dados ? JSON.parse(dados) : null;
  } catch (erro) {
    console.error('Erro ao carregar jogo:', erro);
    return null;
  }
};

export const limparSalvamento = () => {
  try {
    localStorage.removeItem(CHAVE_SALVAMENTO);
    return true;
  } catch (erro) {
    console.error('Erro ao limpar salvamento:', erro);
    return false;
  }
};
