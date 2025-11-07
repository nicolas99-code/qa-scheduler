import { NavLink } from 'react-router-dom'
import { Calendar, CalendarX, Settings, User } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function BottomNav() {
  const { profile } = useAuth()

  const navItems = [
    {
      to: '/calendar',
      icon: Calendar,
      label: 'Planning',
      roles: ['operator', 'admin']
    },
    {
      to: '/absences',
      icon: CalendarX,
      label: 'Absences',
      roles: ['operator', 'admin']
    },
    {
      to: '/admin',
      icon: Settings,
      label: 'Admin',
      roles: ['admin']
    },
    {
      to: '/profile',
      icon: User,
      label: 'Profil',
      roles: ['operator', 'admin']
    }
  ]

  // Filtrer les items selon le rôle
  const visibleItems = navItems.filter(item => 
    item.roles.includes(profile?.role)
  )

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-bottom z-50">
      <div className="flex items-center justify-around h-16">
        {visibleItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center flex-1 h-full space-y-1 transition-colors ${
                isActive
                  ? 'text-primary-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon 
                  className={`w-6 h-6 ${isActive ? 'text-primary-600' : ''}`} 
                />
                <span className="text-xs font-medium">
                  {item.label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
