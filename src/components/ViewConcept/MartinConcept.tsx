// COMPONENTE MARTIN CONCEPT
// MUESTRA FOTO DE PERFIL, ROL Y PRESENTACIÓN
// EL CUADRO INFERIOR SE EXPANDE PARA CAMBIAR EL TEXTO
// APLICA ESTILO DEPENDIENDO DEL MODO OSCURO
import PhotoProfile from '../../assets/photo/Foto_de_martin_hernandez.jpg'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

function MartinConcept({ isDarkMode }: { isDarkMode: boolean }) {
  const [expanded, setExpanded] = useState(false)
  const { t } = useTranslation()

  const bgColorBox = isDarkMode ? 'bg-[#7EE91B] text-black' : 'bg-[#7EE91B] text-black'
  const bgColorBoxName = isDarkMode ? 'bg-[#44ADFF] text-black' : 'bg-[#44ADFF] text-black'
  const bgExpandable = isDarkMode ? 'bg-[#1F2C34] text-white' : 'bg-[#1F2C34] text-white'

  return (
    <div className='relative col-span-1 row-span-3 z-50 select-none'>
      <div
      className={`martin-name absolute top-0 left-1/2 z-50 -translate-x-1/2 -translate-y-1/2 
        whitespace-nowrap rounded-full px-[1.1em] py-[0.2em] leading-tight
        ring-1 ring-black xl:ring-2
        xl:left-0 xl:-translate-x-1/3 xl:-rotate-[20deg]
        ${bgColorBoxName}`}
    >
      Martin Hernandez
    </div>
    <div className="relative overflow-hidden rounded-xl border-2 border-black xl:h-full">
    <div className="relative w-full xl:h-full">
      <img
        loading="lazy"
        src={PhotoProfile}
        alt="Foto de Martin"
        className="block h-auto w-full object-cover xl:h-full"
      />

      <div style={{
          fontFamily: '"Red Hat Display", sans-serif',
          fontWeight: 900,
          fontSize: 'clamp(0.75rem, calc(0.5rem + 1.7vw), 1.25rem)',
        }}
        className={`absolute top-1/2 left-1/2 w-max max-w-[92%]
          -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-black
          px-[0.75em] py-1 text-center leading-tight whitespace-normal ${bgColorBox}`}
      >
        FULL STACK DEVELOPER
      </div>
    </div>

    <div
      onClick={() => setExpanded(prev => !prev)}
      className={`relative z-10 flex w-full cursor-pointer flex-col ring-black ring-2
        xl:absolute xl:inset-x-0 xl:bottom-0 xl:max-h-full xl:ring-1
        transition-[min-height] duration-500 ${bgExpandable}
        ${expanded ? 'xl:min-h-[8.75rem]' : 'xl:min-h-[7.5rem]'}`}
    >
      <button
        type="button"
        aria-expanded={expanded}
        aria-label={expanded ? 'Contraer presentación' : 'Expandir presentación'}
        className={`absolute top-0 left-4/5 z-10 flex h-8 w-8 -translate-y-1/2
          items-center justify-center rounded-full border-2 border-black
          transition-transform duration-300 ${bgExpandable}
          ${expanded ? 'rotate-180' : 'rotate-0'}`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="size-8"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
        </svg>
      </button>

      <p className="min-h-0 px-4 pt-6 pb-5 text-center text-[15px] xl:overflow-y-auto">
        {expanded ? t('presentation.end') : t('presentation.start')}
      </p>
    </div>
  </div>
    </div>
  )
}

export default MartinConcept