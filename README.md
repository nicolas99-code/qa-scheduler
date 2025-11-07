# 📱 QA Scheduler - Application de Gestion des Quarts QA/QC

Application Progressive Web App (PWA) pour la gestion des plannings des opérateurs de l'atelier Contrôle Qualité.

## 🚀 Fonctionnalités

### Pour les Opérateurs
- 📅 Visualisation du calendrier des quarts (Lundi-Dimanche)
- 🚫 Déclaration d'absences (avec validation admin)
- 👤 Gestion du profil
- 🔔 Notifications temps réel

### Pour les Administrateurs
- ⚡ Génération automatique des plannings
- 👥 Gestion des opérateurs
- ✅ Validation des absences
- 📊 Statistiques

### Types de Quarts
- **Lundi-Vendredi** :
  - 🌅 Matin (6h-14h)
  - 🌇 Après-midi (14h-22h)
  - 🌙 Nuit (22h-6h)
- **Week-end** :
  - 🔧 Permanence

---

## 📋 Prérequis

- Node.js 18+ et npm
- Un compte Supabase (gratuit)
- Un navigateur moderne

---

## 🔧 Installation et Configuration

### Étape 1 : Installer les dépendances

```bash
cd qa-scheduler
npm install
```

### Étape 2 : Créer un projet Supabase

