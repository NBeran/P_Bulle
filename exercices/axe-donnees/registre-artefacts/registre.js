// @ts-check

import {
  isArchiveCode,
  normalizeArtifactName,
} from "../inventaire-archives/inventaire";
import { createArtifact, artifactLabel } from "../fiches-artefacts/artefacts";
/**
 * Transforme une ligne du registre en fiche d'artefact.
 */
export function parseEntry(line) {
  let splited = line.split(";");

  let Id = splited[0];
  let Name = splited[1];
  let Power = splited[2];
  Id = Id.trim();
  Name = Name.trim();
  Power = Power.trim();
  if (!isArchiveCode(Id)) {
    throw new Error(`Code invalide : ${Id}`);
  }
  if (isNaN(Power)) {
    throw new Error(`Puissance invalide : ${Name}`);
  }
  Id = parseInt(Id.slice(4));
  Power = parseInt(Power);

  let result = createArtifact(Id, Name, Power);

  return result;
}

/**
 * Construit le registre à partir d'un texte de plusieurs lignes.
 */
export function buildRegistry(text) {
  let separated = text.split("\n");
  let result = [];
  for (let i = 0; i < separated.length; i++) {
    if (separated[i].trim() != "") {
      result.push(parseEntry(separated[i]));
    }
  }
  return result;
}

/**
 * Sélectionne et trie les artefacts les plus puissants, sans modifier le registre.
 */
export function strongestArtifacts(registry, minPower = 0) {
  let result = [];
  for (let i = 0; i < registry.length; i++) {
    if (registry[i].power >= minPower) {
      result.push(registry[i]);
    }
  }
  result = result.sort((a, b) => {
    if (a.name < b.name) {
      return -1;
    } else if (a.name > b.name) {
      return 1;
    } else {
      return 0;
    }
  });
  return result.sort((a, b) => b.power - a.power);
}

/**
 * Construit les libellés de tous les artefacts.
 */
export function registryLabels(registry) {
  for (let i = 0; i < registry.length; i++) {
    registry[i] = artifactLabel(registry[i]);
  }
  return registry.map((a) => a);
}

/**
 * Calcule la puissance totale du registre.
 */
export function totalPower(registry) {
  let power = [0];
  for (let i = 0; i < registry.length; i++) {
    power.push(registry[i].power);
  }
  return power.reduce((a, b) => a + b);
}

/**
 * Regroupe les noms des artefacts par niveau de puissance.
 */
export function groupByPowerLevel(registry) {
  let result = {
    faible: [],
    moyen: [],
    fort: [],
  };
  for (let i = 0; i < registry.length; i++) {
    if (registry[i].power < 50) {
      result.faible.push(registry[i].nom);
    }
  }

  return result;
}

/**
 * Recherche un artefact par son nom, sans tenir compte des majuscules ni des espaces externes.
 */
export function findByName(registry, name) {
  // TODO
}
