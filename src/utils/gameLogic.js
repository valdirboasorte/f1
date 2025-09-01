
import { CAR_RATINGS } from '../data/carRatings';
import { getDriverRating } from '../data/driverRatings';
import { clamp } from './helpers';

export const calcPerformanceScore = ({ year, team, driverName, carForm = 0, paceBoost = 0, player = null }) => {
  const baseCar = (CAR_RATINGS[year]?.[team] ?? 4) + carForm; // team + dev form
  const driverSkill = driverName === player?.name ? player?.talent ?? 5 : getDriverRating(driverName);
  const morale = driverName === player?.name ? (player?.morale ?? 0) / 10 : 0;
  const stressPenalty = driverName === player?.name ? (player?.stress ?? 0) / 12 : 0;
  const random = Math.random() * 12 - 6; // -6 to +6
  return baseCar * 1.6 + driverSkill * 1.8 + paceBoost + morale - stressPenalty + random;
};

// Apply event effects to player
export const applyEffects = (player, effects) => {
  const p = { ...player };
  if (!effects) return p;
  if (effects.rep) p.rep = clamp(p.rep + effects.rep, -100, 100);
  if (effects.stress) p.stress = clamp(p.stress + effects.stress, 0, 100);
  if (effects.morale) p.morale = clamp(p.morale + effects.morale, 0, 100);
  return p;
};