1. Va sur [supabase.com](https://supabase.com)
2. Clique sur "Start your project" (gratuit)
3. Crée un nouveau projet :
   - Nom : `qa-scheduler`
   - Mot de passe de base de données : choisis un mot de passe fort
   - Région : choisis la plus proche (ex: Singapore pour l'Afrique)

### Étape 3 : Configurer la base de données

1. Dans ton projet Supabase, va dans **SQL Editor**
2. Copie tout le contenu du fichier `supabase-schema.sql`
3. Colle-le dans l'éditeur SQL et clique sur **Run**
4. ✅ Ta base de données est créée !

### Étape 4 : Récupérer les clés API

1. Dans Supabase, va dans **Settings** > **API**
2. Copie ces deux valeurs :
   - **Project URL** (ex: https://xyzabc.supabase.co)
   - **anon public** key (commence par eyJhbG...)

### Étape 5 : Configurer les variables d'environnement

1. Copie le fichier d'exemple :
```bash
cp .env.example .env
```

2. Ouvre `.env` et remplace par tes vraies valeurs :
```env
VITE_SUPABASE_URL=https://ton-projet.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Étape 6 : Créer un compte administrateur

1. Lance l'application (voir section suivante)
2. Inscris-toi avec un email (ex: admin@test.com)
3. Va dans Supabase > **Table Editor** > **profiles**
4. Trouve ton utilisateur et change `role` de `operator` à `admin`
5. Recharge l'application

---

## 💻 Test sur Laptop (PC/Mac)

### Lancer en mode développement

```bash
npm run dev
```

L'application sera accessible sur : **http://localhost:3000**

### Test de l'installation PWA sur PC

1. Ouvre Chrome/Edge
2. Va sur http://localhost:3000
3. Clique sur l'icône d'installation dans la barre d'adresse (à droite)
4. L'app s'installe comme une application de bureau !

---

## 📱 Test sur Mobile (Téléphone/Tablette)

### Méthode 1 : Réseau Local (Même WiFi)

#### Sur ton laptop :

1. Lance l'application :
```bash
npm run dev
```

2. Note l'adresse réseau affichée dans le terminal, par exemple :
```
  ➜  Local:   http://localhost:3000/
  ➜  Network: http://192.168.1.45:3000/
```

3. **Utilise l'adresse "Network"** (192.168.1.x)

#### Sur ton téléphone :

1. Connecte-toi au **même WiFi** que ton laptop
2. Ouvre le navigateur (Safari sur iPhone, Chrome sur Android)
3. Tape l'adresse Network : `http://192.168.1.45:3000`
4. L'application s'ouvre !

### Installer la PWA sur téléphone

#### Sur iPhone/iPad :
1. Ouvre dans **Safari** (pas Chrome !)
2. Clique sur le bouton **Partager** (carré avec flèche)
3. Sélectionne **"Sur l'écran d'accueil"**
4. ✅ L'app apparaît comme une vraie application !

#### Sur Android :
1. Ouvre dans **Chrome**
2. Clique sur le menu (⋮) en haut à droite
3. Sélectionne **"Installer l'application"** ou **"Ajouter à l'écran d'accueil"**
4. ✅ L'app est installée !

### Méthode 2 : Tunnel avec ngrok (Depuis n'importe où)

Si tu n'es pas sur le même WiFi, utilise **ngrok** :

1. Télécharge ngrok : https://ngrok.com/download
2. Lance l'app en local : `npm run dev`
3. Dans un autre terminal :
```bash
ngrok http 3000
```
4. Ngrok va te donner une URL publique : `https://abc123.ngrok-free.app`
5. Utilise cette URL sur n'importe quel téléphone dans le monde !

---

## 🌐 Déploiement en Production (GRATUIT)

### Sur Vercel (Recommandé)

1. Crée un compte sur [vercel.com](https://vercel.com) (gratuit)
2. Installe Vercel CLI :
```bash
npm install -g vercel
```

3. Déploie :
```bash
vercel
```

4. Suis les instructions
5. Ajoute tes variables d'environnement dans Vercel :
   - Va dans Settings > Environment Variables
   - Ajoute `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY`

6. ✅ Ton app sera accessible sur `https://qa-scheduler.vercel.app`

### Sur Netlify (Alternative)

1. Crée un compte sur [netlify.com](https://netlify.com)
2. Installe Netlify CLI :
```bash
npm install -g netlify-cli
```

3. Build et déploie :
```bash
npm run build
netlify deploy --prod
```

---

## 📖 Utilisation

### Comptes de test

**Administrateur :**
- Email : admin@test.com
- Mot de passe : test123

**Opérateur :**
- Crée ton compte via l'inscription

### Workflow

1. **Admin crée les opérateurs** (ou ils s'inscrivent)
2. **Opérateurs déclarent leurs absences**
3. **Admin valide les absences**
4. **Admin génère le planning automatique**
5. **Tous voient le planning en temps réel** 🔄

---

## 🔍 Dépannage

### L'app ne se connecte pas à Supabase
- Vérifie que les variables d'environnement sont correctes
- Redémarre le serveur : `Ctrl+C` puis `npm run dev`
- Vérifie que le fichier `.env` est à la racine du projet

### Erreur "Network" sur mobile
- Assure-toi d'être sur le **même WiFi**
- Désactive temporairement le pare-feu de ton laptop
- Sur Windows : `Paramètres > Réseau > Pare-feu` → Autoriser l'app

### Le planning ne se met pas à jour
- Ouvre la console du navigateur (F12)
- Vérifie les erreurs
- Recharge la page (F5)

### Problème d'installation PWA
- Sur iPhone : **utilise Safari** (pas Chrome)
- Sur Android : utilise Chrome
- Vérifie que tu utilises HTTPS ou localhost

---

## 🏗️ Structure du Projet

```
qa-scheduler/
├── public/              # Fichiers statiques
├── src/
│   ├── components/      # Composants réutilisables
│   │   └── BottomNav.jsx
│   ├── contexts/        # Context API (Auth)
│   │   └── AuthContext.jsx
│   ├── lib/            # Utilitaires (Supabase)
│   │   └── supabase.js
│   ├── pages/          # Pages de l'application
│   │   ├── AuthPage.jsx
│   │   ├── CalendarPage.jsx
│   │   ├── AbsencePage.jsx
│   │   ├── AdminPage.jsx
│   │   └── ProfilePage.jsx
│   ├── App.jsx         # Router principal
│   ├── main.jsx        # Point d'entrée
│   └── index.css       # Styles globaux
├── supabase-schema.sql # Script de création BDD
├── .env.example        # Template variables d'env
├── package.json        # Dépendances
├── vite.config.js      # Config Vite + PWA
└── README.md          # Ce fichier
```

---

## 🛠️ Technologies Utilisées

- **Frontend** : React 18, Vite
- **Routing** : React Router DOM
- **Styling** : Tailwind CSS
- **Backend** : Supabase (PostgreSQL, Auth, Realtime)
- **PWA** : Vite PWA Plugin
- **Notifications** : React Hot Toast
- **Icons** : Lucide React
- **Date** : date-fns

---

## 📝 Scripts Disponibles

```bash
# Développement
npm run dev

# Build production
npm run build

# Preview du build
npm run preview

# Linter
npm run lint
```

---

## 🔐 Sécurité

- ✅ Row Level Security (RLS) activé sur Supabase
- ✅ JWT pour l'authentification
- ✅ Variables d'environnement pour les clés
- ✅ HTTPS en production

---

## 📞 Support

Pour toute question ou problème :
- Email : ton-email@example.com
- Téléphone : +237 XXX XXX XXX

---

## 📄 Licence

© 2025 Servitel/Augentic PassCam SA - Tous droits réservés

---

## ✅ Checklist de Déploiement

- [ ] Compte Supabase créé
- [ ] Base de données configurée (schema.sql exécuté)
- [ ] Variables d'environnement configurées (.env)
- [ ] Application testée en local
- [ ] Application testée sur mobile (même WiFi)
- [ ] PWA installée et testée
- [ ] Compte admin créé
- [ ] Déployé sur Vercel/Netlify
- [ ] Partagé l'URL avec l'équipe

---

**🎉 Félicitations ! Ton application est prête !**
