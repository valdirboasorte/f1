
import { getDriverRating } from './driverRatings';

export const obterAvaliacaoPiloto = (nomePiloto) => {
  return getDriverRating(nomePiloto) || 5;
};
