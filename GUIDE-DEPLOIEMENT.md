# 🚀 Guide Rapide - Déploiement QA Scheduler

## 📱 ÉTAPE 1 : Configuration Supabase (5 minutes)

### 1.1 Créer le compte
1. Va sur **https://supabase.com**
2. Clique "Start your project" 
3. Connecte-toi avec GitHub ou Email
4. **GRATUIT** - pas de carte bancaire nécessaire !

### 1.2 Créer le projet
1. Clique "New Project"
2. Remplis :
   - **Name** : qa-scheduler
   - **Database Password** : choisis un mot de passe FORT (note-le !)
   - **Region** : Singapore (plus proche de l'Afrique)
3. Clique "Create new project"
4. ⏱️ Attends 2-3 minutes...

### 1.3 Créer la base de données
1. Dans le menu gauche, clique **SQL Editor**
2. Ouvre le fichier `supabase-schema.sql` sur ton ordinateur
3. **Copie TOUT le contenu** du fichier
4. **Colle** dans l'éditeur SQL de Supabase
5. Clique le gros bouton **"Run"** (ou Ctrl+Enter)
6. ✅ Tu devrais voir "Success. No rows returned"

### 1.4 Récupérer les clés
1. Menu gauche : **Settings** (roue dentée)
2. Clique sur **API**
3. **COPIE ces 2 valeurs** (tu en auras besoin !) :
   ```
   Project URL : https://xxxxx.supabase.co
   anon public : eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFz...
   ```

---

## 💻 ÉTAPE 2 : Installation sur ton Laptop (10 minutes)

### 2.1 Vérifier Node.js
Ouvre un terminal et tape :
```bash
node --version
```

Si tu vois un numéro (ex: v18.x.x) → OK ✅
Sinon, télécharge Node.js sur **https://nodejs.org** (version LTS)

### 2.2 Préparer le projet
Dans le terminal :
```bash
cd qa-scheduler
npm install
```

⏱️ Attends que tout s'installe (2-3 minutes)...

### 2.3 Configurer les clés Supabase
1. Copie le fichier d'exemple :
```bash
cp .env.example .env
```

2. Ouvre le fichier `.env` avec un éditeur de texte
3. **Remplace** par tes vraies valeurs de Supabase :
```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

4. **Sauvegarde** le fichier

### 2.4 Lancer l'application
```bash
npm run dev
```

Tu devrais voir :
```
  VITE v5.0.8  ready in 1234 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: http://192.168.1.45:3000/
```

✅ **Ouvre ton navigateur** sur http://localhost:3000

---

## 🎯 ÉTAPE 3 : Créer ton compte Admin (2 minutes)

### 3.1 S'inscrire
1. Sur la page de connexion, clique **"Inscription"**
2. Remplis :
   - Nom complet : Ton Nom
   - Email : ton-email@example.com
   - Mot de passe : minimum 6 caractères
3. Clique "Créer un compte"

### 3.2 Devenir Admin
1. Retourne sur **Supabase**
2. Menu gauche : **Table Editor**
3. Clique sur la table **"profiles"**
4. Trouve ta ligne (ton email)
5. Dans la colonne **"role"**, change `operator` en `admin`
6. Clique sur la coche verte pour sauvegarder ✅

### 3.3 Recharger l'app
1. Retourne sur ton application
2. Recharge la page (F5)
3. 🎉 Tu as maintenant accès à l'onglet **"Admin"** !

---

## 📱 ÉTAPE 4 : Tester sur Téléphone (3 minutes)

### Option A : Même WiFi (Plus Simple)

#### Sur ton Laptop :
1. Assure-toi que l'app tourne (`npm run dev`)
2. **NOTE l'adresse "Network"** du terminal :
   ```
   ➜  Network: http://192.168.1.45:3000/
   ```

#### Sur ton Téléphone :
1. Connecte-toi au **MÊME WiFi** que ton laptop
2. Ouvre le **navigateur** :
   - iPhone → **Safari** (obligatoire pour PWA !)
   - Android → Chrome
3. Tape l'adresse Network : `http://192.168.1.45:3000`
4. 🎊 L'app s'ouvre !

### Installer la PWA sur le Téléphone

#### iPhone/iPad :
1. Dans Safari, clique sur **Partager** (carré avec flèche vers le haut)
2. Scroll et sélectionne **"Sur l'écran d'accueil"**
3. Clique **"Ajouter"**
4. ✅ L'icône apparaît comme une vraie app !

#### Android :
1. Dans Chrome, clique sur le **menu** (3 points verticaux)
2. Sélectionne **"Installer l'application"**
3. Clique **"Installer"**
4. ✅ L'app est installée !

---

## 🌍 ÉTAPE 5 : Déployer en Ligne - GRATUIT (10 minutes)

### Avec Vercel (Recommandé)

#### 5.1 Créer un compte
1. Va sur **https://vercel.com**
2. Clique "Sign Up"
3. Connecte-toi avec **GitHub** (plus simple)

#### 5.2 Installer Vercel CLI
Terminal :
```bash
npm install -g vercel
```

#### 5.3 Se connecter
```bash
vercel login
```
Suis les instructions dans le terminal

#### 5.4 Déployer
```bash
vercel
```

Questions à répondre :
- Set up and deploy ? → **Y**
- Which scope ? → (choisis ton compte)
- Link to existing project ? → **N**
- What's your project's name ? → **qa-scheduler**
- In which directory is your code located ? → **.**
- Want to override the settings ? → **N**

⏱️ Attends 1-2 minutes...

✅ Tu recevras une URL : `https://qa-scheduler-xxxx.vercel.app`

#### 5.5 Ajouter les variables d'environnement
1. Va sur **vercel.com/dashboard**
2. Clique sur ton projet **qa-scheduler**
3. Onglet **Settings** → **Environment Variables**
4. Ajoute :
   - Name : `VITE_SUPABASE_URL`
   - Value : (ton URL Supabase)
   - Clique **Add**
5. Ajoute :
   - Name : `VITE_SUPABASE_ANON_KEY`
   - Value : (ta clé Supabase)
   - Clique **Add**

#### 5.6 Redéployer
Terminal :
```bash
vercel --prod
```

🎉 **TON APPLICATION EST EN LIGNE !**

Partage l'URL avec ton équipe : `https://qa-scheduler-xxxx.vercel.app`

---

## ✅ Checklist Finale

- [ ] Supabase créé et configuré
- [ ] Base de données créée (SQL exécuté)
- [ ] Application lancée en local
- [ ] Compte admin créé
- [ ] Testé sur laptop (http://localhost:3000)
- [ ] Testé sur téléphone (même WiFi)
- [ ] PWA installée sur téléphone
- [ ] Déployé sur Vercel
- [ ] Variables d'environnement ajoutées
- [ ] URL partagée avec l'équipe

---

## 🆘 Problèmes Courants

### "Cannot connect to Supabase"
✅ Vérifie que tu as bien copié/collé les clés dans `.env`
✅ Redémarre le serveur : `Ctrl+C` puis `npm run dev`

### "Network address not working on phone"
✅ Vérifie que tu es sur le même WiFi
✅ Désactive le pare-feu Windows temporairement
✅ Essaie `http://192.168.x.x:3000` (remplace les x)

### "Cannot install PWA on iPhone"
✅ UTILISE SAFARI (pas Chrome !)
✅ Vérifie que tu utilises `http://` ou `https://`

### "Deploy failed on Vercel"
✅ Vérifie que tu as bien fait `npm run build` sans erreur
✅ Vérifie les variables d'environnement dans Vercel

---

## 📞 Besoin d'aide ?

Si tu bloques, contacte-moi avec :
1. Le message d'erreur exact
2. Ce que tu essayais de faire
3. Une capture d'écran si possible

---

**🎊 Bon déploiement !**
