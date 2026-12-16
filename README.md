# Verd a prop

Projecte final de **Programació d'Aplicacions a Internet (PAI)**, curs 2026–2027.
Grau de Gestió de Ciutats Intel·ligents i Sostenibles · Universitat Autònoma de Barcelona.

*Verd a prop* és una guia dels espais verds i els refugis climàtics de Barcelona, pensada
perquè la ciutadania trobi el més proper a casa seva.

## Equip

| Nom i cognoms | NIU |
|---|---|
| Pol Raurich Barba | 1795396 |
| Hector Villanueva Azuara | 1790820 |

## Enllaços

- **Repositori GitHub:** https://github.com/polraurich1-stack/verd-a-prop
- **Web publicada (Vercel, es redesplega a cada push a `main`):**
  - Part 1 · Formulari: https://verd-a-prop.vercel.app/part1-formulari/
  - Part 2 · Accidents: https://verd-a-prop.vercel.app/part2-accidents/
  - Part 4 · Web Verd a prop: https://verd-a-prop.vercel.app/part4-web/
- **Web WordPress.com (Part 3):** https://verdaprop.wordpress.com/ (vegeu [part3-wordpress/README.md](part3-wordpress/README.md))
- **Memòria del projecte (PDF):** [documents/Memoria_Verd_a_prop.pdf](documents/Memoria_Verd_a_prop.pdf)
- **Defensa:** [presentació](documents/defensa/Presentacio_defensa.pdf) · [guia de la defensa](documents/defensa/Guia_defensa.pdf) · [com funciona cada part](documents/defensa/Com_funciona_cada_part.pdf) · [recorregut amb captures](documents/defensa/Recorregut_amb_captures.pdf) · [guia ampliada (castellà)](documents/defensa/Guia_defensa_ES.pdf)

## Estructura del repositori

```text
verd-a-prop/
├── README.md
├── documents/          Lliurament 1 i memòria final (PDF i font HTML), captures
│   └── defensa/        Presentació i guies per a la defensa (PDF)
├── part1-formulari/    Part 1 · Formulari d'avisos d'onada de calor
│   ├── index.html
│   ├── css/formulari.css
│   └── js/formulari.js
├── part2-accidents/    Part 2 · Anàlisi del CSV d'accidents de 2025
│   ├── index.html, js/script.js, css/style.css   (professorat, no es modifiquen)
│   ├── js/estudiants.js                          (codi propi)
│   └── css/estudiants.css                        (estils propis)
├── part3-wordpress/    Part 3 · URL, estructura i textos del lloc WordPress.com
└── part4-web/          Part 4 · Web Verd a prop feta amb HTML, CSS i JS
    ├── index.html      Inici
    ├── html/           mapa.html · districtes.html · participa.html
    ├── css/estil.css
    ├── js/             main.js (menú) · comu.js · horaris.js · mapa.js · districtes.js
    ├── dades/          espais.js (dades d'Open Data BCN) i script que el genera
    └── img/
```

## Com executar-ho

No cal instal·lar res. Obriu els fitxers amb un navegador modern (o amb l'extensió
*Live Server* de VS Code):

| Part | Fitxer |
|---|---|
| 1 | `part1-formulari/index.html` |
| 2 | `part2-accidents/index.html` i seleccioneu el CSV de 2025 |
| 4 | `part4-web/index.html` (el mapa necessita connexió a Internet per carregar MapLibre i el fons; la llista i el cercador funcionen sense) |

