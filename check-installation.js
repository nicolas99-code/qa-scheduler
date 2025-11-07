#!/usr/bin/env node

/**
 * Script de vérification pour QA Scheduler
 * Lance ce script avec : node check-installation.js
 */

import { readFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('\n🔍 Vérification de l\'installation QA Scheduler\n');
console.log('='.repeat(50));

let allGood = true;

// 1. Vérifier Node.js version
console.log('\n1️⃣  Vérification Node.js...');
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);
if (majorVersion >= 18) {
  console.log(`   ✅ Node.js ${nodeVersion} (OK)`);
} else {
  console.log(`   ❌ Node.js ${nodeVersion} (Trop ancien, besoin de >= 18)`);
  allGood = false;
}

// 2. Vérifier package.json
console.log('\n2️⃣  Vérification package.json...');
try {
  const pkg = JSON.parse(readFileSync(join(__dirname, 'package.json'), 'utf-8'));
  console.log(`   ✅ package.json trouvé - ${pkg.name} v${pkg.version}`);
} catch (e) {
  console.log('   ❌ package.json introuvable ou invalide');
  allGood = false;
}

// 3. Vérifier node_modules
console.log('\n3️⃣  Vérification des dépendances...');
if (existsSync(join(__dirname, 'node_modules'))) {
  console.log('   ✅ node_modules présent');
} else {
  console.log('   ⚠️  node_modules absent - Lance "npm install"');
  allGood = false;
}

// 4. Vérifier fichiers essentiels
console.log('\n4️⃣  Vérification des fichiers...');
const requiredFiles = [
  'index.html',
  'vite.config.js',
  'tailwind.config.js',
  'src/main.jsx',
  'src/App.jsx',
  'src/index.css',
  'src/lib/supabase.js',
  'supabase-schema.sql'
];

requiredFiles.forEach(file => {
  if (existsSync(join(__dirname, file))) {
    console.log(`   ✅ ${file}`);
  } else {
    console.log(`   ❌ ${file} manquant`);
    allGood = false;
  }
});

// 5. Vérifier .env
console.log('\n5️⃣  Vérification de la configuration...');
if (existsSync(join(__dirname, '.env'))) {
  const envContent = readFileSync(join(__dirname, '.env'), 'utf-8');
  
  if (envContent.includes('VITE_SUPABASE_URL=') && !envContent.includes('your_supabase')) {
    console.log('   ✅ VITE_SUPABASE_URL configurée');
  } else {
    console.log('   ⚠️  VITE_SUPABASE_URL non configurée');
    allGood = false;
  }
  
  if (envContent.includes('VITE_SUPABASE_ANON_KEY=') && !envContent.includes('your_supabase')) {
    console.log('   ✅ VITE_SUPABASE_ANON_KEY configurée');
  } else {
    console.log('   ⚠️  VITE_SUPABASE_ANON_KEY non configurée');
    allGood = false;
  }
} else {
  console.log('   ⚠️  Fichier .env manquant - Copie .env.example vers .env');
  allGood = false;
}

// Résultat final
console.log('\n' + '='.repeat(50));
if (allGood) {
  console.log('\n✅ TOUT EST BON ! Tu peux lancer l\'app avec : npm run dev\n');
} else {
  console.log('\n⚠️  QUELQUES PROBLÈMES DÉTECTÉS');
  console.log('\nÉtapes à suivre :');
  console.log('1. Lance "npm install" si node_modules manque');
  console.log('2. Copie .env.example vers .env : cp .env.example .env');
  console.log('3. Configure tes clés Supabase dans .env');
  console.log('4. Lance "npm run dev"\n');
}

console.log('📚 Consulte GUIDE-DEPLOIEMENT.md pour plus de détails\n');
