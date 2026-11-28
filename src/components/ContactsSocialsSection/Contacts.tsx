import { useState } from 'react'
import SocialsSection from './Socials'
import { useTranslation } from 'react-i18next'

interface ContactsSocialsSectionProps {
  isDarkMode: boolean
  showSocials?: boolean
  toggleSocials?: () => void
  selectedProject?: boolean
}

const email = 'martineduardodejesus11@gmail.com'
const phone = '+584241669497'
const copyButtonClass =
  'max-w-full cursor-pointer rounded-full border-2 border-black bg-[#833CF2] px-2 py-1 text-center leading-tight text-black whitespace-normal [overflow-wrap:anywhere] transition-transform hover:scale-105'

function ContactsSocialsSection({
  isDarkMode,
  showSocials,
  toggleSocials,
  selectedProject,
}: ContactsSocialsSectionProps) {
  const [copiedItem, setCopiedItem] = useState<null | 'phone' | 'email'>(null)
  const [localShowSocials, setLocalShowSocials] = useState(false)
  const { t } = useTranslation()

  const usesDashboardToggle = showSocials !== undefined && toggleSocials !== undefined
  const desktopSocialsOpen = (usesDashboardToggle ? showSocials : localShowSocials) && !selectedProject
  const desktopColumns = desktopSocialsOpen ? 'lg:grid-cols-2' : 'lg:grid-cols-1'

  const handleSocialsToggle = () => {
    if (usesDashboardToggle) {
      toggleSocials()
      return
    }
    setLocalShowSocials(open => !open)
  }

  const copyContact = async (item: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(item === 'phone' ? phone : email)
      setCopiedItem(item)
      setTimeout(() => setCopiedItem(null), 2000)
    } catch (error) {
      console.error('Error al copiar el contacto:', error)
    }
  }

  return (
    <div
      style={{ fontFamily: '"Red Hat Display", sans-serif', fontWeight: 900 }}
      className={`relative z-50 min-h-0 min-w-0 select-none rounded-xl border-2
        border-black p-3 text-xs sm:text-[15px] xl:col-start-2 xl:row-start-3
        xl:row-span-1 ${desktopSocialsOpen ? 'xl:col-span-2' : 'xl:col-span-1'}
        ${isDarkMode ? 'bg-[#1F2C34] text-white' : 'bg-[#F3F3F3] text-black'}`}
    >
      <div
        className={`grid w-full min-w-0 grid-cols-2 gap-2 xl:h-full
          [@media(max-width:600px)]:grid-cols-1 xl:grid-rows-[minmax(0,1fr)] ${desktopColumns}`}
      >
        <section
          aria-label={t('contact')}
          className="flex min-h-0 min-w-0 flex-col xl:overflow-y-auto"
        >
          <div className="my-auto flex min-w-0 shrink-0 flex-col items-center gap-2 px-1 py-1 text-center leading-tight">
            <h2 className="max-w-full rounded-full border-2 border-black bg-[#FFCC0B] px-2 py-1 text-black">
              {t('contact')}
            </h2>
            <div className="max-w-full [overflow-wrap:nowrap]">{email}</div>
            <div className="max-w-full [overflow-wrap:nowrap]">{phone}</div>

            <div className="flex w-full min-w-0 flex-wrap justify-center gap-1.5">
              <button
                type="button"
                onClick={() => void copyContact('phone')}
                className={copyButtonClass}
              >
                {t('copyPhone')}
              </button>
              <button
                type="button"
                onClick={() => void copyContact('email')}
                className={copyButtonClass}
              >
                {t('copyEmail')}
              </button>
            </div>
          </div>
        </section>

        <section
          aria-label={t('socialMedia')}
          className={`flex min-h-0 min-w-0 flex-col overflow-x-auto xl:overflow-auto
            ${desktopSocialsOpen ? '' : 'lg:hidden'}`}
        >
          <div className="relative my-auto w-full min-w-0 shrink-0 [&>*]:max-w-full">
            <SocialsSection isDarkMode={isDarkMode} />
          </div>
        </section>
      </div>

      <button
        type="button"
        onClick={handleSocialsToggle}
        aria-expanded={desktopSocialsOpen}
        aria-label={t('socialMedia')}
        className={`absolute z-10 hidden cursor-pointer items-center justify-center
          rounded-full border-2 border-black text-center leading-tight
          text-black hover:scale-105 lg:flex
          ${desktopSocialsOpen
            ? 'h-8 w-8 -top-2 -right-2 bg-[#FF1A00] xl:-top-5 xl:-right-5'
            : '-bottom-[2px] -right-[2px] min-h-9 translate-x-[18px] translate-y-1/2 -rotate-[15deg] whitespace-nowrap bg-[#FFCC0B] px-3 py-1 xl:translate-x-1/2'
          }`}
      >
        {desktopSocialsOpen ? '×' : t('socialMedia')}
      </button>

      {copiedItem && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-50 w-max max-w-[calc(100%_-_2rem)]
            -translate-x-1/2 rounded-full bg-[#1F2C34] px-4 py-2 text-center
            text-[13px] text-white shadow-lg ring-2 ring-black"
        >
          ¡Copiado {copiedItem === 'phone' ? t('copyPhone') : t('copyEmail')} al portapapeles!
        </div>
      )}
    </div>
  )
}

export default ContactsSocialsSection
