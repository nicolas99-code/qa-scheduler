# 📸 Guide Visuel - QA Scheduler

Ce document contient des instructions détaillées avec les étapes visuelles pour chaque phase.

---

## 🎯 Vue d'ensemble de l'application

### Écrans principaux

#### 1. Page de Connexion/Inscription
- Formulaire de connexion avec email/password
- Bouton toggle entre Connexion et Inscription
- Design responsive (mobile-first)
- Credentials de test affichés

#### 2. Calendrier (Planning)
- Vue hebdomadaire (Lundi → Dimanche)
- Navigation : semaine précédente / suivante / aujourd'hui
- Cartes par jour avec :
  - Date et jour de la semaine
  - Liste des quarts assignés
  - Badge de type de quart (matin/après-midi/nuit/week-end)
  - Nom de l'opérateur
- Synchronisation temps réel

#### 3. Absences
- Bouton "Déclarer" (pour opérateurs)
- Formulaire de déclaration avec :
  - Sélection de date
  - Type (journée/matin/après-midi)
  - Motif (textarea)
- Liste des absences avec statut :
  - 🟡 En attente
  - 🟢 Approuvée
  - 🔴 Refusée
- Boutons Approuver/Refuser (pour admins)

#### 4. Administration (Admin uniquement)
- Section "Générer un planning" :
  - Sélection de semaine
  - Bouton de génération automatique
  - Règles affichées
- Section "Opérateurs" :
  - Liste avec avatars
  - Bouton supprimer
  - Compteur
- Statistiques en cartes

#### 5. Profil
- Avatar avec initiale
- Informations :
  - Nom complet
  - Email
  - Rôle
- Informations app (version, type)
- Guide d'installation PWA
- Bouton déconnexion

### Navigation mobile
Barre en bas avec 3-4 onglets selon le rôle :
- **Opérateur** : Planning | Absences | Profil
- **Admin** : Planning | Absences | Admin | Profil

---

## 🖥️ Test sur Laptop - Instructions détaillées

### Étape 1 : Ouvrir le terminal

**Sur Windows :**
1. Appuie sur `Win + R`
2. Tape `cmd` ou `powershell`
3. Appuie sur Entrée

**Sur Mac :**
1. Appuie sur `Cmd + Espace`
2. Tape `terminal`
3. Appuie sur Entrée

**Sur Linux :**
1. Appuie sur `Ctrl + Alt + T`

### Étape 2 : Naviguer vers le dossier
```bash
cd /chemin/vers/qa-scheduler
```

Exemple Windows :
```bash
cd C:\Users\TonNom\Documents\qa-scheduler
```

Exemple Mac/Linux :
```bash
cd ~/Documents/qa-scheduler
```

### Étape 3 : Vérifier l'installation
```bash
node check-installation.js
```

Tu devrais voir :
```
🔍 Vérification de l'installation QA Scheduler
==================================================

1️⃣  Vérification Node.js...
   ✅ Node.js v18.17.0 (OK)

2️⃣  Vérification package.json...
   ✅ package.json trouvé - qa-scheduler v1.0.0

[...]

✅ TOUT EST BON ! Tu peux lancer l'app avec : npm run dev
```

### Étape 4 : Lancer l'application
```bash
npm run dev
```

Tu verras :
```
  VITE v5.0.8  ready in 543 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: http://192.168.1.45:3000/
  ➜  press h + enter to show help
```

### Étape 5 : Ouvrir dans le navigateur
1. Ouvre Chrome, Edge, ou Firefox
2. Tape dans la barre d'adresse : `http://localhost:3000`
3. L'application s'ouvre !

---

## 📱 Test sur Mobile - Instructions détaillées

### Méthode 1 : Même réseau WiFi (RECOMMANDÉ)

#### Prérequis
- Laptop et téléphone sur le **même WiFi**
- Application qui tourne sur le laptop (`npm run dev`)

#### Sur iPhone/iPad

**Étape 1 : Trouver l'adresse Network**
Sur ton laptop, regarde le terminal :
```
  ➜  Network: http://192.168.1.45:3000/
```
Note cette adresse complète

**Étape 2 : Ouvrir dans Safari**
⚠️ **IMPORTANT : Utilise SAFARI, pas Chrome !**
1. Ouvre Safari
2. Tape l'adresse Network : `http://192.168.1.45:3000`
3. Appuie sur "Aller"

**Étape 3 : Installer la PWA**
1. Appuie sur le bouton **Partager** (carré avec flèche vers le haut) en bas
2. Scroll vers le bas
3. Appuie sur **"Sur l'écran d'accueil"**
4. Modifie le nom si tu veux (ex: "QA Schedule")
5. Appuie sur **"Ajouter"**
6. ✅ L'icône apparaît sur ton écran d'accueil !

