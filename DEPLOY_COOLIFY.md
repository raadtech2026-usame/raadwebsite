# RAAD Website (`raadsystems.tech`) — Coolify Deployment Guide

## 1. Development (Local)
```bash
npm install
npm run dev
```

## 2. Coolify Setup (Hostinger VPS)
`app.raadsystems.tech` iyo `raadsystems.tech` waa labo resource oo kala madax-bannaan oo wada shaqaynaya:

1. **Code-kan wuxuu ku jiraa GitHub repository-ga:** `https://github.com/raadtech2026-usame/raadwebsite.git`.
2. **Coolify Dashboard -> New Resource -> Application (Git Repository / GHCR):**
   - **Build Pack:** `Dockerfile` (ama `Docker Image` haddii aad isticmaalayso GHCR image-ka `ghcr.io/raadtech2026-usame/raadwebsite:latest`).
   - **Ports Exposes:** `80`.
   - **Domains:** `https://raadsystems.tech,https://www.raadsystems.tech`.
3. **DNS Records (Cloudflare / Registrar):**
   - Ha taabanina record-yada `app`, `api`, `coolify`, iwm.
   - Ku dar `A` record: `@` -> IP-ga Hostinger VPS-ka.
   - Ku dar `CNAME` record: `www` -> `raadsystems.tech` (ama `A` record isla IP-ga).
   - Haddii aad isticmaalayso Cloudflare proxy (Orange Cloud), hubi in SSL/TLS mode uu yahay **Full (strict)**.
4. **Deploy:** Riix **Deploy** gudaha Coolify. Traefik ayaa si toos ah ugu samaynaya Let's Encrypt SSL `raadsystems.tech`.
