import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import { format, startOfWeek, addDays, isSameDay, parseISO } from 'date-fns'
import { fr } from 'date-fns/locale'
import { Calendar, ChevronLeft, ChevronRight, Plus, AlertCircle, RefreshCw } from 'lucide-react'
import toast from 'react-hot-toast'

export default function CalendarPage() {
  const { profile } = useAuth()
  const [currentWeek, setCurrentWeek] = useState(new Date())
  const [schedules, setSchedules] = useState([])
  const [loading, setLoading] = useState(true)
  const [operators, setOperators] = useState([])

  useEffect(() => {
    loadSchedules()
    loadOperators()

    // Écouter les changements en temps réel
    const channel = supabase
      .channel('schedules_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'schedules'
        },
        () => {
          console.log('Changement détecté, rechargement...')
          loadSchedules()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [currentWeek])

  const loadSchedules = async () => {
    try {
      const weekStart = startOfWeek(currentWeek, { weekStartsOn: 1 })
      const weekEnd = addDays(weekStart, 6)

      const { data, error } = await supabase
        .from('schedules')
        .select(`
          *,
          operator:profiles(id, full_name)
        `)
        .gte('date', format(weekStart, 'yyyy-MM-dd'))
        .lte('date', format(weekEnd, 'yyyy-MM-dd'))
        .order('date', { ascending: true })

      if (error) throw error
      setSchedules(data || [])
    } catch (error) {
      console.error('Erreur chargement planning:', error)
      toast.error('Erreur de chargement')
    } finally {
      setLoading(false)
    }
  }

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
    }
  }

  const weekDays = Array.from({ length: 7 }, (_, i) => 
    addDays(startOfWeek(currentWeek, { weekStartsOn: 1 }), i)
  )

  const getScheduleForDay = (date) => {
    return schedules.filter(s => 
      isSameDay(parseISO(s.date), date)
    )
  }

  const getShiftLabel = (shiftType) => {
    const shifts = {
      'morning': 'Matin (6h-14h)',
      'afternoon': 'Après-midi (14h-22h)',
      'night': 'Nuit (22h-6h)',
      'weekend': 'Permanence'
    }
    return shifts[shiftType] || shiftType
  }

  const getShiftColor = (shiftType) => {
    const colors = {
      'morning': 'shift-morning',
      'afternoon': 'shift-afternoon',
      'night': 'shift-night',
      'weekend': 'shift-weekend'
    }
    return colors[shiftType] || 'bg-gray-100 text-gray-800'
  }

  const goToPreviousWeek = () => {
    setCurrentWeek(addDays(currentWeek, -7))
  }

  const goToNextWeek = () => {
    setCurrentWeek(addDays(currentWeek, 7))
  }

  const goToToday = () => {
    setCurrentWeek(new Date())
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <RefreshCw className="w-12 h-12 text-primary-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Chargement du planning...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* En-tête */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <Calendar className="w-6 h-6 mr-2 text-primary-600" />
              Planning QA/QC
            </h1>
          </div>

          {/* Navigation semaine */}
          <div className="flex items-center justify-between">
            <button
              onClick={goToPreviousWeek}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="text-center">
              <p className="text-lg font-semibold text-gray-900">
                {format(weekDays[0], 'dd MMM', { locale: fr })} - {format(weekDays[6], 'dd MMM yyyy', { locale: fr })}
              </p>
              <button
                onClick={goToToday}
                className="text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                Aujourd'hui
              </button>
            </div>

            <button
              onClick={goToNextWeek}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Calendrier */}
      <div className="p-4 space-y-3">
        {weekDays.map((day, index) => {
          const daySchedules = getScheduleForDay(day)
          const isToday = isSameDay(day, new Date())
          const isWeekend = index >= 5

          return (
            <div
              key={day.toISOString()}
              className={`card ${isToday ? 'ring-2 ring-primary-500' : ''}`}
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-sm text-gray-500">
                    {format(day, 'EEEE', { locale: fr })}
                  </p>
                  <p className={`text-lg font-bold ${isToday ? 'text-primary-600' : 'text-gray-900'}`}>
                    {format(day, 'dd MMMM', { locale: fr })}
                  </p>
                </div>
                {isWeekend && (
                  <span className="shift-badge shift-weekend text-xs">
                    Week-end
                  </span>
                )}
              </div>

              {daySchedules.length === 0 ? (
                <div className="text-center py-4 text-gray-400">
                  <AlertCircle className="w-6 h-6 mx-auto mb-2" />
                  <p className="text-sm">Aucun quart planifié</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {daySchedules.map((schedule) => (
                    <div
                      key={schedule.id}
                      className="bg-gray-50 rounded-lg p-3 flex items-center justify-between"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                          <span className="text-primary-700 font-bold">
                            {schedule.operator?.full_name?.charAt(0) || '?'}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {schedule.operator?.full_name || 'Inconnu'}
                          </p>
                          <p className="text-sm text-gray-500">
                            {getShiftLabel(schedule.shift_type)}
                          </p>
                        </div>
                      </div>
                      <span className={`shift-badge ${getShiftColor(schedule.shift_type)} text-xs`}>
                        {schedule.shift_type}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Message si aucun opérateur */}
      {operators.length === 0 && (
        <div className="mx-4 mb-4 card bg-yellow-50 border-yellow-200">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-yellow-900">
                Aucun opérateur enregistré
              </p>
              <p className="text-xs text-yellow-700 mt-1">
                Les administrateurs peuvent ajouter des opérateurs depuis l'onglet Équipe
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
