# Genova Food & Places – Guida da Anna's Home (24–27 Dic)

Web app statica moderna (zero dipendenze di build, pronta per **GitHub Pages**) con i **35 luoghi** salvati nella lista Google Maps *"Anna’s Reccomendations"*, classificati rispetto all'appartamento **Anna's Home – Salita del Fondaco, 4, 16123 Genova** (`44°24'27.3"N 8°56'00.7"E`).

## Funzionalità
- **Classifica combinata Vicinanza + Prezzo medio** (oltre a ordinamento puro per distanza a piedi, prezzo crescente/decrescente e rating Google).
- **Distanze pedonali reali** calcolate lungo i caruggi tramite grafo pedonale OpenStreetMap/OSRM.
- **Link diretti ai Menù** (pagine menù ufficiali, PDF, menu digitali e listini verificati).
- **Mappa interattiva Leaflet** con cerchi di distanza a 250 m e 500 m dall'appartamento e apertura diretta del percorso a piedi su Google Maps.
- **Avvisi festività 24–27 Dicembre** (es. chiusure natalizie segnalate dai locali) e riepilogo modalità di self check-in (senza dati sensibili o token privati).

## Pubblicazione su GitHub Pages
Il repository include già il workflow automatico `.github/workflows/deploy.yml`:
1. Crea un repository su GitHub (es. `genova-guida`) e fai push del branch `main`.
2. Su GitHub vai in **Settings → Pages → Build and deployment** e seleziona **Source: GitHub Actions** (oppure **Deploy from a branch → `main` / `/ (root)`**).
3. Il sito sarà immediatamente raggiungibile su `https://<tuo-username>.github.io/<nome-repo>/`.
