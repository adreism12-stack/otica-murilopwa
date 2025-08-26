# Ótica Murilo — App PWA (Android + PC)

Este repositório contém o app da **Ótica Murilo** como **PWA**: instalável no **Android** e no **Computador** (Chrome/Edge).

## 📦 Conteúdo
- `index.html`, `styles.css`, `sw.js`, `manifest.webmanifest`
- Pasta `assets/` com imagens **placeholder** (troque depois mantendo os nomes)
- Script opcional `start-server.ps1` para rodar localmente sem Node

## ▶️ Rodar localmente (2 jeitos)

### A) Com Node (recomendado)
```powershell
# dentro da pasta do projeto
npx.cmd serve . -l 5173
# ou: & "$Env:ProgramFiles\nodejs\npx.cmd" serve . -l 5173
# abrir: http://localhost:5173
```

### B) Sem Node (PowerShell puro)
```powershell
# rodar o servidor simples incluso
powershell -ExecutionPolicy Bypass -File .\start-server.ps1 -Port 5173
# abrir: http://localhost:5173
```

---

## 🚀 Publicar no GitHub Pages (HTTPS)

1. Crie este repositório no GitHub (público) e **envie os arquivos**:
   - Pela interface web: **Add file → Upload files** e arraste o conteúdo desta pasta.
   - OU via Git (Windows PowerShell):
     ```powershell
     git init
     git add .
     git commit -m "publicacao inicial"
     git branch -M main
     git remote add origin https://github.com/SEU_USUARIO/otica-murilo-pwa.git
     git push -u origin main
     ```

2. Ative o Pages: **Settings → Pages → Build and deployment**
   - **Source:** Deploy from a branch
   - **Branch:** `main` | **Folder:** `/ (root)` → **Save`**

3. A URL ficará: `https://SEU_USUARIO.github.io/otica-murilo-pwa/`

No **Android (Chrome)**: abra a URL → menu **⋮** → **Instalar app**.

---

## 🖼️ Trocar as imagens depois
Substitua os arquivos em `assets/` mantendo os nomes:
`logo.png`, `banner.jpg`, `oculos1.jpg`, `oculos2.jpg`, `oculos3.jpg`, `icon-192.png`, `icon-512.png`.

---

## 🛠️ Editar WhatsApp, endereço e horários
Abra `index.html` e altere:
- Link do WhatsApp: `https://wa.me/5592993309173`
- Bloco **Endereço & Horários**

---

## ✅ Checklist
- [ ] Subi os arquivos para o GitHub
- [ ] Ativei o GitHub Pages (branch `main`, pasta `/ (root)`)
- [ ] Acessei a URL pública e instalei o app no Android

Boa publicação! 🎉
