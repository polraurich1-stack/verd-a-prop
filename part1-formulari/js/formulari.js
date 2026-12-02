/*
  Part 1 · Formulari d'avisos d'onada de calor (Verd a prop)

  Estat (lliurament 2):
  - FET: nom (majúscules), rang d'edat, codi postal i correu, validats
    mentre s'escriu, en sortir del camp i en enviar.
  - FET: no es pot passar a un camp si un d'anterior és incorrecte.
  - PENDENT: contrasenya, confirmació, privacitat, botó Esborrar i resum final.

  Norma de l'enunciat: no es poden fer servir expressions regulars.
*/

const DIGITS = "0123456789";

// Camps validats de moment, en l'ordre en què apareixen al formulari.
const ordreCamps = ["nom", "edat", "cp", "correu"];

// Cada camp té la seva funció de validació: retorna "" si és correcte o el text de l'error.
const validadors = {
  nom: validaNom,
  edat: validaEdat,
  cp: validaCodiPostal,
  correu: validaCorreu
};

// Camps que l'usuari ja ha tocat: evita mostrar errors en camps encara buits.
const campsTocats = new Set();

/* ---------- Funcions auxiliars ---------- */

/** Retorna true si el caràcter és una lletra (inclou accents, ç, ñ...). */
function esLletra(caracter) {
  return caracter.toLowerCase() !== caracter.toUpperCase();
}

/** Retorna true si el caràcter és un dígit del 0 al 9. */
function esDigit(caracter) {
  return caracter.length === 1 && DIGITS.includes(caracter);
}

/** Posa en majúscula la primera lletra de cada paraula i la resta en minúscula. */
function capitalitzaParaules(text) {
  return text
    .trim()
    .split(" ")
    .filter((paraula) => paraula !== "")
    .map((paraula) => paraula.charAt(0).toUpperCase() + paraula.slice(1).toLowerCase())
    .join(" ");
}

/* ---------- Validadors ---------- */

/** Nom i cognoms: com a mínim dues paraules, només lletres, espais, guions o apòstrofs. */
function validaNom() {
  const valor = document.getElementById("nom").value.trim();
  if (valor === "") {
    return "Escriu el teu nom i cognoms.";
  }
  for (const caracter of valor) {
    if (!esLletra(caracter) && caracter !== " " && caracter !== "-" && caracter !== "'") {
      return "El nom només pot contenir lletres, espais, guions o apòstrofs.";
    }
  }
  if (valor.split(" ").filter((paraula) => paraula !== "").length < 2) {
    return "Cal indicar el nom i com a mínim un cognom.";
  }
  return "";
}

/** Rang d'edat: cal triar una opció diferent de «Selecciona una opció». */
function validaEdat() {
  return document.getElementById("edat").value === "" ? "Selecciona un rang d'edat." : "";
}

/** Codi postal: exactament cinc dígits. */
function validaCodiPostal() {
  const valor = document.getElementById("cp").value.trim();
  if (valor.length !== 5) {
    return "El codi postal ha de tenir exactament 5 dígits.";
  }
  for (const caracter of valor) {
    if (!esDigit(caracter)) {
      return "El codi postal només pot contenir números.";
    }
  }
  return "";
}

/** Correu: una sola @, text abans i com a mínim un punt després de l'arrova. */
function validaCorreu() {
  const valor = document.getElementById("correu").value.trim();
  if (valor === "") {
    return "Escriu el teu correu electrònic.";
  }
  if (valor.includes(" ")) {
    return "El correu no pot contenir espais.";
  }
  const parts = valor.split("@");
  if (parts.length !== 2) {
    return "El correu ha de contenir una sola @.";
  }
  const [usuari, domini] = parts;
  if (usuari === "") {
    return "Falta el text abans de l'@.";
  }
  const posicioPunt = domini.indexOf(".");
  if (posicioPunt === -1) {
    return "Després de l'@ hi ha d'haver com a mínim un punt (p. ex. exemple.cat).";
  }
  if (posicioPunt === 0 || domini.endsWith(".")) {
    return "El domini del correu no és vàlid (p. ex. exemple.cat).";
  }
  return "";
}

/* ---------- Missatges al DOM ---------- */

/** Valida un camp, mostra o amaga el seu missatge i en marca l'estat visual. */
function comprovaCamp(id) {
  const error = validadors[id]();
  const camp = document.getElementById(id);
  document.getElementById(`error-${id}`).textContent = error;
  camp.classList.toggle("invalid", error !== "");
  camp.classList.toggle("valid", error === "");
  camp.setAttribute("aria-invalid", error !== "" ? "true" : "false");
  return error === "";
}

/**
 * Quan l'usuari entra en un camp, comprova els anteriors.
 * Si n'hi ha un d'incorrecte, hi torna el focus i mostra l'error.
 */
function bloquejaSiAnteriorIncorrecte(event) {
  const posicio = ordreCamps.indexOf(event.target.id);
  const limit = posicio === -1 ? ordreCamps.length : posicio;
  for (let i = 0; i < limit; i++) {
    if (!comprovaCamp(ordreCamps[i])) {
      document.getElementById(ordreCamps[i]).focus();
      return;
    }
  }
}

/* ---------- Esdeveniments ---------- */

// Tots els camps del formulari comproven els anteriors en rebre el focus
// (així tampoc es pot saltar a la contrasenya amb un camp anterior incorrecte).
document.querySelectorAll("#formulari input, #formulari select").forEach((camp) => {
  camp.addEventListener("focus", bloquejaSiAnteriorIncorrecte);
});

ordreCamps.forEach((id) => {
  const camp = document.getElementById(id);
  const tipus = camp.tagName === "SELECT" ? "change" : "input";

  // Validació progressiva mentre s'escriu o es canvia l'opció.
  camp.addEventListener(tipus, () => {
    campsTocats.add(id);
    comprovaCamp(id);
  });

  // També es valida en sortir del camp, si ja s'ha tocat.
  camp.addEventListener("blur", () => {
    if (campsTocats.has(id)) {
      comprovaCamp(id);
    }
  });
});

// El nom es capitalitza en sortir del camp.
document.getElementById("nom").addEventListener("blur", (event) => {
  event.target.value = capitalitzaParaules(event.target.value);
});

// Enviar: de moment comprova els camps ja implementats.
document.getElementById("formulari").addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("nom").value = capitalitzaParaules(document.getElementById("nom").value);

  // Es comproven tots (per mostrar tots els errors) i es porta el focus al primer incorrecte.
  const incorrectes = ordreCamps.filter((id) => !comprovaCamp(id));
  if (incorrectes.length > 0) {
    document.getElementById(incorrectes[0]).focus();
  }
  // PENDENT: validar la resta de camps i mostrar el resum sense contrasenyes.
});
