// @ts-check

import { calculateEnergy, multiplyEnergy } from "./energie.js";
import { formatResult } from "./messages.js";
/**
 * Crée une synthèse à partir d'une énergie de base et d'un bonus.
 * @param {string} name le nom
 * @param {number} base l'énergie de base
 * @param {number} bonus le bonus
 * @returns {string} un texte qui donne le nom et l'énergie + le bonus
 */

export function createSynthesis(name, base, bonus = 0) {
  return formatResult(name, calculateEnergy(base, bonus));
}

/**
 * Crée une synthèse avec une énergie multipliée.
 * @param {string} name le nom
 * @param {number} base l'énergie de base
 * @param {number} factor le nombre avec lequel le multiplier
 * @returns {string} un texte qui affiche le nom ainsi la multiplication de l'énergie
 */

export function createBoostedSynthesis(name, base, factor = 2) {
  return formatResult(name, multiplyEnergy(base, factor));
}
