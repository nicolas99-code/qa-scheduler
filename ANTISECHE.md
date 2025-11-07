# 📝 ANTISÈCHE - Commandes Rapides

## 🚀 Installation & Démarrage

```bash
# Installer les dépendances
npm install

# Vérifier l'installation
npm run check

# Démarrer en développement
npm run dev

# Build pour production
npm run build

# Prévisualiser le build
npm run preview
```

---

## 🔧 Configuration Initiale

```bash
# Copier le fichier d'environnement
cp .env.example .env

# Éditer .env (Windows)
notepad .env

# Éditer .env (Mac/Linux)
nano .env
# ou
code .env  # Si VS Code installé
```

### Contenu de .env
```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 🗄️ Supabase - Commandes SQL

### Créer la base de données
```sql
-- Copie tout le contenu de supabase-schema.sql
-- Colle dans SQL Editor de Supabase
-- Clique "Run" (ou Ctrl+Enter)
```

### Promouvoir un utilisateur en admin
```sql
-- Après avoir créé un compte dans l'app
UPDATE profiles 
SET role = 'admin' 
WHERE email = 'ton-email@example.com';
```

### Voir tous les profils
```sql
SELECT * FROM profiles;
```

### Voir tous les plannings
```sql
SELECT 
  s.*,
  p.full_name 
FROM schedules s
JOIN profiles p ON s.operator_id = p.id
ORDER BY s.date DESC;
```

### Supprimer tous les plannings
```sql
DELETE FROM schedules;
```

### Voir toutes les absences
```sql
SELECT 
  a.*,
  p.full_name 
FROM absences a
JOIN profiles p ON a.operator_id = p.id
ORDER BY a.date DESC;
```

---

## 📱 Test sur Mobile

### Trouver l'adresse Network

```bash
# Lance l'app
npm run dev

# Dans le terminal, tu verras :
#   ➜  Network: http://192.168.1.45:3000/
# Copie cette adresse
```

### Sur iPhone (Safari UNIQUEMENT)
```
1. Ouvre Safari
2. Tape : http://192.168.1.45:3000
3. Partager (⬆️) → Sur l'écran d'accueil
4. Ajouter
```

### Sur Android (Chrome)
```
1. Ouvre Chrome
2. Tape : http://192.168.1.45:3000
3. Menu (⋮) → Installer l'application
4. Installer
```

---

## 🌐 Déploiement Vercel

### Installation CLI
```bash
npm install -g vercel
```

### Première fois
```bash
# Connexion
vercel login

# Déploiement test
vercel

# Déploiement production
vercel --prod
```

### Mises à jour ultérieures
```bash
# Après avoir fait des modifications
git add .
git commit -m "Description des changements"
git push

# Redéployer
vercel --prod
```

### Variables d'environnement (via Dashboard)
```
1. Va sur vercel.com/dashboard
2. Clique sur ton projet
3. Settings → Environment Variables
4. Ajoute :
   - VITE_SUPABASE_URL
   - VITE_SUPABASE_ANON_KEY
5. Redéploie : vercel --prod
```

---

## 🐛 Dépannage

### Réinstaller tout
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Nettoyer le cache
```bash
# Vite cache
rm -rf node_modules/.vite

# Build
rm -rf dist

# Tout nettoyer
npm run build
```

### Port 3000 occupé

**Windows :**
```cmd
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Mac/Linux :**
```bash
lsof -ti:3000 | xargs kill -9
```

**Ou changer le port dans vite.config.js :**
```js
server: {
  port: 3001  // Au lieu de 3000
}
```

### Erreur Supabase
```bash
# Vérifie .env
cat .env

# Doit contenir les vraies valeurs, pas "your_supabase..."

# Redémarre le serveur
# Ctrl+C puis
npm run dev
```

### Build échoue
```bash
# Vérifie les erreurs
npm run build

# Si erreurs TypeScript/ESLint
npm run lint

# Fix automatique
npx eslint src --fix
```

---

## 🔄 Git

### Premier commit
```bash
git init
git add .
git commit -m "Initial commit - QA Scheduler"
```

### Pousser sur GitHub
```bash
# Crée un repo sur github.com/new
# Puis :
git remote add origin https://github.com/TON-USERNAME/qa-scheduler.git
git branch -M main
git push -u origin main
```

