// @ts-check

/**
 * Charge un fragment fourni par une fonction asynchrone.
 */
export async function loadFragment(loader) {
  return await loader();
}

/**
 * Charge un fragment et construit son message de statut.
 */
export async function fragmentStatus(loader) {
  return loader().then((value) => {
    return `Fragment reçu : ${value}`;
  });
}

/**
 * Charge un fragment et gère une éventuelle erreur.
 */
export async function safeLoad(loader) {
  try {
    return await loader().then((value) => value);
  } catch {
    return "Fragment indisponible";
  }
}

/**
 * Charge deux fragments successivement.
 */
export async function loadSequence(firstLoader, secondLoader) {
  return [await firstLoader(), await secondLoader()];
}

/**
 * Vérifie l'état d'un portail distant et gère les erreurs.
 */
export async function openPortal(loader) {
  try {
    return await loader().then((value) => {
      if (value == true) {
        return "Portail ouvert";
      } else {
        return "Portail fermé";
      }
    });
  } catch {
    return "Erreur temporelle";
  }
}
