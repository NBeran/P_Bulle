// @ts-check

/**
 * Crée une promesse immédiatement résolue avec un message.
 */
export function createSignal(message) {
  let promesse = new Promise((resolve) => {
    resolve(message);
  });
  return promesse;
}

/**
 * Retourne une valeur après un délai.
 */
export function delayValue(value, delay) {
  let promesse = new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
  return promesse;
}

/**
 * Vérifie un code temporel.
 */
export function checkTemporalCode(code) {
  let promesse = new Promise((resolve, reject) => {
    if (code === "NYX") {
      resolve("Code accepté");
    } else {
      reject(new Error("Code refusé"));
    }
  });
  return promesse;
}

/**
 * Prépare un message à partir d'un signal asynchrone.
 */
export function prepareMessage(message) {
  return createSignal(message).then((value) => {
    return `Signal : ${value}`;
  });
}

/**
 * Vérifie un code et transforme un rejet en message de refus.
 */
export function safeTemporalCode(code) {
  return checkTemporalCode(code)
    .then((value) => value)
    .catch((error) => error.message);
}
