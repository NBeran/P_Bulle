// @ts-check

import { calculateOutput } from "../catalyseur/catalyseur.js";

/**
 * Crée un réservoir vide.
 * @param {*} name
 * @param {*} capacity
 * @returns
 */

export function createReservoir(name, capacity) {
  return {
    name: name,
    capacity: capacity,
    level: 0,
    history: [],
  };
}

/**
 * Remplit un réservoir sans dépasser sa capacité.
 * Le réservoir reçu est modifié.
 */
/**
 *
 * @param {*} reservoir
 * @param {*} amount
 * @returns
 */
export function fillReservoir(reservoir, amount) {
  let added = 0;
  if (amount <= 0) {
    throw new Error("Quantité invalide");
  }
  if (reservoir.level + amount <= reservoir.capacity) {
    reservoir.level += amount;
    added = amount;
  } else {
    added = reservoir.capacity - reservoir.level;
    reservoir.level = reservoir.capacity;
  }
  reservoir.history.push(added);
  return added;
}

/**
 * Vide un réservoir sans descendre sous zéro.
 * Le réservoir reçu est modifié.
 */
export function drainReservoir(reservoir, amount) {
  // TODO
}

/**
 * Applique une fuite à plusieurs réservoirs.
 * Les réservoirs reçus sont modifiés.
 */
export function applyLeak(reservoirs, loss) {
  // TODO
}

/**
 * Transfère de l'énergie d'un réservoir à un autre.
 * Les deux réservoirs sont modifiés.
 */
export function transferEnergy(source, target, amount) {
  // TODO
}

/**
 * Remet un réservoir à zéro et retourne ce même réservoir.
 */
export function resetReservoir(reservoir) {
  // TODO
}
