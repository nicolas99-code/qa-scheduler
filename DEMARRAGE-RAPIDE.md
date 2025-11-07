# ⚡ DÉMARRAGE RAPIDE - 5 MINUTES

## 🎯 Ce qui a été créé

✅ Application PWA complète et fonctionnelle
✅ Frontend React avec Tailwind CSS
✅ Backend Supabase (PostgreSQL + Auth + Realtime)
✅ 5 pages fonctionnelles
✅ Génération automatique de planning
✅ Synchronisation temps réel
✅ Design responsive mobile-first

---

## 🚀 Démarrage EXPRESS

### 1️⃣ Supabase (3 min)
```
1. Va sur supabase.com → Sign Up
2. Crée un projet : "qa-scheduler"
3. SQL Editor → Copie/colle supabase-schema.sql → Run
4. Settings > API → Copie URL + anon key
```

### 2️⃣ Configuration (1 min)
```bash
cd qa-scheduler
npm install
cp .env.example .env
# Édite .env avec tes clés Supabase
```

### 3️⃣ Lancement (1 min)
```bash
npm run dev
# Ouvre http://localhost:3000
```

---

## 📱 Test sur ton téléphone

```
Sur laptop : npm run dev
Note l'adresse Network : http://192.168.x.x:3000

Sur téléphone :
- Même WiFi
- Ouvre Safari (iPhone) ou Chrome (Android)
- Tape l'adresse Network
- Installe la PWA
```

---

## 🌍 Mise en ligne GRATUITE

```bash
# Avec Vercel
npm install -g vercel
vercel login
vercel

# Ajoute les variables d'environnement dans Vercel
vercel --prod
```

---

## 📚 Documentation complète

- **GUIDE-DEPLOIEMENT.md** → Guide détaillé pas à pas
- **GUIDE-VISUEL.md** → Instructions avec captures d'écran
- **README.md** → Documentation technique complète
- **supabase-schema.sql** → Script de création BDD
- **test-data.sql** → Données de test (optionnel)

---

## ✅ Checklist Ultra-Rapide

- [ ] Supabase créé
- [ ] SQL exécuté
- [ ] npm install fait
- [ ] .env configuré
- [ ] npm run dev lancé
- [ ] Compte créé
- [ ] Devenu admin (dans Supabase)
- [ ] Testé sur laptop
- [ ] Testé sur mobile
- [ ] PWA installée

---

## 🆘 Problème ?

```bash
# Vérifier l'installation
npm run check

# Tout réinstaller
rm -rf node_modules
npm install
npm run dev
```

**Erreur de connexion Supabase ?**
→ Vérifie .env et redémarre : Ctrl+C puis npm run dev

**Mobile ne se connecte pas ?**
→ Même WiFi + utilise l'adresse "Network" du terminal

---

## 🎨 Structure de l'app

```
LOGIN → CALENDAR → ABSENCES → ADMIN → PROFILE
         ↓           ↓          ↓        ↓
    Voir planning  Déclarer  Générer   Voir info
    en temps réel  absence   planning  + logout
```

**Navigation** : Barre en bas (mobile-first)

---

## 🔐 Premiers pas

1. Crée un compte sur l'app
2. Va dans Supabase → profiles → Change role en 'admin'
3. Recharge l'app
4. Tu as maintenant l'onglet "Admin" !

---

## 🚦 Commandes rapides

```bash
npm run dev      # Lance en développement
npm run build    # Build pour production
npm run preview  # Teste le build
npm run check    # Vérifie l'installation
npm run deploy   # Déploie sur Vercel
```

---

## 💡 Fonctionnalités clés

✨ **Génération auto** : Admin génère 1 semaine en 1 clic
✨ **Temps réel** : Tous voient les changements instantanément
✨ **PWA** : Installe comme une vraie app
✨ **Hors ligne** : Fonctionne sans internet
✨ **Responsive** : S'adapte à tous les écrans
✨ **Gratuit** : Hébergement Vercel + Supabase free tier

---

## 🎯 Cas d'usage

**Lundi :** Opérateurs déclarent absences → Admin valide → Admin génère planning semaine suivante

**Usage quotidien :** Opérateurs consultent leur quart du jour

**En temps réel :** Tout le monde voit les mises à jour instantanément

---

## 📞 En cas de blocage

1. Vérifie GUIDE-DEPLOIEMENT.md (section Problèmes Courants)
2. Vérifie que toutes les étapes sont faites dans l'ordre
3. Redémarre tout : Ctrl+C puis npm run dev
4. Vide le cache du navigateur (Ctrl+Shift+R)

---

**🎊 C'EST TOUT ! L'app est prête à l'emploi !**

**Temps total estimé : 5-10 minutes**

**Prochaine étape : Lance npm run dev et teste !** 🚀
