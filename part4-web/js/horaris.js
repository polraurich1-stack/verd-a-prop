/*
  Part 4 · Verd a prop · Interpretació dels horaris i càlcul d'«obert ara».

  A les dades d'Open Data BCN l'horari de cada refugi és un text lliure, sense separadors,
  per exemple:
    "De dilluns a divendresde 09.00 h a 14.00 hDissabtede 10.00 h a 13.00 h"
    "Del 29 maig al 30 setembreTots els diesde 10.00 h a 20.00 h"

  Aquest fitxer converteix el text en una llista de «franges»:
    { periode: {mesInici, diaInici, mesFi, diaFi} | null,   // null = tot l'any
      dies: [0..6],                                          // 0 = diumenge ... 6 = dissabte
      inici: minuts des de les 00.00, fi: minuts,             // o tancat: true
    }
  i després comprova si una data concreta cau dins d'alguna franja.

  Els parcs i jardins no tenen horari a les dades. Fem servir l'horari general orientatiu que
  publica l'Ajuntament (barcelona.cat): obren a les 10.00 h (alguns abans) i tanquen al
  capvespre, cap a les 19.00 h de novembre a març i cap a les 21.00 h d'abril a octubre.
  Les places i els interiors d'illa sense tanca poden estar sempre oberts.
*/

const MESOS = ["gener", "febrer", "març", "abril", "maig", "juny", "juliol",
  "agost", "setembre", "octubre", "novembre", "desembre"];
const DIES = ["diumenge", "dilluns", "dimarts", "dimecres", "dijous", "divendres", "dissabte"];

/* Expressions regulars per reconèixer cada tipus de fragment del text. */
const NOM_MES = `(${MESOS.join("|")})`;
const NOM_DIA = `(?:${DIES.join("|")})`;
// Període: "del 29 maig al 30 setembre", "de juny a setembre", "de l'1 de setembre al 31 de juliol"
const RE_PERIODE = new RegExp(
  `(?:d'|de l'|del?\\s)?\\s*(\\d{1,2})?\\s*(?:de\\s|d')?${NOM_MES}\\s*(?:a l'|al?\\s|fins al?\\s)\\s*(\\d{1,2})?\\s*(?:de\\s|d')?${NOM_MES}`, "y");
// Mes sol que fa de títol d'un període ("juliol", "agost")
const RE_MES_SOL = new RegExp(`${NOM_MES}(?=\\s*(?:de dilluns|tots|cada|${NOM_DIA}))`, "y");
// Dies: "de dilluns a divendres", "dilluns i dimecres", "dimarts, dijous i divendres", "tots els dies"...
const RE_DIES = new RegExp(
  `(?:tots els dies|cada dia|de ${NOM_DIA} a ${NOM_DIA}|${NOM_DIA}(?:\\s*(?:,|\\si)\\s*(?:${NOM_DIA}|festius))*|festius)`, "y");
// Hores: "de 10.00 h a 20.00 h", "de 10:00 h a 13:00 h"
const RE_HORES = /(?:de\s*)?(\d{1,2})[.:](\d{2})\s*h?\s*a\s*(\d{1,2})[.:](\d{2})\s*h?/y;
const RE_TANCAT = /tancat/y;
const RE_24H = /24 hores/y;
const RE_EXCEPTE = /excepte[^]*?(?=de \d|$)/y;

/** Converteix un text de dies («de dilluns a divendres», «dimarts i dijous»...) en números 0-6. */
function diesDelText(text) {
  if (text === "tots els dies" || text === "cada dia") return [0, 1, 2, 3, 4, 5, 6];
  const rang = text.match(new RegExp(`^de (${NOM_DIA}) a (${NOM_DIA})$`));
  if (rang) {
    const resultat = [];
    let dia = DIES.indexOf(rang[1]);
    const fi = DIES.indexOf(rang[2]);
    resultat.push(dia);
    while (dia !== fi) {
      dia = (dia + 1) % 7;
      resultat.push(dia);
    }
    return resultat;
  }
  // Llista de dies separats per comes o «i». Els festius no es poden saber sense calendari:
  // «diumenge i festius» compta com a diumenge.
  return DIES.map((nom, i) => (text.includes(nom) ? i : -1)).filter((i) => i >= 0);
}

/**
 * Interpreta un text d'horari i en retorna les franges. Si no s'hi reconeix cap hora,
 * retorna una llista buida (horari desconegut).
 */
