// COMPONENTE TOGGLE
// MUESTRA UN TOGGLE DE DOS OPCIONES
// ACTUALIZA EL ESTADO Y GUARDAR EN LOCALSTORAGE
// MUESTRA NUMERO ABAJO DEPENDIENDO DE LA OPCIÓN SELECCIONADA
import { useTranslation } from 'react-i18next'

interface ToggleSectionProps {
  isActive: boolean
  setIsActive: (active: boolean) => void
  showJobTime?: boolean
  isDarkMode: boolean
}

function ToggleSection({ isActive, setIsActive, isDarkMode }: ToggleSectionProps) {
  const { t } = useTranslation()
  return (
    <div
      style={{ fontFamily: '"Red Hat Display", sans-serif', fontWeight: 900 }}
      className={`relative flex min-h-0 min-w-0 select-none flex-col items-center
        justify-center gap-2 rounded-xl border-2 border-black p-3
        xl:col-start-2 xl:row-start-2
        ${isDarkMode ? 'bg-[#1F2C34]' : 'bg-[#F3F3F3]'}`}
    >
      <div className="relative grid w-full max-w-[18rem] shrink-0 grid-cols-2
        overflow-hidden rounded-full border-2 border-black bg-[#FF8600]
        text-xs sm:text-[15px]">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 w-1/2
            rounded-full bg-[#44ADFF] ring-1 ring-black transition-transform
            duration-300 xl:ring-2
            ${isActive ? 'translate-x-0' : 'translate-x-full'}`}
        />

        <button
          type="button"
          aria-pressed={isActive}
          onClick={() => {
            setIsActive(true)
            localStorage.setItem('active', 'true')
          }}
          className="relative z-10 min-w-0 cursor-pointer px-2 py-1 text-center
            leading-tight text-black whitespace-normal [overflow-wrap:anywhere]"
        >
          {t('yearsLearning')}
        </button>

        <button
          type="button"
          aria-pressed={!isActive}
          onClick={() => {
            setIsActive(false)
            localStorage.setItem('active', 'false')
          }}
          className="relative z-10 min-w-0 cursor-pointer px-2 py-1 text-center
            leading-tight text-black whitespace-normal [overflow-wrap:anywhere]"
        >
          {t('projects')}
        </button>
      </div>

      <div className="flex w-full items-center justify-center
        xl:min-h-0 xl:flex-1 xl:[container-type:size]">
        <span
          className={`font-black leading-none text-[length:clamp(2rem,14vw,6.25rem)]
            xl:text-[length:min(6.25rem,85cqh,45cqw)]
            ${isDarkMode ? 'text-white' : 'text-black'}`}
        >
          {isActive ? '2' : '+4'}
        </span>
      </div>
    </div>
  )
}

export default ToggleSection