**Étape 4 : Lancer l'app**
1. Retourne sur l'écran d'accueil
2. Appuie sur l'icône "QA Schedule"
3. L'app s'ouvre en plein écran comme une vraie app native !

#### Sur Android

**Étape 1 : Trouver l'adresse Network**
Sur ton laptop, regarde le terminal :
```
  ➜  Network: http://192.168.1.45:3000/
```

**Étape 2 : Ouvrir dans Chrome**
1. Ouvre Chrome
2. Tape l'adresse Network : `http://192.168.1.45:3000`
3. Appuie sur "Aller"

**Étape 3 : Installer la PWA**

**Option A : Popup automatique**
1. Tu verras un popup en bas : "Ajouter QA Scheduler à l'écran d'accueil"
2. Appuie sur **"Ajouter"**
3. Confirme en appuyant sur **"Ajouter"** à nouveau

**Option B : Menu manuel**
1. Appuie sur le menu (⋮) en haut à droite
2. Appuie sur **"Installer l'application"** ou **"Ajouter à l'écran d'accueil"**
3. Appuie sur **"Installer"**

**Étape 4 : Lancer l'app**
1. Retourne sur l'écran d'accueil
2. Appuie sur l'icône "QA Scheduler"
3. L'app s'ouvre en plein écran !

### Méthode 2 : Avec ngrok (n'importe où dans le monde)

Si tu n'es pas sur le même WiFi, utilise ngrok.

**Étape 1 : Télécharger ngrok**
1. Va sur https://ngrok.com/download
2. Télécharge pour ton système (Windows/Mac/Linux)
3. Décompresse le fichier

**Étape 2 : Créer un compte (gratuit)**
1. Va sur https://dashboard.ngrok.com/signup
2. Crée un compte gratuit
3. Copie ton token d'authentification

**Étape 3 : Configurer ngrok**
Dans le terminal (dans le dossier où tu as décompressé ngrok) :
```bash
./ngrok authtoken TON_TOKEN_ICI
```

**Étape 4 : Lancer ngrok**

Sur ton laptop, assure-toi que l'app tourne :
```bash
npm run dev
```

Dans un AUTRE terminal, lance ngrok :
```bash
ngrok http 3000
```

Tu verras :
```
Session Status                online
Account                       ton-email (Plan: Free)
Forwarding                    https://abc123.ngrok-free.app -> http://localhost:3000
```

**Étape 5 : Utiliser l'URL**
1. Copie l'URL https (exemple : `https://abc123.ngrok-free.app`)
2. Envoie cette URL à n'importe qui
3. Ils peuvent ouvrir l'app depuis leur téléphone, même à l'autre bout du monde !

⚠️ **Note** : Avec le plan gratuit, l'URL change à chaque fois que tu relances ngrok.

---

## 🌐 Déploiement Production - Étapes détaillées

### Avec Vercel (10 minutes)

#### Étape 1 : Créer un compte Vercel
1. Va sur https://vercel.com
2. Clique "Sign Up"
3. Choisis "Continue with GitHub" (recommandé)
4. Autorise Vercel à accéder à GitHub

#### Étape 2 : Préparer le projet pour GitHub
Dans le terminal :
```bash
cd qa-scheduler
git init
git add .
git commit -m "Initial commit - QA Scheduler"
```

#### Étape 3 : Créer un repo GitHub
1. Va sur https://github.com/new
2. Nom du repository : `qa-scheduler`
3. Description : "Application de gestion des quarts QA/QC"
4. Choisis **Private** (si tu veux que ce soit privé)
5. Clique "Create repository"

#### Étape 4 : Pousser le code
GitHub va te donner des commandes. Exécute-les :
```bash
git remote add origin https://github.com/TON-USERNAME/qa-scheduler.git
git branch -M main
git push -u origin main
```

#### Étape 5 : Déployer sur Vercel
1. Va sur https://vercel.com/dashboard
2. Clique "Add New..." → "Project"
3. Clique "Import" à côté de ton repo `qa-scheduler`
4. Configure :
   - **Framework Preset** : Vite
   - **Root Directory** : ./
   - **Build Command** : `npm run build`
   - **Output Directory** : `dist`
5. Clique sur "Environment Variables"
6. Ajoute :
   ```
   VITE_SUPABASE_URL = https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY = eyJhbGciOi...
   ```
7. Clique "Deploy"

⏱️ Attends 2-3 minutes...

#### Étape 6 : Vérifier le déploiement
1. Une fois terminé, clique sur "Visit"
2. Ton app est en ligne ! 🎉
3. L'URL ressemble à : `https://qa-scheduler-xxx.vercel.app`