### Workflow quotidien
```bash
# Voir les changements
git status

# Ajouter tout
git add .

# Commit
git commit -m "Description du changement"

# Pousser
git push
```

---

## 📦 Ngrok (test depuis n'importe où)

### Installation
```bash
# Télécharge sur ngrok.com/download
# Décompresse
# Puis :
./ngrok authtoken TON_TOKEN
```

### Utilisation
```bash
# Lance l'app en local
npm run dev

# Dans un autre terminal
ngrok http 3000

# Utilise l'URL fournie : https://abc123.ngrok-free.app
```

---

## 🧪 Tests & Vérifications

### Vérifier Node.js
```bash
node --version
# Doit être >= 18.0.0

npm --version
# N'importe quelle version récente
```

### Vérifier les fichiers
```bash
# Windows
dir

# Mac/Linux
ls -la
```

### Vérifier la structure
```bash
# Doit contenir :
# - package.json
# - vite.config.js
# - src/
# - .env.example
```

### Tester le build
```bash
npm run build
npm run preview
# Ouvre http://localhost:4173
```

---

## 📊 Statistiques du Projet

```bash
# Nombre de lignes de code
find src -name "*.jsx" -o -name "*.js" | xargs wc -l

# Taille du projet
du -sh .

# Taille des dépendances
du -sh node_modules

# Taille du build
du -sh dist
```

---

## 🔐 Sécurité

### Vérifier .gitignore
```bash
cat .gitignore
# Doit contenir :
# .env
# .env.local
# node_modules
```

### Ne JAMAIS commiter
```
❌ .env (contient les clés secrètes)
❌ node_modules (trop gros)
❌ dist (généré automatiquement)
```

### Toujours commiter
```
✅ .env.example (template sans clés)
✅ package.json
✅ package-lock.json
✅ src/
```

---

## 🎨 Personnalisation

### Changer les couleurs (tailwind.config.js)
```js
theme: {
  extend: {
    colors: {
      primary: {
        500: '#3b82f6',  // Bleu par défaut
        // Change en #10b981 pour vert
      }
    }
  }
}
```

### Changer le titre (index.html)
```html
<title>QA Scheduler - Gestion des quarts</title>
<!-- Change en : -->
<title>Mon App - Titre personnalisé</title>
```

### Changer le logo PWA (vite.config.js)
```js
manifest: {
  name: 'QA Scheduler',
  short_name: 'QA Schedule',
  // Personnalise ces valeurs
}
```

---

## 🚀 Raccourcis VS Code

```
Ctrl+Shift+P  → Palette de commandes
Ctrl+`        → Terminal intégré
Ctrl+B        → Toggle sidebar
F5            → Démarrer débogage
Ctrl+Shift+F  → Recherche dans tous les fichiers
Ctrl+P        → Recherche rapide de fichiers
```

---

## 📚 Liens Utiles

```
Supabase Dashboard : https://app.supabase.com
Vercel Dashboard    : https://vercel.com/dashboard
Ngrok Dashboard     : https://dashboard.ngrok.com

Documentation :
React     : https://react.dev
Vite      : https://vitejs.dev
Tailwind  : https://tailwindcss.com
Supabase  : https://supabase.com/docs
```

---

## 💡 Tips & Astuces

### Développement rapide
```bash
# Auto-reload en sauvegardant (déjà activé par défaut)
# Hot Module Replacement (HMR) instantané
```

### Prévisualiser sur mobile en développement
```
Use : http://192.168.x.x:3000 (adresse Network)
NOT : http://localhost:3000 (ne marchera pas sur mobile)
```

### Débogage Supabase
```js
// Dans src/lib/supabase.js, ajoute :
console.log('Supabase URL:', import.meta.env.VITE_SUPABASE_URL)
// Vérifie dans la console du navigateur
```

### Performance
```bash
# Analyser le build
npm run build
# Regarde dist/ pour voir la taille des fichiers
```

---

## ⚡ Commandes en un coup d'œil

```bash
# Développement
npm install              # Installer
npm run dev             # Lancer
npm run check           # Vérifier

# Build & Preview
npm run build           # Builder
npm run preview         # Tester le build

# Déploiement
vercel                  # Test
vercel --prod           # Production

# Dépannage
rm -rf node_modules     # Nettoyer
npm install             # Réinstaller
```

---

**🎯 Avec cette antisèche, tu as tout sous la main !**
