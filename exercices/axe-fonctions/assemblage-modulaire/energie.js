// @ts-check

/**
 * Calcule une énergie en ajoutant un bonus.
 * @param {number} base l'énergie au début
 * @param {number} bonus l'énergie supplémentaire
 * @returns {number} l'addition de la base et du supplément
 */

export function calculateEnergy(base, bonus = 0) {
  return base + bonus;
}

/**
 * Multiplie une énergie par un facteur.
 * @param {number} energy l'énergie de base
 * @param {number} factor  le nombre par lequel le multiplier
 * @returns {number} la mustiplication des 2
 */

export function multiplyEnergy(energy, factor = 2) {
  return energy * factor;
}
