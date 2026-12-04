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

- **Repositori GitHub:** https://github.com/hectorvillanuevaazuara-dot/verd-a-prop
- **Web publicada (GitHub Pages):**
  - Part 1 · Formulari: https://hectorvillanuevaazuara-dot.github.io/verd-a-prop/part1-formulari/
  - Part 2 · Accidents: https://hectorvillanuevaazuara-dot.github.io/verd-a-prop/part2-accidents/
  - Part 4 · Web Verd a prop: https://hectorvillanuevaazuara-dot.github.io/verd-a-prop/part4-web/
- **Web WordPress.com (Part 3):** _pendent_ (vegeu [part3-wordpress/README.md](part3-wordpress/README.md))

## Estructura del repositori

```text
verd-a-prop/
├── README.md
├── documents/          Lliurament 1 (PDF i font HTML)
├── part1-formulari/    Part 1 · Formulari d'avisos d'onada de calor
│   ├── index.html
│   ├── css/formulari.css
│   └── js/formulari.js
├── part2-accidents/    Part 2 · Anàlisi del CSV d'accidents de 2025
│   ├── index.html, js/script.js, css/style.css   (professorat, no es modifiquen)
│   ├── js/estudiants.js                          (codi propi)
│   └── css/estudiants.css                        (estils propis)
├── part3-wordpress/    Part 3 · Guia, textos i URL del lloc WordPress.com
└── part4-web/          Part 4 · Web Verd a prop feta amb HTML, CSS i JS
    ├── index.html
    ├── html/  css/  js/  img/
```

## Com executar-ho

No cal instal·lar res. Obriu els fitxers amb un navegador modern (o amb l'extensió
*Live Server* de VS Code):

| Part | Fitxer |
|---|---|
| 1 | `part1-formulari/index.html` |
| 2 | `part2-accidents/index.html` i seleccioneu el CSV de 2025 |
| 4 | `part4-web/index.html` |

**CSV de la Part 2:** descarregueu el recurs de l'any **2025** del conjunt
[Accidents gestionats per la Guàrdia Urbana. Causes de conductor](https://opendata-ajuntament.barcelona.cat/data/ca/dataset/accidents_causa_conductor_gu_bcn)
(Open Data BCN). El CSV no es puja al repositori (`.gitignore`).

## Estat del projecte · Lliurament 2 (04/12/2026)

| Part | Què funciona | Què queda pendent |
|---|---|---|
| 1 · Formulari | Estructura HTML/CSS completa. Validació progressiva (en escriure, en sortir del camp i en enviar) de **nom** (majúscula a cada paraula), **rang d'edat**, **codi postal** i **correu**. No es pot passar a un camp posterior si un d'anterior és incorrecte. Sense expressions regulars. | Contrasenya i confirmació (validació i mostrar/ocultar), privacitat, botó Esborrar i resum final sense contrasenyes. |
| 2 · Accidents | Càrrega del CSV (codi del professorat). **2.1** nombre total de registres i **2.2** dia de la setmana amb més accidents, connectats al menú. Estils propis a `estudiants.css`. | **2.3** accidents per districte (llista dinàmica, incloent el districte -1) i **2.4** selector de districte amb `eventListener`. |
| 3 · WordPress.com | Guia i textos de les pàgines inicials preparats. | Crear el lloc, tema i pàgines; categories «Parcs» i «Refugis»; 3 entrades amb imatges. |
| 4 · Web pròpia | Portada (Inici) amb contingut, menú de navegació entre 4 pàgines, CSS propi i disseny responsive amb menú desplegable en mòbil. | Mapa interactiu (MapLibre) amb dades d'Open Data BCN, cercador de proximitat, filtres, mode «onada de calor» i indicador per districte. |

### Resultats de la Part 2 amb el CSV oficial de 2025

Fitxer: `2025_accidents_causa_conductor_gu_bcn.csv` (descarregat el 02/12/2026).

- **2.1:** 8.072 registres d'accident. El CSV té una fila per a cada causa atribuïda al
  conductor, i un mateix expedient pot tenir-ne més d'una. Per això hi ha 7.741 expedients
  diferents.
- **2.2:** el dimecres és el dia amb més accidents (1.377), seguit del divendres (1.362).

Resultats comprovats amb un càlcul independent fora de la web.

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