function interpretaHorari(textOriginal) {
  const text = (textOriginal || "")
    .toLowerCase()
    .replaceAll("’", "'")
    .replace(/\s+/g, " ");
  const franges = [];
  let periode = null;
  let dies = [0, 1, 2, 3, 4, 5, 6]; // si no es diu res, tots els dies
  let i = 0;

  // Prova cada expressió a la posició i; si cap encaixa, avança un caràcter.
  const prova = (re) => {
    re.lastIndex = i;
    const m = re.exec(text);
    if (m) i = re.lastIndex;
    return m;
  };

  while (i < text.length) {
    let m;
    if ((m = prova(RE_PERIODE))) {
      periode = {
        diaInici: m[1] ? Number(m[1]) : 1,
        mesInici: MESOS.indexOf(m[2]),
        diaFi: m[3] ? Number(m[3]) : 31,
        mesFi: MESOS.indexOf(m[4])
      };
      dies = [0, 1, 2, 3, 4, 5, 6];
    } else if ((m = prova(RE_MES_SOL))) {
      const mes = MESOS.indexOf(m[1]);
      periode = { diaInici: 1, mesInici: mes, diaFi: 31, mesFi: mes };
      dies = [0, 1, 2, 3, 4, 5, 6];
    } else if ((m = prova(RE_EXCEPTE))) {
      // Les excepcions de dates concretes (24 desembre...) s'ignoren.
    } else if ((m = prova(RE_DIES))) {
      dies = diesDelText(m[0].trim());
    } else if ((m = prova(RE_HORES))) {
      franges.push({
        periode,
        dies,
        inici: Number(m[1]) * 60 + Number(m[2]),
        fi: Number(m[3]) * 60 + Number(m[4])
      });
    } else if ((m = prova(RE_24H))) {
      franges.push({ periode, dies, inici: 0, fi: 24 * 60 });
    } else if ((m = prova(RE_TANCAT))) {
      franges.push({ periode, dies, tancat: true });
    } else {
      i += 1;
    }
  }
  return franges;
}

/** Indica si una data és dins d'un període (que pot passar de cap d'any: de setembre a juny). */
function dinsPeriode(periode, data) {
  if (!periode) return true;
  const valor = (mes, dia) => mes * 100 + dia;
  const avui = valor(data.getMonth(), data.getDate());
  const inici = valor(periode.mesInici, periode.diaInici);
  const fi = valor(periode.mesFi, periode.diaFi);
  return inici <= fi ? avui >= inici && avui <= fi : avui >= inici || avui <= fi;
}

/** Horari general orientatiu dels parcs (vegeu el comentari de l'inici). */
function horariParc(data) {
  const mes = data.getMonth(); // 0 = gener
  const hivern = mes >= 10 || mes <= 2; // de novembre a març
  return { inici: 10 * 60, fi: (hivern ? 19 : 21) * 60 };
}

/** Escriu uns minuts com a hora: 570 → «9.30 h». */
function formataHora(minuts) {
  const h = Math.floor(minuts / 60);
  const m = String(minuts % 60).padStart(2, "0");
  return `${h}.${m} h`;
}

/**
 * Estat d'un espai en una data: { estat: "obert" | "tancat" | "desconegut", text }.
 * Els resultats d'interpretar l'horari es guarden a l'espai per no repetir la feina.
 */
function estatObertura(espai, data = new Date()) {
  const minuts = data.getHours() * 60 + data.getMinutes();

  if (espai.tipus === "parc") {
    const h = horariParc(data);
    const obert = minuts >= h.inici && minuts < h.fi;
    return {
      estat: obert ? "obert" : "tancat",
      text: `${obert ? "Obert" : "Tancat"} (horari general dels parcs: ${formataHora(h.inici)} – ${formataHora(h.fi)}, orientatiu)`
    };
  }

  if (!espai.franges) espai.franges = interpretaHorari(espai.horari);
  if (espai.franges.length === 0) {
    return { estat: "desconegut", text: "Horari no disponible a les dades" };
  }

  const dia = data.getDay();
  const delDia = espai.franges.filter((f) => dinsPeriode(f.periode, data) && f.dies.includes(dia));
  const obertes = delDia.filter((f) => !f.tancat);
  if (obertes.length === 0) {
    return { estat: "tancat", text: "Tancat avui" };
  }
  const ara = obertes.find((f) => minuts >= f.inici && minuts < f.fi);
  if (ara) {
    return { estat: "obert", text: `Obert ara · fins a les ${formataHora(ara.fi)}` };
  }
  const seguent = obertes.filter((f) => f.inici > minuts).sort((a, b) => a.inici - b.inici)[0];
  return {
    estat: "tancat",
    text: seguent ? `Tancat ara · obre a les ${formataHora(seguent.inici)}` : "Tancat fins demà"
  };
}

// Permet provar les funcions amb Node.js (no afecta el navegador).
if (typeof module !== "undefined") {
  module.exports = { interpretaHorari, estatObertura, dinsPeriode };
}
