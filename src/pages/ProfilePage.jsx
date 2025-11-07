import { useAuth } from '../contexts/AuthContext'
import { User, Mail, Shield, LogOut, Info } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ProfilePage() {
  const { user, profile, signOut } = useAuth()

  const handleSignOut = async () => {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
      await signOut()
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* En-tête */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <User className="w-6 h-6 mr-2 text-primary-600" />
            Profil
          </h1>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Informations utilisateur */}
        <div className="card">
          <div className="text-center mb-6">
            <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-3xl font-bold text-primary-700">
                {profile?.full_name?.charAt(0) || '?'}
              </span>
            </div>
            <h2 className="text-xl font-bold text-gray-900">
              {profile?.full_name || 'Utilisateur'}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {profile?.role === 'admin' ? 'Administrateur' : 'Opérateur QA/QC'}
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center space-x-3 bg-gray-50 rounded-lg p-3">
              <Mail className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-sm font-medium text-gray-900">
                  {user?.email || 'Non renseigné'}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 bg-gray-50 rounded-lg p-3">
              <Shield className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Rôle</p>
                <p className="text-sm font-medium text-gray-900">
                  {profile?.role === 'admin' ? 'Administrateur' : 'Opérateur'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Informations de l'app */}
        <div className="card">
          <div className="flex items-center mb-3">
            <Info className="w-5 h-5 text-primary-600 mr-2" />
            <h3 className="font-semibold">À propos</h3>
          </div>
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Version</span>
              <span className="font-medium">1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span>Type</span>
              <span className="font-medium">PWA (Progressive Web App)</span>
            </div>
            <div className="flex justify-between">
              <span>Dernière MAJ</span>
              <span className="font-medium">Novembre 2025</span>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              Servitel/Augentic PassCam SA
              <br />
              Yaoundé, Cameroun
            </p>
          </div>
        </div>

        {/* Fonctionnalités PWA */}
        <div className="card bg-blue-50 border-blue-200">
          <h3 className="font-semibold text-blue-900 mb-2">
            🚀 Installer l'application
          </h3>
          <p className="text-sm text-blue-800 mb-3">
            Pour une meilleure expérience, installez l'application sur votre écran d'accueil :
          </p>
          <ul className="text-xs text-blue-700 space-y-1 list-disc list-inside">
            <li><strong>iPhone/iPad :</strong> Ouvrir dans Safari → Partager → Sur l'écran d'accueil</li>
            <li><strong>Android :</strong> Menu (⋮) → Installer l'application</li>
            <li><strong>PC :</strong> Icône d'installation dans la barre d'adresse</li>
          </ul>
        </div>

        {/* Bouton de déconnexion */}
        <button
          onClick={handleSignOut}
          className="w-full bg-red-50 text-red-700 py-3 rounded-lg font-medium hover:bg-red-100 transition-colors flex items-center justify-center"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Se déconnecter
        </button>

        {/* Copyright */}
        <p className="text-center text-xs text-gray-400 mt-8">
          © 2025 QA Scheduler. Tous droits réservés.
        </p>
      </div>
    </div>
  )
}
