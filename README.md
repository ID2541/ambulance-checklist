# 🚑 Ambulance Checklist

Ambulance Checklist è un progetto sviluppato per gestire digitalmente le checklist dei mezzi di soccorso.  
Permette di selezionare un veicolo dall’elenco, visualizzare gli elementi della checklist associata e verificarli localmente (senza modificare i dati nel database).

---

## ⚙️ Tecnologie utilizzate

- **Frontend:** React + Vite  
- **Backend:** Node.js con Express  
- **Database:** MySQL (Docker)  
- **Infrastruttura:** Docker + Docker Compose

---

## ▶️ Avvio del progetto (sviluppo)

1. Clona il repository:
   ```bash
   git clone https://github.com/<tuo-username>/ambulance-checklist.git
   cd ambulance-checklist

2. Avvia i container Docker (dal folder infra):


cd infra
docker compose up --build -d
Il docker-compose.yml è configurato per eseguire automaticamente gli script SQL in db-init/ al primo avvio, creando e popolando il database.

3. Avvia il frontend (in un altro terminale):

cd frontend
npm install
npm run dev

## Accessi utili:

Frontend: http://localhost:5173/

Backend (API): http://localhost:3001/

Test: http://localhost:3001/test-db

Veicoli: http://localhost:3001/vehicles

Checklist: http://localhost:3001/checklist/:vehicleId

phpMyAdmin: http://localhost:8080/ (opzionale)

MySQL (host esterno): localhost:3307 (se esposta la porta)

## 📌 Funzionalità attuali
Visualizzazione lista veicoli (dati provengono dal DB MySQL).

Selezione di un mezzo per caricare la relativa checklist.

Possibilità di spuntare gli elementi della checklist in locale (non persistente nel DB).

Bottone di conferma che si abilita solo quando tutti gli elementi sono spuntati:

Una volta cliccato, resetta la checklist localmente e riporta la selezione al valore iniziale.

## 🧰 Comandi utili
Fermare e rimuovere container (inclusi volumi):

docker compose down -v

Vedere i log del backend:

docker logs -f ambulance_backend

Ricostruire e riavviare tutto:

docker compose up --build -d

## 🚀 Possibili sviluppi futuri
Salvataggio dello stato delle checklist lato backend (persistenza delle spunte).

Autenticazione e ruoli (es. operatore, responsabile).

Storico dei controlli e report.

UI/UX: progress bar, notifiche, tema responsive.

Tests automatici per backend e frontend.

## 👨‍💻 Autore
Progetto sviluppato da Matteo Lazzareschi come esercitazione didattica.