**CSV de la Part 2:** descarregueu el recurs de l'any **2025** del conjunt
[Accidents gestionats per la Guàrdia Urbana. Causes de conductor](https://opendata-ajuntament.barcelona.cat/data/ca/dataset/accidents_causa_conductor_gu_bcn)
(Open Data BCN). El CSV no es puja al repositori (`.gitignore`).

## Estat del projecte · Lliurament final (09/12/2026)

Les quatre parts estan completes i funcionals.

| Part | Què inclou |
|---|---|
| 1 · Formulari | Validació progressiva (en escriure, en sortir del camp i en enviar) de nom (majúscula a cada paraula), rang d'edat, codi postal, correu, contrasenya (8 caràcters, majúscula, minúscula, 2 dígits i un signe), confirmació i privacitat. Botons *Mostra/Amaga*. No es pot passar a un camp posterior si un d'anterior és incorrecte. Botó **Esborrar** i **resum final** sense contrasenyes. Sense expressions regulars. |
| 2 · Accidents | Càrrega del CSV (codi del professorat). **2.1** total de registres, **2.2** dia de la setmana amb més accidents, **2.3** llista dinàmica d'accidents per districte i **2.4** selector de districte amb `eventListener` (total, % sobre la ciutat i franja horària amb més accidents). Comprovat amb el CSV oficial de 2025. |
| 3 · WordPress.com | Lloc públic https://verdaprop.wordpress.com/ (pla gratuït, tema Assembler, en català): pàgines Inici, Espais verds i Refugis climàtics, menú, categories «Parcs» i «Refugis» i 3 entrades amb imatge destacada. |
| 4 · Web pròpia | 4 pàgines amb menú responsive. **Mapa** MapLibre amb **865 espais reals** d'Open Data BCN. **Cercador de proximitat** (geolocalització o barri, fórmula del haversine). **Filtres** per tipus, districte, nom i **horari** («només els oberts», amb opció de triar un altre moment). **Mode «onada de calor»** (refugis oberts ordenats per distància). **Vista 3D** amb edificis. **Fitxa** de cada espai amb estat obert/tancat, horari i ruta a peu. **Indicador per districte** amb gràfic. Pàgina **Participa**. |

### Resultats de la Part 2 amb el CSV oficial de 2025

Fitxer: `2025_accidents_causa_conductor_gu_bcn.csv` (descarregat el 02/12/2026).

- **2.1:** 8.072 registres d'accident. El CSV té una fila per a cada causa atribuïda al
  conductor, i un mateix expedient pot tenir-ne més d'una. Per això hi ha 7.741 expedients
  diferents.
- **2.2:** el dimecres és el dia amb més accidents (1.377), seguit del divendres (1.362).
- **2.3:** Ciutat Vella 419 · Eixample 2.009 · Sants-Montjuïc 963 · Les Corts 624 ·
  Sarrià-Sant Gervasi 828 · Gràcia 428 · Horta-Guinardó 630 · Nou Barris 487 ·
  Sant Andreu 587 · Sant Martí 1.097 (el CSV de 2025 no té cap registre amb districte -1).
- **2.4:** franja horària amb més accidents per districte, p. ex. Eixample de 14 a 15 h (150)
  i Sant Martí de 17 a 18 h (93).

Resultats comprovats amb un càlcul independent fora de la web (consultes SQL a l'API d'Open Data BCN
sobre el mateix recurs).

### Dades de la Part 4

`part4-web/dades/espais.js` es genera amb `genera_espais.py` a partir de dos conjunts
d'Open Data BCN (llicència CC BY 4.0), descarregats el 04/12/2026 amb l'API del portal:

- [Parcs i jardins de la ciutat de Barcelona](https://opendata-ajuntament.barcelona.cat/data/ca/dataset/culturailleure-parcsjardins)
- [Xarxa de refugis climàtics a la ciutat de Barcelona](https://opendata-ajuntament.barcelona.cat/data/ca/dataset/xarxa-refugis-climatics)

Es desa com a fitxer `.js` perquè la web funcioni en local sense servidor ni API externa.
El tipus de refugi (interior o exterior) es dedueix del nom de l'espai (patis, places,
parcs i jardins es consideren exteriors).

L'horari dels refugis és un text lliure. `js/horaris.js` l'interpreta (períodes de l'any, dies,
franges horàries i tancaments) per calcular si un espai és obert en un moment donat. Els parcs no
tenen horari a les dades i es fa servir l'horari general orientatiu de l'Ajuntament (obren al matí i
tanquen al capvespre: cap a les 19 h de novembre a març i cap a les 21 h d'abril a octubre).

## Origen del codi de partida (Part 2)

La carpeta `part2-accidents/` incorpora el repositori del professorat
[MarcEsteve/projecte-final-pai](https://github.com/MarcEsteve/projecte-final-pai)
(commit `bb299cb`, 17/11/2026) amb el seu historial, mitjançant `git subtree`.
No s'han modificat `index.html`, `js/script.js` ni `css/style.css`. El codi propi és a
`js/estudiants.js` i `css/estudiants.css`.

## Eines d'IA generativa

S'ha fet servir Claude (Anthropic) com a suport per planificar el projecte i generar una
primera versió del codi. L'equip ha revisat i entès tot el codi lliurat, i n'explicarà el
funcionament a la defensa.
