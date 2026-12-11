// @ts-check

/**
 * Crée une fiche d'artefact.
 */
export function createArtifact(id, name, power) {
  let result = {
    id: id,
    name: name,
    power: power,
  };
  return result;
}

/**
 * Construit le libellé d'un artefact.
 */
export function artifactLabel(artifact) {
  return `${artifact.name} (${artifact.power})`;
}

/**
 * Crée une copie d'un artefact avec une puissance augmentée.
 */
export function upgradeArtifact(artifact, bonus) {
  let result = {
    ...artifact,
  };
  result.power += bonus;
  return result;
}

/**
 * Crée une copie archivée d'un artefact.
 */
export function archiveArtifact(artifact) {
  let result = {
    ...artifact,
    archived: true,
  };
  return result;
}

/**
 * Convertit un artefact en chaîne JSON.
 */
export function toJson(artifact) {
  return JSON.stringify(artifact);
}

/**
 * Recrée un artefact à partir d'une chaîne JSON.
 */
export function fromJson(text) {
  return JSON.parse(text);
}
