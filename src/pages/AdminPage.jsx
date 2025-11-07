import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import { format, startOfWeek, addDays, addWeeks, parseISO } from 'date-fns'
import { fr } from 'date-fns/locale'
import { Settings, Users, Wand2, AlertCircle, Trash2, UserPlus } from 'lucide-react'
import toast from 'react-hot-toast'

export default function AdminPage() {
  const { profile } = useAuth()
  const [operators, setOperators] = useState([])
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [weekToGenerate, setWeekToGenerate] = useState(format(addWeeks(new Date(), 1), 'yyyy-MM-dd'))

  useEffect(() => {
    if (profile?.role !== 'admin') {
      return
    }
    loadOperators()
  }, [profile])

  const loadOperators = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('role', 'operator')
        .order('full_name')

      if (error) throw error
      setOperators(data || [])
    } catch (error) {
      console.error('Erreur chargement opérateurs:', error)
      toast.error('Erreur de chargement')
    } finally {
      setLoading(false)
    }
  }

  const generateSchedule = async () => {
    if (operators.length === 0) {
      toast.error('Aucun opérateur disponible')
      return
    }

    setGenerating(true)

    try {
      const weekStart = startOfWeek(parseISO(weekToGenerate), { weekStartsOn: 1 })
      
      // Vérifier les absences
      const { data: absences } = await supabase
        .from('absences')
        .select('*')
        .eq('status', 'approved')
        .gte('date', format(weekStart, 'yyyy-MM-dd'))
        .lte('date', format(addDays(weekStart, 6), 'yyyy-MM-dd'))

      const absenceMap = {}
      absences?.forEach(abs => {
        if (!absenceMap[abs.operator_id]) {
          absenceMap[abs.operator_id] = []
        }
        absenceMap[abs.operator_id].push({
          date: abs.date,
          type: abs.type
        })
      })

      // Supprimer les plannings existants pour cette semaine
      await supabase
        .from('schedules')
        .delete()
        .gte('date', format(weekStart, 'yyyy-MM-dd'))
        .lte('date', format(addDays(weekStart, 6), 'yyyy-MM-dd'))

      const schedules = []
      
      // Générer les plannings pour la semaine (Lundi à Vendredi)
      for (let day = 0; day < 5; day++) {
        const currentDate = addDays(weekStart, day)
        const dateStr = format(currentDate, 'yyyy-MM-dd')
        
        // Matin (6h-14h)
        const morningOperator = operators[day % operators.length]
        const hasAbsenceMorning = absenceMap[morningOperator.id]?.some(
          abs => abs.date === dateStr && (abs.type === 'day' || abs.type === 'morning')
        )
        
        if (!hasAbsenceMorning) {
          schedules.push({
            date: dateStr,
            shift_type: 'morning',
            operator_id: morningOperator.id
          })
        }

        // Après-midi (14h-22h)
        const afternoonOperator = operators[(day + 1) % operators.length]
        const hasAbsenceAfternoon = absenceMap[afternoonOperator.id]?.some(
          abs => abs.date === dateStr && (abs.type === 'day' || abs.type === 'afternoon')
        )
        
        if (!hasAbsenceAfternoon) {
          schedules.push({
            date: dateStr,
            shift_type: 'afternoon',
            operator_id: afternoonOperator.id
          })
        }

        // Permanence nuit (22h-6h) - rotation
        const nightOperator = operators[(day + 2) % operators.length]
        const hasAbsenceNight = absenceMap[nightOperator.id]?.some(
          abs => abs.date === dateStr && abs.type === 'day'
        )
        
        if (!hasAbsenceNight) {
          schedules.push({
            date: dateStr,
            shift_type: 'night',
            operator_id: nightOperator.id
          })
        }
      }

      // Week-end (Samedi et Dimanche) - permanence
      for (let day = 5; day < 7; day++) {
        const currentDate = addDays(weekStart, day)
        const dateStr = format(currentDate, 'yyyy-MM-dd')
        
        const weekendOperator = operators[day % operators.length]
        const hasAbsence = absenceMap[weekendOperator.id]?.some(
          abs => abs.date === dateStr
        )
        
        if (!hasAbsence) {
          schedules.push({
            date: dateStr,
            shift_type: 'weekend',
            operator_id: weekendOperator.id
          })
        }
      }

      // Insérer tous les plannings
      const { error } = await supabase
        .from('schedules')
        .insert(schedules)

      if (error) throw error

      toast.success(`Planning généré avec succès (${schedules.length} quarts créés)`)
    } catch (error) {
      console.error('Erreur génération:', error)
      toast.error('Erreur lors de la génération')
    } finally {
      setGenerating(false)
    }
  }

  const deleteOperator = async (operatorId) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet opérateur ?')) {
      return
    }

    try {
      // Supprimer d'abord les plannings associés
      await supabase
        .from('schedules')
        .delete()
        .eq('operator_id', operatorId)

      // Supprimer les absences
      await supabase
        .from('absences')
        .delete()
        .eq('operator_id', operatorId)

      // Supprimer le profil
      const { error } = await supabase
        .from('profiles')
        .delete()
        .eq('id', operatorId)

      if (error) throw error

      toast.success('Opérateur supprimé')
      loadOperators()
    } catch (error) {
      console.error('Erreur suppression:', error)
      toast.error('Erreur lors de la suppression')
    }
  }

  if (profile?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="card text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Accès refusé
          </h2>
          <p className="text-gray-600">
            Cette page est réservée aux administrateurs
          </p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-600">Chargement...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* En-tête */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Settings className="w-6 h-6 mr-2 text-primary-600" />
            Administration
          </h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Génération de planning */}
        <div className="card">
          <div className="flex items-center mb-4">
            <Wand2 className="w-5 h-5 text-primary-600 mr-2" />
            <h2 className="text-lg font-semibold">Générer un planning</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Semaine à générer
              </label>
              <input
                type="date"
                value={weekToGenerate}
                onChange={(e) => setWeekToGenerate(e.target.value)}
                className="input-field"
              />
              <p className="text-xs text-gray-500 mt-1">
                Le planning sera généré du lundi au dimanche
              </p>
            </div>

            <button
              onClick={generateSchedule}
              disabled={generating || operators.length === 0}
              className="btn-primary w-full flex items-center justify-center"
            >
              {generating ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Génération en cours...
                </>
              ) : (
                <>
                  <Wand2 className="w-5 h-5 mr-2" />
                  Générer le planning automatiquement
                </>
              )}
            </button>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm text-blue-900 font-medium mb-1">
                Règles de génération :
              </p>
              <ul className="text-xs text-blue-800 space-y-1 list-disc list-inside">
                <li>Lundi-Vendredi : 3 quarts par jour (Matin, Après-midi, Nuit)</li>
                <li>Samedi-Dimanche : 1 permanence par jour</li>
                <li>Rotation équitable entre les opérateurs</li>
                <li>Respect automatique des absences approuvées</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Liste des opérateurs */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Users className="w-5 h-5 text-primary-600 mr-2" />
              <h2 className="text-lg font-semibold">
                Opérateurs ({operators.length})
              </h2>
            </div>
            <button
              onClick={() => toast('Fonctionnalité à venir : Ajouter un opérateur')}
              className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center"
            >
              <UserPlus className="w-4 h-4 mr-1" />
              Ajouter
            </button>
          </div>

          {operators.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <Users className="w-12 h-12 mx-auto mb-3" />
              <p className="text-sm">Aucun opérateur enregistré</p>
              <p className="text-xs mt-1">
                Les opérateurs doivent s'inscrire via la page de connexion
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {operators.map((operator) => (
                <div
                  key={operator.id}
                  className="flex items-center justify-between bg-gray-50 rounded-lg p-3"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-primary-700 font-bold">
                        {operator.full_name?.charAt(0) || '?'}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {operator.full_name}
                      </p>
                      <p className="text-sm text-gray-500">
                        {operator.email}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteOperator(operator.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-2 gap-3">
          <div className="card text-center">
            <p className="text-3xl font-bold text-primary-600">
              {operators.length}
            </p>
            <p className="text-sm text-gray-600 mt-1">Opérateurs actifs</p>
          </div>
          <div className="card text-center">
            <p className="text-3xl font-bold text-green-600">21</p>
            <p className="text-sm text-gray-600 mt-1">Quarts / semaine</p>
          </div>
        </div>
      </div>
    </div>
  )
}
