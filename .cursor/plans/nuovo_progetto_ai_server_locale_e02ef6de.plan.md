---
name: Nuovo Progetto AI Server Locale
overview: Creazione di un server Node.js nel monorepo per interfacciare un'IA locale (Ollama/LocalAI) con il web tramite Tunnel e Netlify DNS.
todos:
  - id: init-package
    content: Inizializzare la cartella packages/ai-server e il package.json
    status: pending
  - id: setup-express
    content: Implementare il server Express base in index.js
    status: pending
  - id: ai-integration
    content: Aggiungere l'integrazione con l'IA locale (Ollama/LocalAI) tramite axios
    status: pending
  - id: env-config
    content: Configurare le variabili d'ambiente in .env
    status: pending
  - id: local-test
    content: Testare il server localmente con curl o Postman
    status: pending
  - id: tunnel-proxy-setup
    content: Configurare il Tunnel e il Reverse Proxy (puntando da Netlify)
    status: pending
isProject: false
---

# Piano d'azione per il Datacenter Locale con IA (Netlify DNS)

Questo piano riflette la configurazione con il dominio gestito su Netlify e il server nel tuo datacenter.

## 1. Architettura del Sistema

```mermaid
graph TD
    User["Sito Web (Hostato su Netlify)"] --> NetlifyDNS["Netlify DNS (api.tuosito.it)"]
    NetlifyDNS -->|"CNAME record"| Tunnel["Tunnel Service (es. Cloudflare Tunnel / LocalTunnel)"]
    Tunnel -->|"Connessione Sicura"| Datacenter["Tuo Datacenter (PC Locale)"]
    subgraph DatacenterLocal [Interno al Datacenter]
        Datacenter --> Caddy["Reverse Proxy (Caddy/Nginx)"]
        Caddy --> NodeServer["Node.js AI Server (Port 3001)"]
        NodeServer --> LocalIA["IA Locale (Ollama Port 11434)"]
    end
```

## 2. Setup del Progetto nel Monorepo

Dovrai creare una nuova cartella in `packages/` per mantenere il progetto organizzato.

- Crea la cartella `packages/ai-server`.
- Inizializza il `package.json` (pnpm init).
- Installa le dipendenze: `express`, `dotenv`, `cors`, `axios`.

## 3. Sviluppo del Server Node.js

Il server dovrà:
- Leggere le configurazioni da `.env`.
- Endpoint POST `/api/chat`:
  - Riceve il prompt.
  - Chiama `http://localhost:11434/api/generate` (Ollama).
  - Restituisce la risposta al frontend su Netlify.
- **CORS:** Fondamentale configurare `cors` per accettare richieste dal tuo dominio principale su Netlify.

## 4. Esposizione e Tunneling (Netlify + Tunnel)

Dato che il dominio è su Netlify:

1.  **Tunnel:** Se usi Cloudflare Tunnel, otterrai un indirizzo tipo `uuid.cfargotunnel.com`.
2.  **DNS Netlify:** Nel pannello DNS di Netlify, aggiungi un record **CNAME**:
    - Nome: `api` (per avere `api.tuosito.it`)
    - Valore: `uuid.cfargotunnel.com`
3.  **Reverse Proxy (Caddy):** Gestisce l'ingresso nel datacenter e smista alla porta 3001.

## 5. Sicurezza
- Implementare un controllo sugli Header (es. `x-api-key`) così solo il tuo sito su Netlify può chiamare il server nel datacenter.
