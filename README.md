# GG Media Studio · sito

Sito statico (HTML, CSS, JS) per GG Media Studio di Giulia G. (@gg.mediastudio). In inglese (`site/`) e italiano (`site/it/`).
Lo stile riprende il sito Italghisa: logo 3D (three.js) che ruota durante lo scorrimento, capitoli fissi, card che scorrono e si inclinano.

## Struttura
- `tools/build.js` contiene tutti i testi (coppie EN/IT), i 4 servizi e l'elenco dei post, e genera le due pagine.
- `site/js/site.js`: logo GG cromato 3D, sfondo lilla animato, capitoli, cartelle dei servizi, nastro di card.
- `site/css/site.css`: stile (lilla, bordeaux, cioccolato, burro).
- `site/img/ig/` le immagini dei post pubblici di Instagram; `site/img/giulia.webp` la foto in "Chi sono".
- `originali/ig/` le immagini originali scaricate; `originali/caricati/` per i loghi e le foto ufficiali.

## Comandi
```
node tools/build.js
node tools/serve.js 5195
```

## Da confermare con Giulia
- Il marchio 3D è una ricostruzione provvisoria: da sostituire con il logo ufficiale.
- Link per prenotare la discovery call (ora il pulsante apre una email).
- Sede e testi della sezione "Chi sono".
