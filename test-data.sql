-- ⚠️ DONNÉES DE TEST - À exécuter APRÈS avoir créé ton compte admin

-- Ce script insère des opérateurs et un planning de test
-- À exécuter dans le SQL Editor de Supabase UNIQUEMENT pour tester

-- ==================================================
-- ATTENTION : Remplace 'ADMIN_USER_ID' par ton vrai ID
-- ==================================================
-- Pour trouver ton ID :
-- 1. Va dans Table Editor > profiles
-- 2. Trouve ta ligne et copie l'ID (colonne 'id')
-- 3. Remplace 'ADMIN_USER_ID' ci-dessous par ce ID

-- Exemple de plannings pour la semaine prochaine
-- Note : Change les dates selon tes besoins

-- Lundi - 11 Novembre 2025
INSERT INTO schedules (date, shift_type, operator_id) VALUES
  ('2025-11-10', 'morning', 'ADMIN_USER_ID'),
  ('2025-11-10', 'afternoon', 'ADMIN_USER_ID'),
  ('2025-11-10', 'night', 'ADMIN_USER_ID');

-- Mardi - 12 Novembre 2025
INSERT INTO schedules (date, shift_type, operator_id) VALUES
  ('2025-11-11', 'morning', 'ADMIN_USER_ID'),
  ('2025-11-11', 'afternoon', 'ADMIN_USER_ID'),
  ('2025-11-11', 'night', 'ADMIN_USER_ID');

-- Mercredi - 13 Novembre 2025
INSERT INTO schedules (date, shift_type, operator_id) VALUES
  ('2025-11-12', 'morning', 'ADMIN_USER_ID'),
  ('2025-11-12', 'afternoon', 'ADMIN_USER_ID'),
  ('2025-11-12', 'night', 'ADMIN_USER_ID');

-- Jeudi - 14 Novembre 2025
INSERT INTO schedules (date, shift_type, operator_id) VALUES
  ('2025-11-13', 'morning', 'ADMIN_USER_ID'),
  ('2025-11-13', 'afternoon', 'ADMIN_USER_ID'),
  ('2025-11-13', 'night', 'ADMIN_USER_ID');

-- Vendredi - 15 Novembre 2025
INSERT INTO schedules (date, shift_type, operator_id) VALUES
  ('2025-11-14', 'morning', 'ADMIN_USER_ID'),
  ('2025-11-14', 'afternoon', 'ADMIN_USER_ID'),
  ('2025-11-14', 'night', 'ADMIN_USER_ID');

-- Samedi - 16 Novembre 2025 (Permanence)
INSERT INTO schedules (date, shift_type, operator_id) VALUES
  ('2025-11-15', 'weekend', 'ADMIN_USER_ID');

-- Dimanche - 17 Novembre 2025 (Permanence)
INSERT INTO schedules (date, shift_type, operator_id) VALUES
  ('2025-11-16', 'weekend', 'ADMIN_USER_ID');

-- Exemple d'absence
INSERT INTO absences (operator_id, date, type, reason, status) VALUES
  ('ADMIN_USER_ID', '2025-11-18', 'day', 'Rendez-vous médical', 'pending');

-- ✅ Après avoir exécuté ce script :
-- 1. Va sur l'application
-- 2. Tu devrais voir un planning complet pour la semaine
-- 3. Tu devrais voir une absence en attente

-- 💡 ASTUCE : Pour générer automatiquement des plannings
-- utilise le bouton "Générer le planning" dans l'onglet Admin
