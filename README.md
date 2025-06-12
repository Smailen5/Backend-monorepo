# Backend Monorepo

Monorepo per progetti backend.

## Struttura

```
packages/
  ├── auth-local/      # Autenticazione locale con Passport.js
  └── ...             # Altri progetti futuri
```

## Pacchetti

- [@backend/auth-local](packages/auth-local/): Sistema di autenticazione con strategie locali e Google OAuth

## Sviluppo

```bash
# Installa le dipendenze
pnpm install

# Avvia un progetto specifico in modalità sviluppo
cd packages/auth-local
pnpm run dev
```

## Versioning

Ogni pacchetto ha il proprio versioning indipendente gestito con standard-version.
Per rilasciare una nuova versione di un pacchetto:

```bash
cd packages/[package-name]
pnpm run release
```
