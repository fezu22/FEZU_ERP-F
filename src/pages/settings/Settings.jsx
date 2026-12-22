import ShopSettings from '../../components/ShopSettings/ShopSettings.jsx'
import DemoDataBackup from '../../components/DemoDataBackup/DemoDataBackup.jsx'

import ActivityHistory from '../../components/ActivityHistory/ActivityHistory.jsx'
import UserAdministration from '../../components/UserAdministration/UserAdministration.jsx'
import LanguageSettings from '../../components/LanguageSettings/LanguageSettings.jsx'
import ChangePassword from '../../components/ChangePassword/ChangePassword.jsx'
import WhatsAppLink from '../../components/WhatsAppLink/WhatsAppLink.jsx'

export default function Settings({ backupData, onImport, settings, onSaveSettings, onSaveLanguage, onChangePassword, language = 'en', canManageSettings = false, canEditSettings = false, canManageLanguage = false, canViewActivity = false, canExportActivity = false, products = [], canBackup = false, token, currentUserId }) {
  return (
    <main className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-8 lg:py-10">
      <p className="text-[#78716c] text-xs sm:text-[13px] font-bold tracking-[3px] uppercase mb-1">
        YOUR WHOLESALE WORKSPACE · <span dir="rtl">{'\u0622\u067e \u06a9\u06cc \u062f\u06a9\u0627\u0646'}</span>
      </p>
      <h1 className="text-[#1c1917] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
        Settings <span className="text-lg sm:text-xl lg:text-2xl font-semibold text-[#78716c]" dir="rtl">{'\u0633\u06cc\u0679\u0646\u06af\u0632'}</span>
      </h1>
      <p className="mt-1 text-xs sm:text-sm text-[#78716c] mb-6 sm:mb-8">
        Make the workspace feel like your shop. · <span dir="rtl">{'\u0627\u067e\u0646\u06cc \u062f\u06a9\u0627\u0646 \u06a9\u06d2 \u0645\u0637\u0627\u0628\u0642 \u0628\u0646\u0627\u0626\u06cc\u06ba'}</span>
      </p>

      {canManageSettings && canManageLanguage && <div className="mb-6"><LanguageSettings value={language} onSave={onSaveLanguage} /></div>}

      <div className="mb-6"><ChangePassword onChangePassword={onChangePassword} /></div>

      <div className="mb-6"><WhatsAppLink token={token} /></div>

      {canManageSettings && <>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ShopSettings value={settings} onSave={onSaveSettings} readOnly={!canEditSettings} />
          {canBackup && <DemoDataBackup backupData={backupData} onImport={onImport} />}
        </div>

      </>}

      {canViewActivity && <ActivityHistory token={token} canExport={canExportActivity} />}
      {canBackup && <UserAdministration token={token} currentUserId={currentUserId} />}
    </main>
  )
}
