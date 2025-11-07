import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import { format, parseISO } from 'date-fns'
import { fr } from 'date-fns/locale'
import { CalendarX, Plus, Check, X, Clock, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'

export default function AbsencePage() {
  const { profile, user } = useAuth()
  const [absences, setAbsences] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  const [formData, setFormData] = useState({
    date: '',
    reason: '',
    type: 'day' // day, morning, afternoon
  })

  useEffect(() => {
    loadAbsences()

    // Temps réel
    const channel = supabase
      .channel('absences_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'absences'
        },
        () => {
          loadAbsences()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  const loadAbsences = async () => {
    try {
      let query = supabase
        .from('absences')
        .select(`
          *,
          operator:profiles(id, full_name)
        `)
        .order('date', { ascending: false })

      // Si opérateur, ne voir que ses absences
      if (profile?.role === 'operator') {
        query = query.eq('operator_id', user.id)
      }

      const { data, error } = await query

      if (error) throw error
      setAbsences(data || [])
    } catch (error) {
      console.error('Erreur chargement absences:', error)
      toast.error('Erreur de chargement')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.date || !formData.reason.trim()) {
      toast.error('Veuillez remplir tous les champs')
      return
    }

    try {
      const { error } = await supabase
        .from('absences')
        .insert([{
          operator_id: user.id,
          date: formData.date,
          reason: formData.reason,
          type: formData.type,
          status: 'pending'
        }])

      if (error) throw error

      toast.success('Absence déclarée avec succès')
      setShowAddForm(false)
      setFormData({ date: '', reason: '', type: 'day' })
      loadAbsences()
    } catch (error) {
      console.error('Erreur ajout absence:', error)
      toast.error('Erreur lors de la déclaration')
    }
  }

  const updateAbsenceStatus = async (absenceId, newStatus) => {
    try {
      const { error } = await supabase
        .from('absences')
        .update({ status: newStatus })
        .eq('id', absenceId)

      if (error) throw error

      toast.success(
        newStatus === 'approved' ? 'Absence approuvée' : 'Absence refusée'
      )
      loadAbsences()
    } catch (error) {
      console.error('Erreur mise à jour:', error)
      toast.error('Erreur lors de la mise à jour')
    }
  }

  const getStatusBadge = (status) => {
    const badges = {
      pending: (
        <span className="shift-badge bg-yellow-100 text-yellow-800">
          <Clock className="w-3 h-3 inline mr-1" />
          En attente
        </span>
      ),
      approved: (
        <span className="shift-badge bg-green-100 text-green-800">
          <Check className="w-3 h-3 inline mr-1" />
          Approuvée
        </span>
      ),
      rejected: (
        <span className="shift-badge bg-red-100 text-red-800">
          <X className="w-3 h-3 inline mr-1" />
          Refusée
        </span>
      )
    }
    return badges[status] || null
  }

  const getTypeLabel = (type) => {
    const labels = {
      day: 'Journée complète',
      morning: 'Matin uniquement',
      afternoon: 'Après-midi uniquement'
    }
    return labels[type] || type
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
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <CalendarX className="w-6 h-6 mr-2 text-primary-600" />
              Absences
            </h1>
            {profile?.role === 'operator' && (
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="btn-primary flex items-center"
              >
                <Plus className="w-5 h-5 mr-1" />
                Déclarer
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Formulaire d'ajout */}
        {showAddForm && profile?.role === 'operator' && (
          <div className="card animate-slide-in">
            <h3 className="text-lg font-semibold mb-4">Déclarer une absence</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="input-field"
                  required
                  min={format(new Date(), 'yyyy-MM-dd')}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type d'absence
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="input-field"
                >
                  <option value="day">Journée complète</option>
                  <option value="morning">Matin uniquement</option>
                  <option value="afternoon">Après-midi uniquement</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Motif
                </label>
                <textarea
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  className="input-field"
                  rows={3}
                  placeholder="Indiquez la raison de votre absence..."
                  required
                />
              </div>

              <div className="flex space-x-3">
                <button type="submit" className="btn-primary flex-1">
                  Soumettre
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="btn-secondary"
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Liste des absences */}
        {absences.length === 0 ? (
          <div className="card text-center py-8">
            <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">Aucune absence déclarée</p>
          </div>
        ) : (
          <div className="space-y-3">
            {absences.map((absence) => (
              <div key={absence.id} className="card">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-gray-900">
                      {format(parseISO(absence.date), 'EEEE dd MMMM yyyy', { locale: fr })}
                    </p>
                    {profile?.role === 'admin' && (
                      <p className="text-sm text-gray-600">
                        {absence.operator?.full_name}
                      </p>
                    )}
                    <p className="text-xs text-gray-500 mt-1">
                      {getTypeLabel(absence.type)}
                    </p>
                  </div>
                  {getStatusBadge(absence.status)}
                </div>

                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-sm text-gray-700">{absence.reason}</p>
                </div>

                {/* Actions admin */}
                {profile?.role === 'admin' && absence.status === 'pending' && (
                  <div className="flex space-x-2 mt-3">
                    <button
                      onClick={() => updateAbsenceStatus(absence.id, 'approved')}
                      className="flex-1 bg-green-100 text-green-800 py-2 rounded-lg font-medium hover:bg-green-200 transition-colors flex items-center justify-center"
                    >
                      <Check className="w-4 h-4 mr-1" />
                      Approuver
                    </button>
                    <button
                      onClick={() => updateAbsenceStatus(absence.id, 'rejected')}
                      className="flex-1 bg-red-100 text-red-800 py-2 rounded-lg font-medium hover:bg-red-200 transition-colors flex items-center justify-center"
                    >
                      <X className="w-4 h-4 mr-1" />
                      Refuser
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
