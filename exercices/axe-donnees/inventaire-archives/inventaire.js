// @ts-check

/**
 * Ajoute un artefact à l'inventaire.
 * @param {*} inventory l'inventaire
 * @param {*} artifact ce qu'il faut ajouter a l'inventaire
 * @returns {*} le tableau modifie
 */

export function addArtifact(inventory, artifact) {
  inventory.push(artifact);
  return inventory;
}

/**
 * Retire le dernier artefact de l'inventaire.
 * @param {*} inventory l'inventaire
 * @returns {*} l'inventaire avec 1 élément en moin
 */

export function removeLastArtifact(inventory) {
  return inventory.pop();
}

/**
 * Remplace un artefact à une position donnée
 * @param {*} inventory l'inventaire
 * @param {*} index l'index a modifier
 * @param {*} artifact par quoi modifier
 * @returns {*} le tableau modifie
 */

export function replaceArtifact(inventory, index, artifact) {
  inventory.splice(1, index, artifact);
  return inventory;
}

/**
 * Recherche un artefact par son nom.
 * @param {*} inventory
 * @param {*} name
 * @returns
 */

export function findArtifact(inventory, name) {
  return inventory.find((value) => value == name);
}

/**
 * Normalise le nom d'un artefact.
 */
/**
 *
 * @param {*} name
 * @returns
 */
export function normalizeArtifactName(name) {
  let result = name.trim();
  return result.toLowerCase();
}

/**
 * Indique si un code commence par le préfixe des Archives.
 */
/**
 *
 * @param {*} code
 * @returns
 */
export function isArchiveCode(code) {
  return code.startsWith("ARC-");
}
