// @ts-check

import {
  sumFragments,
  averageFragments,
} from "../fragments-energie/fragments.js";

/**
 * Crée une formule à partir d'un nom et d'un nombre variable d'ingrédients.
 * @param {string} name le nom de l'objet
 * @param  {...any} ingredients la liste des ingrédient
 * @returns {object} l'objet avec toutes les infos de dessus
 */

export function createFormula(name, ...ingredients) {
  const obj = {
    name: name,
    ingredients: ingredients,
    energy: sumFragments(...ingredients),
  };
  return obj;
}

/**
 * Répartit une énergie en parts égales.
 * @param {number} energy l'énergie
 * @param {number} parts le nombre par lequel diviser l'énergie
 * @returns {object} un object contenant l'énergie recue par chaque part et ce qu'il reste
 */

export function splitEnergy(energy, parts) {
  const obj = {
    share: Math.floor(energy / parts),
    remainder: energy % parts,
  };
  return obj;
}

/**
 * Analyse les ingrédients d'une formule.
 * @param {*} formula l'object de base
 * @returns {object} l'object avec quelques modif
 */

export function analyzeFormula(formula) {
  let min = null;
  let max = null;
  let count = 0;
  let average = null;

  if (!isNaN(averageFragments(...formula.ingredients))) {
    average = averageFragments(...formula.ingredients);
  }
  for (let i of formula.ingredients) {
    if (i < min || min == null) {
      min = i;
    }
    if (i > max) {
      max = i;
    }
    count++;
  }
  const obj = {
    name: formula.name,
    count: count,
    min: min,
    max: max,
    average: average,
  };
  return obj;
}

/**
 * Compare l'énergie de deux formules.
 * @param {*} first le premier object
 * @param {*} second le deuxieme object
 * @returns {object} le plus fort des 2 object et la différence
 */

export function compareFormulas(first, second) {
  let firstscore = sumFragments(...first.ingredients);
  let secondscore = sumFragments(...second.ingredients);
  let gap = Math.abs(firstscore - secondscore);
  let strongest = null;
  if (firstscore < secondscore) {
    strongest = second.name;
  }
  if (firstscore > secondscore) {
    strongest = first.name;
  }

  const obj = {
    strongest: strongest,
    gap: gap,
  };
  return obj;
}

/**
 * Fusionne deux formules en une nouvelle formule, sans modifier les originales.
 * @param {string} name le nom du nouveau object
 * @param {*} first le premier object
 * @param {*} second le 2eme object
 * @returns {object} le nouvel object avec les ingredients des 2 premiers
 */

export function fuseFormulas(name, first, second) {
  return createFormula(name, ...first.ingredients, ...second.ingredients);
}