#### Étape 7 : Configurer un domaine (optionnel)
1. Dans Vercel, va dans "Settings" → "Domains"
2. Ajoute ton domaine personnalisé (si tu en as un)
3. Suis les instructions pour configurer le DNS

---

## 🔧 Résolution de Problèmes Visuels

### Problème 1 : "Cannot GET /"

**Symptôme :** Page blanche avec "Cannot GET /"

**Solution :**
```bash
# Arrête le serveur (Ctrl+C)
# Nettoie et relance
rm -rf node_modules
npm install
npm run dev
```

### Problème 2 : "Network address not accessible"

**Symptôme :** Le téléphone ne peut pas accéder à `http://192.168.x.x:3000`

**Solutions :**

1. **Vérifier le WiFi**
   - Laptop et téléphone sur le MÊME réseau WiFi
   - Pas de "WiFi Invité"

2. **Vérifier le pare-feu (Windows)**
   - Paramètres → Mise à jour et sécurité → Sécurité Windows
   - Pare-feu et protection réseau
   - Réseaux privés : Activé
   - Ou temporairement : Désactiver le pare-feu

3. **Vérifier l'adresse**
   - Utilise l'adresse "Network" exacte du terminal
   - Format : `http://192.168.1.45:3000` (avec http://)

### Problème 3 : "Failed to fetch" sur mobile

**Symptôme :** Erreur "Failed to fetch" dans l'app

**Solutions :**

1. **Vérifier les variables d'environnement**
   ```bash
   # Vérifie que .env existe
   cat .env
   
   # Doit contenir :
   VITE_SUPABASE_URL=https://...
   VITE_SUPABASE_ANON_KEY=eyJ...
   ```

2. **Redémarrer le serveur**
   ```bash
   # Ctrl+C pour arrêter
   npm run dev
   ```

### Problème 4 : La PWA ne s'installe pas sur iPhone

**Symptôme :** Pas d'option "Sur l'écran d'accueil"

**Solutions :**

1. **Utiliser Safari**
   - N'utilise PAS Chrome
   - Safari uniquement pour PWA sur iOS

2. **Vérifier l'URL**
   - Utilise `http://` ou `https://`
   - Pas de `file://`

3. **Vider le cache**
   - Safari → Préférences → Avancé → Données de sites web → Tout supprimer
   - Recharge la page

### Problème 5 : "Error: listen EADDRINUSE"

**Symptôme :** Le port 3000 est déjà utilisé

**Solution :**

```bash
# Tuer le processus sur le port 3000
# Windows :
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux :
lsof -ti:3000 | xargs kill -9

# Ou change le port dans vite.config.js :
server: {
  port: 3001  // Au lieu de 3000
}
```

---

## 📊 Utilisation de l'application

### Workflow complet

#### Jour 1 : Configuration initiale (Admin)
1. Admin crée son compte
2. Admin devient admin dans Supabase
3. Les opérateurs créent leurs comptes (s'inscrivent)

#### Chaque semaine : Planification

**Lundi matin :**
1. Opérateurs déclarent leurs absences pour la semaine suivante
2. Admin consulte les absences

**Lundi après-midi :**
3. Admin valide/refuse les absences
4. Admin génère le planning pour la semaine suivante
   - Va dans l'onglet "Admin"
   - Sélectionne la semaine
   - Clique "Générer le planning automatiquement"

**Résultat :**
5. Tous les opérateurs voient le nouveau planning en temps réel
6. Notifications (si configurées)

#### Usage quotidien

**Pour les Opérateurs :**
- Consulter son planning du jour
- Déclarer une absence
- Vérifier le statut des absences

**Pour les Admins :**
- Valider les absences
- Régénérer le planning si besoin
- Gérer les opérateurs

---

## ✨ Fonctionnalités avancées

### Synchronisation temps réel

L'app utilise Supabase Realtime. Quand quelqu'un fait un changement :
- **Nouveau planning** → Tous voient immédiatement
- **Absence approuvée** → L'opérateur voit instantanément
- **Opérateur ajouté** → Apparaît pour tous

### Mode hors ligne (PWA)

Grâce au Service Worker :
- **Cache les pages** visitées
- **Fonctionne sans internet** pour consulter
- **Synchronise** les changements quand internet revient

### Installation PWA

Une fois installée, l'app :
- ✅ A sa propre icône
- ✅ S'ouvre en plein écran
- ✅ N'affiche pas la barre du navigateur
- ✅ Peut recevoir des notifications (si configuré)
- ✅ Fonctionne comme une vraie app native

---

**🎊 Tu es maintenant prêt à utiliser QA Scheduler !**
