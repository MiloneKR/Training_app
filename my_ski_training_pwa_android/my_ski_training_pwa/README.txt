# My Ski Training – PWA

## Contenuto
- `index.html`, `styles.css`, `app.js`: applicazione.
- `manifest.json`: impostazioni PWA.
- `sw.js`: cache offline.
- `icons/`: icone SVG e PNG per Android/Chrome.

## Pubblicazione per Android
La PWA va pubblicata su un indirizzo HTTPS (il service worker non funziona da un normale file locale).
Puoi caricare tutti i file e la cartella `icons` su un hosting statico HTTPS, ad esempio GitHub Pages o Netlify.
Poi apri l'indirizzo in Chrome su Android → menu ⋮ → **Installa app** oppure **Aggiungi a schermata Home**.

## Dati e privacy
Diario e spunte degli esercizi sono salvati in `localStorage` sul dispositivo/browser. Non vengono inviati a un server. Se cancelli i dati del sito/browser, potresti perdere lo storico. Esporta periodicamente il diario in CSV.

## Nota
Questa app è un supporto organizzativo, non sostituisce le indicazioni dei professionisti sanitari. Il via libera per squat, split squat e wall sit non equivale automaticamente all'autorizzazione per ogni altro esercizio o progressione.
